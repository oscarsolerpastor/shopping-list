import { useState, useEffect, useCallback } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import type { Product, ProductRow } from '../types';

function mapRowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    purchased: row.purchased,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(!isConfigured);
  const [error, setError] = useState<string | null>(null);
  const isOffline = !isConfigured;

  useEffect(() => {
    if (!isConfigured) return;

    let mounted = true;

    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (mounted) {
          setProducts(data?.map(mapRowToProduct) ?? []);
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Error loading products');
          setLoading(false);
        }
      }
    }

    fetchProducts();

    const channel = supabase
      .channel('products-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          if (!mounted) return;
          const { eventType, new: newRow, old: oldRow } = payload;

          if (eventType === 'INSERT' && newRow) {
            setProducts((prev) => [mapRowToProduct(newRow as ProductRow), ...prev]);
          } else if (eventType === 'UPDATE' && newRow) {
            setProducts((prev) =>
              prev.map((p) =>
                p.id === newRow.id ? mapRowToProduct(newRow as ProductRow) : p
              )
            );
          } else if (eventType === 'DELETE' && oldRow) {
            setProducts((prev) => prev.filter((p) => p.id !== oldRow.id));
          }
        }
      )
      .subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const addProduct = useCallback(async (name: string) => {
    if (!isConfigured) return;
    const { error } = await supabase.from('products').insert({ name });
    if (error) throw error;
  }, []);

  const toggleProduct = useCallback(async (id: string, purchased: boolean) => {
    if (!isConfigured) return;
    const { error } = await supabase
      .from('products')
      .update({ purchased })
      .eq('id', id);
    if (error) throw error;
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    if (!isConfigured) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
  }, []);

  const clearPurchased = useCallback(async () => {
    if (!isConfigured) return;
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('purchased', true);
    if (error) throw error;
  }, []);

  return {
    products,
    loading,
    error,
    isOffline,
    addProduct,
    toggleProduct,
    deleteProduct,
    clearPurchased,
  };
}
