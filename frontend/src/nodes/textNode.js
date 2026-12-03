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
  const [dimensions, setDimensions] = useState({ width: 228, height: 116 });

  const variables = extractVariables(currText);

  // Auto-resize width from longest line and height from scrollHeight / handle count
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const scrollH = el.scrollHeight;
    const longestLine = Math.max(
      ...currText.split('\n').map((line) => line.length),
      0
    );
    const newHeight = Math.max(116, scrollH + 76, variables.length * 28 + 48);
    const newWidth = Math.max(228, Math.min(480, longestLine * 7.2 + 56));
    setDimensions({ width: newWidth, height: newHeight });
  }, [currText, variables.length]);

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
          <label className="node-label" htmlFor={`${id}-text`}>Content</label>
          <textarea
            id={`${id}-text`}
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
