import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Filter } from 'lucide-react';
import { Position } from '@xyflow/react';

export const FilterNode = ({ id, data }) => {
  const [operator, setOperator] = useState(data?.operator || '==');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon={Filter}
      inputs={[
        { id: 'input', type: 'target', position: Position.Left, label: 'input' }
      ]}
      outputs={[
        { id: 'pass', type: 'source', position: Position.Right, label: 'pass' },
        { id: 'fail', type: 'source', position: Position.Right, label: 'fail' }
      ]}
    >
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <select
            value={operator}
            onChange={(e) => setOperator(e.target.value)}
            className="w-16 text-sm p-1 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-mono"
          >
            <option>==</option>
            <option>!=</option>
            <option>&gt;</option>
            <option>&gt;=</option>
            <option>&lt;</option>
            <option>&lt;=</option>
          </select>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Value"
            className="w-full text-sm p-1 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>
    </BaseNode>
  );
};
