// baseNode.js
// Core abstraction for all node types. Handles shared layout, handles, and styling.

import { Handle, Position } from 'reactflow';

/**
 * BaseNode — universal wrapper for every node type.
 *
 * Props accepted by the <config> object (passed by each concrete node):
 *   title        {string}   — node header label
 *   inputs       {Array}    — left-side Handle definitions:  [{ id, label, style? }, ...]
 *   outputs      {Array}    — right-side Handle definitions: [{ id, label, style? }, ...]
 *   content      {ReactNode} — anything rendered inside the body (fields, info text…)
 *   minWidth     {number}   — min CSS width  (default 220)
 *   minHeight    {number}   — min CSS height (default 90)
 *   accentColor  {string}   — left-border accent (default var(--accent))
 */
export const BaseNode = ({ id, config = {} }) => {
  const {
    title = 'Node',
    inputs = [],
    outputs = [],
    content = null,
    minWidth = 220,
    minHeight = 90,
    accentColor = 'var(--accent)',
  } = config;

  return (
    <div
      className="base-node"
      style={{
        minWidth,
        minHeight,
        borderLeft: `3px solid ${accentColor}`,
      }}
    >
      {/* ── header ── */}
      <div className="base-node__header">
        <span className="base-node__title">{title}</span>
      </div>

      {/* ── body ── */}
      <div className="base-node__body">{content}</div>

      {/* ── input handles (left) ── */}
      {inputs.map(({ id: hId, label, style = {} }, idx) => (
        <div key={hId}>
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${hId}`}
            style={{
              top: inputs.length === 1 ? '50%' : `${((idx + 1) / (inputs.length + 1)) * 100}%`,
              ...style,
            }}
          />
          {label && (
            <span
              className="base-node__handle-label base-node__handle-label--left"
              style={{
                top: inputs.length === 1 ? '50%' : `${((idx + 1) / (inputs.length + 1)) * 100}%`,
              }}
            >
              {label}
            </span>
          )}
        </div>
      ))}

      {/* ── output handles (right) ── */}
      {outputs.map(({ id: hId, label, style = {} }, idx) => (
        <div key={hId}>
          <Handle
            type="source"
            position={Position.Right}
            id={`${id}-${hId}`}
            style={{
              top: outputs.length === 1 ? '50%' : `${((idx + 1) / (outputs.length + 1)) * 100}%`,
              ...style,
            }}
          />
          {label && (
            <span
              className="base-node__handle-label base-node__handle-label--right"
              style={{
                top: outputs.length === 1 ? '50%' : `${((idx + 1) / (outputs.length + 1)) * 100}%`,
              }}
            >
              {label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
