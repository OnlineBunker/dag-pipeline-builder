// draggableNode.js

export const DraggableNode = ({ type, label, accentColor }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      draggable
    >
      <span
        className="draggable-node__dot"
        style={{ background: accentColor || 'var(--accent)' }}
      />
      <span className="draggable-node__label">{label}</span>
    </div>
  );
};
