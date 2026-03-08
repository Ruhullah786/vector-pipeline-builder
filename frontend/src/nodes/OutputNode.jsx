import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { LogOut } from 'lucide-react';
import { Position } from '@xyflow/react';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon={LogOut}
      inputs={[{ id: 'value', type: 'target', position: Position.Left }]}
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
          value={outputType} 
          onChange={(e) => setOutputType(e.target.value)}
          className="w-full text-sm p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all cursor-pointer bg-white"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
