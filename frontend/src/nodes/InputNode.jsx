import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { LogIn } from 'lucide-react';
import { Position } from '@xyflow/react';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      icon={LogIn}
      outputs={[{ id: 'value', type: 'source', position: Position.Right }]}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Name
        </label>
        <input 
          type="text" 
          value={currName} 
          onChange={(e) => setCurrName(e.target.value)} 
          className="w-full text-sm p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
        />
        
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-2">
          Type
        </label>
        <select 
          value={inputType} 
          onChange={(e) => setInputType(e.target.value)}
          className="w-full text-sm p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all cursor-pointer bg-white"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
