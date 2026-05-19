import { productSuggestions } from './data/products';
import { useAutocomplete } from './hooks/useAutocomplete';
import { useProducts } from './hooks/useProducts';
import { ProductInput } from './components/ProductInput';
import { ProductList } from './components/ProductList';
import { ClearButton } from './components/ClearButton';
import './App.css';

function App() {
  const {
    products,
    loading,
    isOffline,
    addProduct,
    toggleProduct,
    deleteProduct,
    clearPurchased,
  } = useProducts();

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

  const handleSubmit = async (name: string) => {
    await addProduct(name);
    setQuery('');
  };

  const handleToggle = async (id: string) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      await toggleProduct(product.id, !product.purchased);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
  };

  const handleClearPurchased = async () => {
    await clearPurchased();
  };

  const hasPurchasedItems = products.some((p) => p.purchased);
  const pendingCount = products.filter((p) => !p.purchased).length;
  const purchasedCount = products.filter((p) => p.purchased).length;

  return (
    <div className="app">
      <header className="header">
        <h1>Lista de la compra</h1>
        {products.length > 0 && (
          <div className="counts" aria-live="polite">
            <span>{pendingCount} por comprar</span>
            {purchasedCount > 0 && <span>{purchasedCount} comprados</span>}
          </div>
        )}
        {isOffline && (
          <span className="offline-badge" role="status">
            Modo local
          </span>
        )}
      </header>

      <main id="main-content">
        <ProductInput
          query={query}
          onQueryChange={setQuery}
          onSubmit={handleSubmit}
          isOpen={isOpen}
          suggestions={filteredSuggestions}
          selectedIndex={selectedIndex}
          onSelectSuggestion={selectSuggestion}
          onKeyDown={handleKeyDown}
          inputRef={inputRef}
          listRef={listRef}
        />

        {loading ? (
          <div className="loading" role="status" aria-label="Cargando productos">
            Cargando...
          </div>
        ) : (
          <>
            <ProductList
              products={products}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />

            {hasPurchasedItems && <ClearButton onClick={handleClearPurchased} />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
