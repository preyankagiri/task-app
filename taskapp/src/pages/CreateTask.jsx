import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CreateTask({ tasks, setTasks }) {
    // const [title, setTitle] = useState('')
    // const [status, setStatus] = useState('')
    // const [category, setcategory] = useState('');
    // const [priority, setPriority] = useState('');
    // const [dueDate, setDueDate] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        status: '',
        category: '',
        priority: '',
        dueDate: ''
    })
    const navigate = useNavigate();


    const handleChange = (e) => {
        const { name, value } = e.target; // destructure from target, not e
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCreate = () => {
        const newTask = {
            id: tasks.length + 1,
            ...formData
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
                    name='title'
                    value={formData.title}

                    onChange={handleChange}
                />
                <label>Status</label>
                <select
                    className='border h-10 rounded'
                    name='status'
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value='' disabled>select status</option>
                    <option value='Pending'>Pending</option>
                    <option value='Completed'>Completed</option>
                </select>
                <label>Category</label>
                <input className='border rounded shadow h-10 '
                    name='category'
                    type='text' value={formData.category} onChange={handleChange} />
                <label>Priority</label>
                <select className='border rounded shadow h-10'
                    name='priority'
                    value={formData.priority} onChange={handleChange}>
                    <option value='' disabled >Select priority</option>
                    <option value='Low'>Low</option>
                    <option value='Medium'>Medium</option>
                    <option value='High'>High</option>
                </select>

                <label>Due Date</label>
                <input
                    className='border rounded h-10'
                    name='dueDate'
                    type="date" value={formData.dueDate} onChange={handleChange} />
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