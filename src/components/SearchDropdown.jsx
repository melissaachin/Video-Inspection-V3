import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { searchQuickOptions, searchableProductNames as defaultSearchableProductNames } from '../data/mockItems';
import './SearchDropdown.css';

const PLACEHOLDER_IMAGE_URL = '/placeholder-item.svg';

function slug(name) {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

const SearchDropdown = forwardRef(function SearchDropdown(
  {
    isOpen,
    onClose,
    searchValue,
  onSelectQuickOption,
  onSelectProduct,
  onNotSureClick,
  onNothingHappenedClick,
  containerRef,
  searchableProductNames: searchableProductNamesProp,
  searchQuickOptions: searchQuickOptionsProp,
  },
  ref
) {
  const listRef = useRef(null);
  const searchableProductNames = Array.isArray(searchableProductNamesProp) ? searchableProductNamesProp : defaultSearchableProductNames;
  const quickOptions = Array.isArray(searchQuickOptionsProp) ? searchQuickOptionsProp : searchQuickOptions;

  const safeSearch = typeof searchValue === 'string' ? searchValue : '';
  const query = safeSearch.trim().toLowerCase();
  const filteredQuickOptions = query ? quickOptions.filter((option) => option.label.toLowerCase().includes(query)) : quickOptions;
  const filteredProducts = Array.isArray(searchableProductNames)
    ? (query ? searchableProductNames.filter((name) => name.toLowerCase().includes(query)) : searchableProductNames)
    : [];
  const hasResults = filteredQuickOptions.length > 0 || filteredProducts.length > 0;

  useImperativeHandle(ref, () => ({
    selectFirstMatch() {
      if (!hasResults) return;
      if (filteredQuickOptions.length > 0) {
        const option = filteredQuickOptions[0];
        if (option.id === 'not-sure') onNotSureClick?.();
        else if (option.id === 'nothing') onNothingHappenedClick?.();
        else onSelectQuickOption?.(option);
      } else if (filteredProducts.length > 0) {
        const name = filteredProducts[0];
        onSelectProduct?.({ id: `${slug(name)}-${Date.now()}`, name, imageUrl: null, quantity: 1 });
      }
      onClose();
    },
    hasResults,
  }), [filteredQuickOptions, filteredProducts, onNotSureClick, onNothingHappenedClick, onSelectQuickOption, onSelectProduct, onClose, hasResults]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (containerRef?.current && !containerRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose, containerRef]);

  if (!isOpen) return null;

  const handleQuickOptionClick = (option) => {
    if (option.id === 'not-sure') {
      onNotSureClick?.();
    } else if (option.id === 'nothing') {
      onNothingHappenedClick?.();
    } else {
      onSelectQuickOption?.(option);
    }
    onClose();
  };

  const handleProductClick = (name) => {
    onSelectProduct?.({ id: `${slug(name)}-${Date.now()}`, name, imageUrl: null, quantity: 1 });
    onClose();
  };

  return (
    <div className="search-dropdown" role="listbox">
      {filteredQuickOptions.length > 0 && (
        <>
          <div className="search-dropdown-section">
            {filteredQuickOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className="search-dropdown-option"
                onClick={() => handleQuickOptionClick(option)}
                role="option"
              >
                <img src={PLACEHOLDER_IMAGE_URL} alt="" className="search-dropdown-option-img" />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
          {filteredProducts.length > 0 && <div className="search-dropdown-divider" />}
        </>
      )}
      <div className="search-dropdown-section search-dropdown-products" ref={listRef}>
        {!hasResults ? (
          <div className="search-dropdown-empty">No items match</div>
        ) : (
          filteredProducts.map((name) => (
            <button
              key={name}
              type="button"
              className="search-dropdown-option"
              onClick={() => handleProductClick(name)}
              role="option"
            >
              <img src={PLACEHOLDER_IMAGE_URL} alt="" className="search-dropdown-option-img" />
              <span>{name}</span>
            </button>
          ))
        )}
      </div>
      {hasResults && (
        <div className="search-dropdown-enter-hint" aria-live="polite">
          Press Enter to select
        </div>
      )}
    </div>
  );
});

export default SearchDropdown;
