import { DraggableNode } from './draggableNode';

const nodeTypes = [
    { type: 'customInput', label: 'Input' },
    { type: 'customOutput', label: 'Output' },
    { type: 'llm', label: 'LLM Node' },
    { type: 'text', label: 'Text Node' },
    { type: 'math', label: 'Math Node' },
    { type: 'api', label: 'API Node' },
    { type: 'filter', label: 'Filter Node' },
    { type: 'delay', label: 'Delay Node' },
    { type: 'condition', label: 'Condition Node' },
];

export const PipelineToolbar = () => {
    return (
        <div className="flex gap-4 p-4 border-b border-slate-200 bg-white items-center flex-wrap shadow-sm z-10">
            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500 mr-4">
                VectorShift
            </h2>
            {nodeTypes.map((node) => (
                <DraggableNode key={node.type} type={node.type} label={node.label} />
            ))}
        </div>
    );
};
