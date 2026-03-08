import { BaseNode } from './BaseNode';
import { HelpCircle } from 'lucide-react';
import { Position } from '@xyflow/react';

export const ConditionNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Condition"
      icon={HelpCircle}
      inputs={[
        { id: 'condition', type: 'target', position: Position.Left, label: 'condition' }
      ]}
      outputs={[
        { id: 'true', type: 'source', position: Position.Right, label: 'true' },
        { id: 'false', type: 'source', position: Position.Right, label: 'false' }
      ]}
    >
      <div className="flex flex-col gap-2">
        <span className="text-sm text-slate-600 block mb-2 text-center">
          Routes true/false values
        </span>
      </div>
    </BaseNode>
  );
};
