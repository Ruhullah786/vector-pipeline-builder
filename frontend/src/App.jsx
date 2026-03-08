import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import '@xyflow/react/dist/style.css';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col font-sans overflow-hidden">
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
