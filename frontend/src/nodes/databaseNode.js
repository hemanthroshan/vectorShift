import { BaseNode } from "./baseNode";
import { useState } from "react";


export const DatabaseNode = ({id, data}) => {
    const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
    const [inputType, setInputType] = useState(data.inputType || 'Text');
    
    const handleNameChange = (e) => {
        setCurrName(e.target.value);
    };
    
    const handleTypeChange = (e) => {
        setInputType(e.target.value);
    };
    const inputHandles = [{ id: `${id}-input` }];
    const outputHandles = [{ id: `${id}-output` }];
    return (
        <>
            <BaseNode title="Database" inputs={inputHandles} outputs={outputHandles}>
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
    )
}