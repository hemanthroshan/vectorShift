// textNode.js

import { BaseNode } from './baseNode';
import { useState } from 'react';

const REGEX = /{{\s*([^}]+)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setText] = useState(data?.text || '');
  const [variables, setVariables] = useState(data?.variables || []);

  const handleTextChange = (e) => {
    const value = e.target.value;
    setText(value);

    const extractedVars = [...new Set(
      [...value.matchAll(REGEX)].map(m => m[1])
    )];

    setVariables(extractedVars);
  };

  const inputHandles = variables.map((v, i) => ({
    id: `${id}-handle-${v}`,
    style: {
      top: `${((i + 1) * 100) / (variables.length + 1)}%`
    }
  }));
  
  const nodeWidth = Math.min(
    500,
    Math.max(200, currText.length * 8)
  );

  const lines = Math.max(1, currText.split('\n').length);

  const nodeHeight = Math.min(
    300,
    Math.max(80, 80 + lines * 25)
  );

  const outputHandles = [{ id: `${id}-output` }];
  return (
    <>
     <BaseNode key={`${id}-${variables.join('|')}`} title="Text" inputs={inputHandles} outputs={outputHandles} width={nodeWidth} height={nodeHeight}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Text:
          <textarea 
            type="text" 
            value={currText}
            onChange={handleTextChange}
            style={{
              height: `${lines * 25}px`,
              resize: 'none'
            }}
            className='node-textarea'
          />
        </label>
      </div>
     </BaseNode>
    </>
  );
}
