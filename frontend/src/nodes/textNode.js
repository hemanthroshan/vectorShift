// textNode.js

import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';

const REGEX = /{{\s*([^}]+)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const currText = data?.text || '';


  const { updateNodeField } = useStore(
    (state) => ({
      updateNodeField: state.updateNodeField,
    }),
    shallow
  );

  const handleTextChange = (e) => {
    updateNodeField(id, 'text', e.target.value);
  };

  const variables = [
    ...new Set(
      [...currText.matchAll(REGEX)].map((m) => m[1])
    ),
  ];

  let inputHandles = [
    ...variables.map((v) => ({
      id: `${id}-${v}`,
    })),
    { id: `${id}-input` },
  ];

  setTimeout(() => {
    inputHandles = []
  console.log('TextNode variables:', inputHandles);
  }, 3000);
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
     <BaseNode title="Text" inputs={inputHandles} outputs={outputHandles} width={nodeWidth} height={nodeHeight}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Text:
          <textarea 
            type="text" 
            value={currText}
            onChange={handleTextChange}
            style={{
              maxHeight: `${lines * 25}px`,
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
