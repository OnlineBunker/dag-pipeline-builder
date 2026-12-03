// ui.js
// Displays the drag-and-drop pipeline canvas

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode }     from './nodes/inputNode';
import { LLMNode }       from './nodes/llmNode';
import { OutputNode }    from './nodes/outputNode';
import { TextNode }      from './nodes/textNode';
import { FilterNode }    from './nodes/filterNode';
import { TransformNode } from './nodes/transformNode';
import { MergeNode }     from './nodes/mergeNode';
import { APINode }       from './nodes/apiNode';
import { NoteNode }      from './nodes/noteNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm:         LLMNode,
  customOutput: OutputNode,
  text:        TextNode,
  filter:      FilterNode,
  transform:   TransformNode,
  merge:       MergeNode,
  api:         APINode,
  note:        NoteNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  addNodeByType: state.addNodeByType,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes, edges, addNodeByType,
    onNodesChange, onEdgesChange, onConnect,
  } = useStore(selector, shallow);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      if (!reactFlowInstance || !reactFlowWrapper.current) return;
      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const raw = event?.dataTransfer?.getData('application/reactflow');
      if (!raw) return;

      const appData = JSON.parse(raw);
      const type = appData?.nodeType;
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      addNodeByType(type, position);
    },
    [reactFlowInstance, addNodeByType]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="flow-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        fitView
      >
        <Background color="#252a3a" gap={gridSize} size={1.25} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const map = {
              customInput:  'var(--accent-input)',
              customOutput: 'var(--accent-output)',
              llm:          'var(--accent-llm)',
              text:         'var(--accent-text)',
              filter:       'var(--accent-filter)',
              transform:    'var(--accent-transform)',
              merge:        'var(--accent-merge)',
              api:          'var(--accent-api)',
              note:         '#fef08a',
            };
            return map[node.type] || '#4f46e5';
          }}
          maskColor="rgba(10,12,18,0.8)"
        />
      </ReactFlow>
      {nodes.length === 0 && (
        <div className="canvas-empty" aria-hidden="true">
          <p className="canvas-empty__title">Start building your pipeline</p>
          <p className="canvas-empty__hint">
            Drag a node from the toolbar or click any chip to place it on the canvas, then connect handles to validate your DAG.
          </p>
        </div>
      )}
    </div>
  );
};
