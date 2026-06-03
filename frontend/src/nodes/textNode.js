// textNode.js
// Part 3: dynamic resize + variable handles from {{varName}} syntax

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = [];
  const seen = new Set();
  let match;
  const re = new RegExp(VAR_REGEX.source, 'g');
  while ((match = re.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      vars.push(name);
    }
  }
  return vars;
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 220, height: 110 });

  const variables = extractVariables(currText);

  // Auto-resize: grow with content
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const scrollH = el.scrollHeight;
    const newHeight = Math.max(110, scrollH + 70); // header + padding
    const newWidth = Math.max(220, Math.min(500, currText.length * 7 + 80));
    setDimensions({ width: newWidth, height: newHeight });
  }, [currText]);

  return (
    <div
      className="base-node"
      style={{
        width: dimensions.width,
        minHeight: dimensions.height,
        borderLeft: '3px solid var(--accent-text)',
        transition: 'width 0.15s ease, min-height 0.15s ease',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div className="base-node__header">
        <span className="base-node__title">Text</span>
      </div>

      {/* Body */}
      <div className="base-node__body">
        <div className="node-field">
          <label className="node-label">Content</label>
          <textarea
            ref={textareaRef}
            className="node-textarea"
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
            rows={2}
          />
        </div>
        {variables.length > 0 && (
          <div className="node-vars">
            {variables.map((v) => (
              <span key={v} className="node-var-badge">
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Dynamic input handles for each {{variable}} */}
      {variables.map((varName, idx) => (
        <div key={varName}>
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${varName}`}
            style={{
              top: `${((idx + 1) / (variables.length + 1)) * 100}%`,
            }}
          />
          <span
            className="base-node__handle-label base-node__handle-label--left"
            style={{
              top: `${((idx + 1) / (variables.length + 1)) * 100}%`,
            }}
          >
            {varName}
          </span>
        </div>
      ))}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
      />
      <span
        className="base-node__handle-label base-node__handle-label--right"
        style={{ top: '50%' }}
      >
        out
      </span>
    </div>
  );
};
