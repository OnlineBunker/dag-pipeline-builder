// noteNode.js — a sticky annotation note with no handles

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add a note…');
  const [color, setColor] = useState(data?.color || '#fef08a');

  const config = {
    title: '📝 Note',
    accentColor: color,
    inputs: [],
    outputs: [],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Color</label>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            style={{ width: '100%', height: '28px', cursor: 'pointer', border: 'none', background: 'none' }}
          />
        </div>
        <div className="node-field">
          <textarea
            className="node-textarea"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            style={{ background: color + '33' }}
          />
        </div>
      </div>
    ),
    minWidth: 200,
    minHeight: 120,
  };

  return <BaseNode id={id} config={config} />;
};
