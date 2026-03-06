import { useDraggable, useDroppable } from '@dnd-kit/core';
import ItemCard from './ItemCard';
import './DraggableItem.css';

const LIST_ADDED = 'list-added';
const LIST_REMOVED = 'list-removed';

export function listDroppableId(listId) {
  return listId === 'added' ? LIST_ADDED : LIST_REMOVED;
}

export function dropTargetId(itemId) {
  return `drop-${itemId}`;
}

export default function DraggableItem({ item, index, listId, onQuantityChange, onNotSureClick, onRemove, isDragging }) {
  const { attributes, listeners, setNodeRef: setDragRef, isDragging: isDraggingThis } = useDraggable({
    id: item.id,
    data: { item, listId, index },
  });

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: dropTargetId(item.id),
    data: { listId, index },
  });

  const setRef = (node) => {
    setDragRef(node);
    setDropRef(node);
  };

  const dragging = isDragging || isDraggingThis;

  return (
    <div
      ref={setRef}
      className={`draggable-item ${dragging ? 'draggable-item-dragging' : ''} ${isOver ? 'draggable-item-over' : ''}`}
    >
      <ItemCard
        item={item}
        onQuantityChange={onQuantityChange}
        onNotSureClick={item.isNotSure ? onNotSureClick : undefined}
        onRemove={onRemove}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}
