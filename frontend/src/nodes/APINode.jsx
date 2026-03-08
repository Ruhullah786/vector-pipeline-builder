import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Globe } from 'lucide-react';
import { Position } from '@xyflow/react';

export const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || 'https://');

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon={Globe}
      inputs={[
        { id: 'trigger', type: 'target', position: Position.Left, label: 'trigger' },
        { id: 'body', type: 'target', position: Position.Left, label: 'body' }
      ]}
      outputs={[
        { id: 'data', type: 'source', position: Position.Right, label: 'data' },
        { id: 'error', type: 'source', position: Position.Right, label: 'error' }
      ]}
    >
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-24 text-sm p-1 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none bg-white cursor-pointer"
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
          </select>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="URL"
            className="w-full text-sm p-1 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>
    </BaseNode>
  );
};
