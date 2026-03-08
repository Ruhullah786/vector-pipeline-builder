from fastapi import FastAPI, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import uvicorn

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    nodes = pipeline.nodes
    edges = pipeline.edges
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Check if DAG
    # Build adjacency list
    adj_list = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in adj_list and target in adj_list:
            adj_list[source].append(target)
            
    # DFS to detect cycle
    # 0 = unvisited, 1 = visiting, 2 = visited
    state = {node['id']: 0 for node in nodes}
    is_dag = True
    
    def has_cycle(node_id):
        if state[node_id] == 1:
            return True
        if state[node_id] == 2:
            return False
            
        state[node_id] = 1
        for neighbor in adj_list[node_id]:
            if has_cycle(neighbor):
                return True
                
        state[node_id] = 2
        return False
        
    for node in nodes:
        if state[node['id']] == 0:
            if has_cycle(node['id']):
                is_dag = False
                break
                
    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
