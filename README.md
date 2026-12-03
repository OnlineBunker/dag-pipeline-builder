# VectorShift Pipeline Builder

A visual, node-based pipeline editor built with **React**, **React Flow**, **Zustand**, and **FastAPI**. Drag or click nodes onto the canvas, wire them together, dynamically generate template variable handles, and validate whether the resulting graph forms a Directed Acyclic Graph (DAG).

## Features

- **Reusable Node Abstraction (`BaseNode`)** — Shared node shell (`frontend/src/nodes/baseNode.js`) supporting configurable inputs, outputs, handle labels, accent colors, and form fields across 9 node types (`Input`, `Output`, `LLM`, `Text`, `Filter`, `Transform`, `Merge`, `API Call`, `Note`).
- **Dynamic Text Node (`TextNode`)** — Auto-resizes width and height as text changes and parses `{{variable}}` syntax into live left-side target handles.
- **Interactive Canvas** — Drag-and-drop or click-to-insert nodes from the toolbar, snap-to-grid editing, smoothstep animated edges, minimap, and zoom controls.
- **DAG Validation API (`FastAPI`)** — `POST /pipelines/parse` counts nodes/edges and runs Kahn's topological-sort algorithm to detect cycles.

## Project Structure

```text
├── backend/
│   ├── main.py             # FastAPI app & Kahn's algorithm DAG validator
│   ├── test_main.py        # Unit tests for DAG & endpoint logic
│   └── requirements.txt    # Python dependencies
└── frontend/
    ├── public/             # App metadata & static assets
    └── src/
        ├── nodes/          # BaseNode + 9 concrete node components
        ├── store.js        # Zustand graph state
        ├── toolbar.js      # Node palette header
        ├── ui.js           # React Flow canvas
        └── submit.js       # Pipeline validation trigger & dialog
```

## Getting Started

### 1. Backend (FastAPI)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Frontend (React)

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API

### `POST /pipelines/parse`

Accepts `{ "nodes": [...], "edges": [...] }` and returns:

```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## Testing & Build

```bash
# Backend unit tests
cd backend && python3 -m unittest test_main.py

# Frontend tests & production build
cd frontend && CI=true npm test -- --watchAll=false && npm run build
```
