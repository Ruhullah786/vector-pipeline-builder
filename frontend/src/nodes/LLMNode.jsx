import { BaseNode } from './BaseNode';
import { BrainCircuit } from 'lucide-react';
import { Position } from '@xyflow/react';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM Node"
      icon={BrainCircuit}
      inputs={[
        { id: 'system', type: 'target', position: Position.Left, label: 'system' },
        { id: 'prompt', type: 'target', position: Position.Left, label: 'prompt' }
      ]}
      outputs={[
        { id: 'response', type: 'source', position: Position.Right }
      ]}
    >
      <div className="flex flex-col gap-2">
        <span className="text-sm text-slate-600 block mb-2">
          Executes a Large Language Model query using inputs.
        </span>
      </div>
    </BaseNode>
  );
};
