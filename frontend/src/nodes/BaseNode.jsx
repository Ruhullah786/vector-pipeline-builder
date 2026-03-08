import { Handle, Position } from '@xyflow/react';

export const BaseNode = ({
  id,
  title,
  inputs = [], // { id: string, type?: 'target'|'source', position?: Position, style?: object, top?: string, hidden?: boolean, label?: string }
  outputs = [],
  children,
  className = '',
  icon: Icon,
  style = {}
}) => {
  return (
    <div 
      className={`bg-white rounded-xl shadow-md border border-slate-200 flex flex-col transition-all hover:shadow-lg ${className}`}
      style={{ minWidth: '240px', ...style }}
    >
      {/* Header */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2 rounded-t-xl">
        {Icon && <Icon className="w-4 h-4 text-indigo-500" />}
        <span className="font-semibold text-sm text-slate-700">{title}</span>
      </div>
      
      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        {children}
      </div>

      {/* Inputs */}
      {inputs.map((handle, idx) => (
        <div key={handle.id || `in-${idx}`} className="relative">
          <Handle
            type={handle.type || 'target'}
            position={handle.position || Position.Left}
            id={handle.id}
            style={{
              ...handle.style,
              top: handle.top ? handle.top : `${(100 / (inputs.length + 1)) * (idx + 1)}%`,
            }}
            className={handle.hidden ? '!hidden' : ''}
          />
          {handle.label && (
            <span 
              className="absolute text-[10px] text-slate-500 font-medium" 
              style={{
                left: '-28px',
                top: handle.top ? `calc(${handle.top} - 8px)` : `calc(${(100 / (inputs.length + 1)) * (idx + 1)}% - 8px)`
              }}
            >
              {handle.label}
            </span>
          )}
        </div>
      ))}

      {/* Outputs */}
      {outputs.map((handle, idx) => (
        <Handle
          key={handle.id || `out-${idx}`}
          type={handle.type || 'source'}
          position={handle.position || Position.Right}
          id={handle.id}
          style={{
            ...handle.style,
            top: handle.top ? handle.top : `${(100 / (outputs.length + 1)) * (idx + 1)}%`,
          }}
          className={handle.hidden ? '!hidden' : ''}
        />
      ))}
    </div>
  );
};
