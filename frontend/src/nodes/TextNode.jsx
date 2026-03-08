import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { FileText } from 'lucide-react';
import { Position } from '@xyflow/react';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  // Extract variables
  const getVariables = (text) => {
    const rx = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g; // match {{var}}
    const matches = [...text.matchAll(rx)];
    const vars = matches.map(m => m[1]);
    return [...new Set(vars)]; // unique
  };

  const variables = getVariables(currText);
  
  // Create dynamic input handles based on variables
  const dynamicInputs = variables.map((v, idx) => ({
    id: `${id}-var-${v}`,
    type: 'target',
    position: Position.Left,
    label: v
  }));

  return (
    <BaseNode
      id={id}
      title="Text"
      icon={FileText}
      inputs={dynamicInputs}
      outputs={[{ id: 'output', type: 'source', position: Position.Right }]}
      className="w-auto min-w-[240px]"
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Text Content
        </label>
        
        {/* Auto-expanding textarea container */}
        <div className="relative border border-slate-300 rounded overflow-hidden min-w-[200px] bg-white cursor-text focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 group transition-all">
          <div 
            className="invisible whitespace-pre-wrap p-2 text-sm break-all" 
            style={{ minHeight: '40px' }}
          >
            {currText + ' '}
          </div>
          <textarea
            className="absolute inset-0 w-full h-full p-2 text-sm resize-none outline-none bg-transparent m-0 overflow-hidden"
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
          />
        </div>
      </div>
    </BaseNode>
  );
};
