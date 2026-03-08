import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Calculator } from 'lucide-react';
import { Position } from '@xyflow/react';

export const MathNode = ({ id, data }) => {
  const [operator, setOperator] = useState(data?.operator || '+');

  return (
    <BaseNode
      id={id}
      title="Math"
      icon={Calculator}
      inputs={[
        { id: 'a', type: 'target', position: Position.Left, label: 'A' },
        { id: 'b', type: 'target', position: Position.Left, label: 'B' }
      ]}
      outputs={[
        { id: 'result', type: 'source', position: Position.Right }
      ]}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Operator
        </label>
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          className="w-full text-sm p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all cursor-pointer bg-white"
        >
          <option value="+">Add (+)</option>
          <option value="-">Subtract (-)</option>
          <option value="*">Multiply (*)</option>
          <option value="/">Divide (/)</option>
        </select>
      </div>
    </BaseNode>
  );
};
