import { useState, useCallback } from 'react';
import type { Product } from './types';
import { generateId } from './utils';
import { productSuggestions } from './data/products';
import { useAutocomplete } from './hooks/useAutocomplete';
import { ProductInput } from './components/ProductInput';
import { ProductList } from './components/ProductList';
import { ClearButton } from './components/ClearButton';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  const {
    query,
    setQuery,
    isOpen,
    filteredSuggestions,
    selectedIndex,
    inputRef,
    listRef,
    selectSuggestion,
    handleKeyDown,
  } = useAutocomplete({ suggestions: productSuggestions });

  const addProduct = useCallback((name: string) => {
    const newProduct: Product = {
      id: generateId(),
      name,
      purchased: false,
    };
    setProducts((prev) => [newProduct, ...prev]);
  }, []);

  const toggleProduct = useCallback((id: string) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, purchased: !product.purchased } : product
      )
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  }, []);

  const clearPurchased = useCallback(() => {
    setProducts((prev) => prev.filter((product) => !product.purchased));
  }, []);

  const hasPurchasedItems = products.some((product) => product.purchased);
  const pendingCount = products.filter((p) => !p.purchased).length;
  const purchasedCount = products.filter((p) => p.purchased).length;

  return (
    <div className="app">
      <header className="header">
        <h1>Lista de la compra</h1>
        {products.length > 0 && (
          <div className="counts">
            <span>{pendingCount} por comprar</span>
            {purchasedCount > 0 && <span>{purchasedCount} comprados</span>}
          </div>
        )}
      </header>

      <main>
        <ProductInput
          query={query}
          onQueryChange={setQuery}
          onSubmit={addProduct}
          isOpen={isOpen}
          suggestions={filteredSuggestions}
          selectedIndex={selectedIndex}
          onSelectSuggestion={selectSuggestion}
          onKeyDown={handleKeyDown}
          inputRef={inputRef}
          listRef={listRef}
        />

        <ProductList
          products={products}
          onToggle={toggleProduct}
          onDelete={deleteProduct}
        />

        {hasPurchasedItems && (
          <ClearButton onClick={clearPurchased} disabled={!hasPurchasedItems} />
        )}
      </main>
    </div>
  );
}

export default App;