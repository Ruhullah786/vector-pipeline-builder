export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="cursor-grab font-medium text-sm text-slate-700 bg-slate-50 border border-slate-300 rounded-lg px-4 py-2 hover:bg-slate-100 hover:border-indigo-300 transition-all flex items-center justify-center min-w-[100px] shadow-sm active:scale-95"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="text-gray-600 mr-2">⠿</span>
      {label}
    </div>
  );
};
