import { Handle, Position } from 'reactflow';
import '../styles/baseNode.css';

export const BaseNode = ({ title, children, inputs = [], outputs = [], width = 200, height = 80, border = '1px solid black' }) => {

  return (
    <div className="base-node" style={{ width, minHeight: height, border }}>
      {inputs.map((input, index) => (
        <Handle 
          type="target"
          position={Position.Left}
          style={input.style}
          id={input.id}
          key={input.id}
        />
      ))}
      
      <div className="base-node-title">
        <span>{title}</span>
      </div>
      <div className="base-node-content">
        {children}
      </div>
      {outputs.map((output, index) => (
        <Handle
          type="source"
          position={Position.Right}
          id={output.id}
          style={output.style}
          key={output.id}
        />
      ))}
    </div>
  );
};