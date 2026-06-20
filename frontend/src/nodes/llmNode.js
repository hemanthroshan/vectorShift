// llmNode.js

import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {

  const inputHandles = [
    { id: `${id}-system`,  style: { top: `${100/3}%` } },
    { id: `${id}-prompt`,  style: { top: `${200/3}%` } }
  ]; 

  const outputHandles = [
    { id: `${id}-response` }
  ];
  return (
    <>
      <BaseNode title="LLM" inputs={inputHandles} outputs={outputHandles}>
        <div>
          <span>This is a LLM.</span>
        </div>
      </BaseNode>
    </>
    
  );
}
