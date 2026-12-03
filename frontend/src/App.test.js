import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { PipelineToolbar } from './toolbar';
import { SubmitButton } from './submit';
import { TextNode } from './nodes/textNode';
import { ReactFlowProvider } from 'reactflow';
import { useStore } from './store';

// Reset Zustand store between tests
beforeEach(() => {
  useStore.setState({ nodes: [], edges: [], nodeIDs: {} });
});

test('clicking toolbar node chips adds nodes and updates pipeline count', () => {
  render(
    <>
      <PipelineToolbar />
      <SubmitButton />
    </>
  );

  const validateBtn = screen.getByRole('button', { name: /validate pipeline/i });
  expect(validateBtn).toBeDisabled();
  expect(screen.getByText('0 nodes · 0 edges')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Input' }));
  fireEvent.click(screen.getByRole('button', { name: 'LLM' }));

  expect(validateBtn).toBeEnabled();
  expect(screen.getByText('2 nodes · 0 edges')).toBeInTheDocument();
});

test('TextNode extracts unique template variable handles', () => {
  render(
    <ReactFlowProvider>
      <TextNode id="text-1" data={{ text: 'Hello {{user}}, topic: {{topic}} ({{user}})' }} />
    </ReactFlowProvider>
  );

  expect(screen.getByText('{{user}}')).toBeInTheDocument();
  expect(screen.getByText('{{topic}}')).toBeInTheDocument();
  expect(screen.getAllByText('{{user}}')).toHaveLength(1);
});
