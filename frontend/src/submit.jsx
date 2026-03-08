import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        try {
            const body = {
                nodes: nodes.map(n => ({ id: n.id, type: n.type })),
                edges: edges.map(e => ({ source: e.source, target: e.target }))
            };

            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            
            alert(`Pipeline Analysis\n\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? 'Yes' : 'No'}`);
            
        } catch (error) {
            console.error('Error parsing pipeline:', error);
            alert('Failed to parse the pipeline. Is the backend running?');
        }
    };

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <button 
                onClick={handleSubmit}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2 border-2 border-white/20 backdrop-blur-sm"
            >
                🚀 Submit Pipeline
            </button>
        </div>
    );
};
