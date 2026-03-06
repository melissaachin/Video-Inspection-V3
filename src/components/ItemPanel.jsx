import { useMemo, useState, useRef } from 'react';
import { useDroppable } from '@dnd-kit/core';
import DraggableItem, { listDroppableId } from './DraggableItem';
import SearchDropdown from './SearchDropdown';
import './ItemPanel.css';

function filterItems(items, search) {
  if (!search.trim()) return items;
  const q = search.trim().toLowerCase();
  return items.filter((item) => item.name.toLowerCase().includes(q));
}

export default function ItemPanel({
  listId,
  title,
  items,
  searchValue,
  onSearchChange,
  onQuantityChange,
  onNotSureClick,
  onNothingHappenedClick,
  onAddItem,
  onRemove,
  activeDragId,
  searchableProductNames,
  searchQuickOptions,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchWrapRef = useRef(null);
  const dropdownRef = useRef(null);

  const filteredItems = useMemo(
    () => filterItems(items ?? [], typeof searchValue === 'string' ? searchValue : ''),
    [items, searchValue]
  );

  const { setNodeRef, isOver } = useDroppable({
    id: listDroppableId(listId),
    data: { listId, append: true },
  });

  const handleSelectQuickOption = (option) => {
    if (option.id === 'not-sure') return;
    onAddItem?.({ id: `${option.id}-${Date.now()}`, name: option.label, imageUrl: null, quantity: 1 });
  };

  const handleSelectProduct = (item) => {
    onAddItem?.(item);
  };

  return (
    <div className="item-panel">
      <h2 className="item-panel-title">{title}</h2>
      <div className="search-wrap" ref={searchWrapRef}>
        <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="7" cy="7" r="5"/><path d="m11 11 3 3"/>
        </svg>
        <input
          id={`search-${listId}`}
          name={`search-${listId}`}
          type="search"
          className="search-input"
          placeholder="Search to add missed items"
          value={searchValue ?? ''}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setDropdownOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && dropdownOpen && dropdownRef.current?.hasResults) {
              e.preventDefault();
              dropdownRef.current.selectFirstMatch();
            }
          }}
          aria-label="Search items"
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
        />
        <SearchDropdown
          ref={dropdownRef}
          isOpen={dropdownOpen}
          onClose={() => setDropdownOpen(false)}
          searchValue={searchValue}
          onSelectQuickOption={handleSelectQuickOption}
          onSelectProduct={handleSelectProduct}
          onNotSureClick={onNotSureClick}
          onNothingHappenedClick={onNothingHappenedClick}
          containerRef={searchWrapRef}
          searchableProductNames={searchableProductNames}
          searchQuickOptions={searchQuickOptions}
        />
      </div>
      <div
        ref={setNodeRef}
        className={`item-list ${isOver ? 'item-list-droppable-over' : ''}`}
      >
        {filteredItems.length === 0 ? (
          <p className="item-list-empty">No items</p>
        ) : (
          filteredItems.map((item) => {
            const indexInFull = items.findIndex((i) => i.id === item.id);
            return (
              <DraggableItem
                key={item.id}
                item={item}
                index={indexInFull}
                listId={listId}
                onQuantityChange={onQuantityChange}
                onNotSureClick={onNotSureClick}
                onRemove={onRemove}
                isDragging={activeDragId === item.id}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
