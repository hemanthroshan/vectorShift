// submit.js
import { useStore } from './store';
export const SubmitButton = () => {
    const { nodes, edges } = useStore()

    const formData = new FormData();

    formData.append('pipeline', JSON.stringify({nodes, edges}));

    const handleSubmit = async() => {
        try{
            const response = await fetch('http://localhost:8000/pipelines/parse',{
                method: 'POST',
                body: formData
            });
            if(!response.ok){
                throw new Error('Failed to parse pipeline');
            }
            const result = await response.json();
            console.log('Pipeline analysis result:', result);
            alert(
                `Pipeline Analysis\n\n` +
                `Nodes: ${result.num_nodes}\n` +
                `Edges: ${result.num_edges}\n` +
                `Is DAG: ${result.is_dag ? 'Yes' : 'No'}`
            );
        } catch (error) {
            alert('Error submitting pipeline. Please check the console for details.');
            console.error('Error submitting pipeline:', error);
        }
    }
    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button type="button" onClick={handleSubmit} className="submit-button" disabled={nodes.length === 0}>
                Submit
            </button>
        </div>
    );
}
