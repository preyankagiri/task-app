import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
function TaskDetail({ tasks, setTasks }) {
    const { id } = useParams();
    const navigate = useNavigate();


    const taskId = parseInt(id);
    const [task, setTask] = useState(null);

    const [title, setTitle] = useState('');
    const [status, setStatus] = useState('Pending');

    const [category, setcategory] = useState('');
    const [priority, setPriority] = useState('Low');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        const taskId = parseInt(id);
        const foundTask = tasks.find(t => t.id === taskId);
        if (foundTask) {
            setTask(foundTask);
            setTitle(foundTask.title);
            setStatus(foundTask.status.trim());
            setcategory(foundTask.category);
            setPriority(foundTask.priority);
            setDueDate(foundTask.dueDate);
        }
    }, [taskId, tasks]);

    if (!task) {
        return <p>Task not found</p>;
    }

    const handleSave = () => {
        const updatedTasks = tasks.map(t =>
            t.id === taskId ? { ...t, title, status, category, priority, dueDate } : t
        );
        setTasks(updatedTasks);
        navigate('/tasks');
    };

    return (
        <div className='space-y-4'>
            <h2 className='text-3xl font-bold'>Edit Task</h2>

            <div className='flex flex-col gap-3'>
                <label className='font-semibold'>Title</label>
                <input
                    type='text'
                    className='border p-2 rounded'
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <label className='font-semibold'>Status</label>
                <select
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option selected unselectable=''>select status</option>
                    <option value='Pending'>Pending</option>
                    <option value='Completed'>Completed</option>
                </select>
                <label>Category</label>
                <input type='text' value={category} onChange={e => setcategory(e.target.value)} />
                <label>Priority</label>
                <select value={priority} onChange={e => setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
                <label>Due Date</label>
                <input type='date' value={dueDate} onChange={e => setDueDate(e.target.value)} />
                <button
                    onClick={handleSave}
                    className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
                >
                    Save
                </button>
            </div>
        </div>
    );
}
export default TaskDetail;