import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Clock } from 'lucide-react';
import { Position } from '@xyflow/react';

export const DelayNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1000);

  return (
    <BaseNode
      id={id}
      title="Delay"
      icon={Clock}
      inputs={[
        { id: 'trigger', type: 'target', position: Position.Left, label: 'trigger' }
      ]}
      outputs={[
        { id: 'done', type: 'source', position: Position.Right, label: 'done' }
      ]}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Duration (ms)
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            className="w-full text-sm p-1 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            min="0"
            step="100"
          />
        </div>
      </div>
    </BaseNode>
  );
};
