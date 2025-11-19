import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CreateTask({ tasks, setTasks }) {
    const [title, setTitle] = useState('')
    const [status, setStatus] = useState('pending')
    const [category, setcategory] = useState('');
    const [priority, setPriority] = useState('Low');
    const [dueDate, setDueDate] = useState('');

    const navigate = useNavigate()

    const handleCreate = () => {
        const newTask = {
            id: tasks.length + 1,
            title,
            status,
            category,
            priority,
            dueDate
        };
        setTasks([...tasks, newTask])
        navigate('/tasks')
    }

    return (
        <div className='space-y-4'>
            <h2 className='text-3xl font-bold'>Add New Task</h2>
            <div className='flex flex-col gap-3'>
                <label>Title</label>
                <input
                    className='border p-2 rounded'
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <label>Status</label>
                <select
                    className='border h-10 rounded'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option value='pending'>Pending</option>
                    <option value='completed'>Completed</option>
                </select>
                <label>Category</label>
                <input className='border rounded shadow h-10 ' type="text" value={category} onChange={e => setcategory(e.target.value)} />
                <label>Priority</label>
                <select className='border rounded shadow h-10' value={priority} onChange={e => setPriority(e.target.value)}>
                    <option >Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <label>Due Date</label>
                <input
                    className='border rounded h-10'
                    type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                <button
                    onClick={handleCreate}
                    className='bg-blue-500 text-white px-4 py-2 rounded'
                >
                    Add Task
                </button>
            </div>
        </div>
    )


}