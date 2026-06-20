// inputNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const outputs = [{ id: `${id}-value` }];

  return (
    <>
      <BaseNode title="Input" inputs={[]} outputs={outputs}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Name:
            <input
              type="text"
              value={currName}
              onChange={handleNameChange}
              className="node-input"
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Type:
            <select value={inputType} onChange={handleTypeChange} className="node-select">
              <option value="Text">Text</option>
              <option value="File">File</option>
            </select>
          </label>
      </div>
      </BaseNode>
    </>
  );
}
