// noteNode.js — a sticky annotation note with no handles

import { useState } from 'react';
import { BaseNode } from './baseNode';

const NOTE_COLORS = [
  { value: '#fef08a', label: 'Amber' },
  { value: '#93c5fd', label: 'Sky' },
  { value: '#86efac', label: 'Mint' },
  { value: '#fda4af', label: 'Rose' },
];

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add a note…');
  const [color, setColor] = useState(data?.color || '#fef08a');

  const config = {
    title: 'Note',
    accentColor: color,
    inputs: [],
    outputs: [],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <span className="node-label">Tint</span>
          <div className="note-swatches" role="group" aria-label="Note color">
            {NOTE_COLORS.map((swatch) => (
              <button
                key={swatch.value}
                type="button"
                className={`note-swatch${color === swatch.value ? ' note-swatch--active' : ''}`}
                style={{ backgroundColor: swatch.value }}
                aria-label={`${swatch.label} tint`}
                aria-pressed={color === swatch.value}
                onClick={() => setColor(swatch.value)}
              />
            ))}
          </div>
        </div>
        <div className="node-field">
          <label className="node-label" htmlFor={`${id}-note`}>Annotation</label>
          <textarea
            id={`${id}-note`}
            className="node-textarea"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            style={{ background: `${color}1a`, borderColor: `${color}44` }}
          />
        </div>
      </div>
    ),
    minWidth: 210,
    minHeight: 120,
  };

  return <BaseNode id={id} config={config} />;
};
