// draggableNode.js

import { useStore } from './store';

export const DraggableNode = ({ type, label, accentColor }) => {
  const addNodeByType = useStore((state) => state.addNodeByType);

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <button
      type="button"
      className="draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      onClick={() => addNodeByType(type)}
      title={`Drag onto canvas or click to add ${label}`}
      draggable
    >
      <span
        className="draggable-node__dot"
        aria-hidden="true"
        style={{ background: accentColor || 'var(--accent)' }}
      />
      <span className="draggable-node__label">{label}</span>
    </button>
  );
};
