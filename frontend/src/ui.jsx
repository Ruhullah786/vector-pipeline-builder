import { useState, useRef, useCallback } from 'react';
import { ReactFlow, Controls, Background, MiniMap, useReactFlow } from '@xyflow/react';
import { useStore } from './store';

import { InputNode } from './nodes/InputNode';
import { OutputNode } from './nodes/OutputNode';
import { LLMNode } from './nodes/LLMNode';
import { TextNode } from './nodes/TextNode';
import { MathNode } from './nodes/MathNode';
import { APINode } from './nodes/APINode';
import { FilterNode } from './nodes/FilterNode';
import { DelayNode } from './nodes/DelayNode';
import { ConditionNode } from './nodes/ConditionNode';

const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  math: MathNode,
  api: APINode,
  filter: FilterNode,
  delay: DelayNode,
  condition: ConditionNode,
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const { screenToFlowPosition } = useReactFlow();
    
    // Select state properties directly to prevent infinite render loops
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const getNodeID = useStore((state) => state.getNodeID);
    const addNode = useStore((state) => state.addNode);
    const onNodesChange = useStore((state) => state.onNodesChange);
    const onEdgesChange = useStore((state) => state.onEdgesChange);
    const onConnect = useStore((state) => state.onConnect);

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            if (event?.dataTransfer?.getData('application/reactflow')) {
              const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
              const type = appData?.nodeType;
        
              if (typeof type === 'undefined' || !type) {
                  return;
              }
        
              // In XYFlow v12, screenToFlowPosition handles the container bounds automatically!
              // We just pass it the raw clientX and clientY.
              const position = screenToFlowPosition({
                  x: event.clientX,
                  y: event.clientY,
              });
  
              const newNodeID = getNodeID(type);
              const newNode = {
                  id: newNodeID,
                  type,
                  position,
                  data: { id: newNodeID, nodeType: `${type}` },
              };
        
              addNode(newNode);
            }
        },
        [screenToFlowPosition, getNodeID, addNode]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div ref={reactFlowWrapper} className="flex-1 relative bg-slate-100 min-h-[600px]">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                nodeTypes={nodeTypes}
                proOptions={{ hideAttribution: true }}
                fitView
            >
                <Background color="#cbd5e1" gap={16} size={1} />
                <Controls />
                <MiniMap nodeStrokeColor="#6366f1" nodeColor="#eef2ff" maskColor="rgba(248, 250, 252, 0.7)" />
            </ReactFlow>
        </div>
    );
};
