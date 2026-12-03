// toolbar.js

import { DraggableNode } from './draggableNode';

const NODE_DEFINITIONS = [
  { type: 'customInput',  label: 'Input',     color: 'var(--accent-input)'     },
  { type: 'customOutput', label: 'Output',    color: 'var(--accent-output)'    },
  { type: 'llm',          label: 'LLM',       color: 'var(--accent-llm)'       },
  { type: 'text',         label: 'Text',      color: 'var(--accent-text)'      },
  { type: 'filter',       label: 'Filter',    color: 'var(--accent-filter)'    },
  { type: 'transform',    label: 'Transform', color: 'var(--accent-transform)' },
  { type: 'merge',        label: 'Merge',     color: 'var(--accent-merge)'     },
  { type: 'api',          label: 'API Call',  color: 'var(--accent-api)'       },
  { type: 'note',         label: 'Note',      color: '#fef08a'                 },
];

export const PipelineToolbar = () => {
  return (
    <header className="toolbar">
      <div className="toolbar__brand">
        Vector<span>Shift</span>
      </div>

      <div className="toolbar__divider" aria-hidden="true" />

      <span className="toolbar__label" id="toolbar-nodes-label">Nodes</span>

      <div
        className="toolbar__nodes"
        role="toolbar"
        aria-labelledby="toolbar-nodes-label"
      >
        {NODE_DEFINITIONS.map(({ type, label, color }) => (
          <DraggableNode key={type} type={type} label={label} accentColor={color} />
        ))}
      </div>
    </header>
  );
};
