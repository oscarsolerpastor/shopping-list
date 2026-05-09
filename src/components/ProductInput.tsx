import React from 'react';

interface ProductInputProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (product: string) => void;
  isOpen: boolean;
  suggestions: { name: string; category: string }[];
  selectedIndex: number;
  onSelectSuggestion: (suggestion: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  listRef: React.RefObject<HTMLUListElement | null>;
}

export function ProductInput({
  query,
  onQueryChange,
  onSubmit,
  isOpen,
  suggestions,
  selectedIndex,
  onSelectSuggestion,
  onKeyDown,
  inputRef,
  listRef,
}: ProductInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSubmit(trimmed);
      onQueryChange('');
    }
  };

  return (
    <form className="product-input" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Añadir un producto..."
          aria-label="Nombre del producto"
          aria-expanded={isOpen}
          aria-controls="suggestions-list"
          aria-activedescendant={
            selectedIndex >= 0 ? `suggestion-${selectedIndex}` : undefined
          }
          autoComplete="off"
        />
        <button type="submit" aria-label="Añadir producto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      {isOpen && suggestions.length > 0 && (
        <ul
          ref={listRef}
          id="suggestions-list"
          className="suggestions-list"
          role="listbox"
        >
          {suggestions.map((suggestion, index) => (
            <li
              key={`${suggestion.name}-${index}`}
              id={`suggestion-${index}`}
              role="option"
              aria-selected={selectedIndex === index}
              className={`suggestion-item ${selectedIndex === index ? 'selected' : ''}`}
              onClick={() => onSelectSuggestion(suggestion.name)}
              onMouseEnter={() => {
                const input = inputRef.current;
                if (input) input.setAttribute('data-selected-index', String(index));
              }}
            >
              <span className="suggestion-name">{suggestion.name}</span>
              <span className="suggestion-category">{suggestion.category}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}