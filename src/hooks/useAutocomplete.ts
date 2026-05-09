import { useState, useCallback, useRef, useEffect } from 'react';
import type { Suggestion } from '../types';
import { filterSuggestions } from '../utils';

interface UseAutocompleteOptions {
  suggestions: Suggestion[];
}

export function useAutocomplete({ suggestions }: UseAutocompleteOptions) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<Suggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const updateSuggestions = useCallback(
    (value: string) => {
      setQuery(value);
      const filtered = filterSuggestions(suggestions, value);
      setFilteredSuggestions(filtered);
      setIsOpen(filtered.length > 0);
      setSelectedIndex(-1);
    },
    [suggestions]
  );

  const selectSuggestion = useCallback((suggestion: string) => {
    setQuery(suggestion);
    setIsOpen(false);
    setFilteredSuggestions([]);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!isOpen || filteredSuggestions.length === 0) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredSuggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && selectedIndex < filteredSuggestions.length) {
            selectSuggestion(filteredSuggestions[selectedIndex].name);
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setSelectedIndex(-1);
          break;
      }
    },
    [isOpen, filteredSuggestions, selectedIndex, selectSuggestion]
  );

  const closeSuggestions = useCallback(() => {
    setIsOpen(false);
    setSelectedIndex(-1);
  }, []);

  useEffect(() => {
    if (selectedIndex >= 0 && listRef.current) {
      const item = listRef.current.children[selectedIndex] as HTMLElement;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  return {
    query,
    setQuery: updateSuggestions,
    isOpen,
    filteredSuggestions,
    selectedIndex,
    inputRef,
    listRef,
    selectSuggestion,
    handleKeyDown,
    closeSuggestions,
  };
}