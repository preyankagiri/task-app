import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function TaskList({ tasks, setTasks }) {

    const toggleStatus = (id) => {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' }
                : task
        ));
    };
    console.log('task', tasks)
    // delete task
    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className='px-0 py-6'>
            <h2 className='text-3xl font-bold mb-4 '>Tasks</h2>
            <Link
                to='/tasks/new'
                className='mb-4 inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
            >
                Add New Task
            </Link>

            <div className='space-y-3'>
                {tasks.map(task => (
                    <div
                        key={task.id}
                        className='bg-white p-4 rounded shadow w-full max-w-full  mx-auto flex flex-col sm:flex-row justify-between items-start  gap-4"'
                    >
                        <div className=' min-w-0 flex-1'>
                            <h3 className=
                                {task.status === 'completed' ? 'line-through' : ''}>
                                <p className='text-xl font-bold'> {task.title}</p>
                            </h3>
                            <div className='grid grid-col-1  gap-4 items-center  '>
                                <p className='mt-4'>Category: {task.category}</p>
                                <p className='text-md'>Priority: {task.priority}</p>
                                <p className='mb-4'>Due date: {task.dueDate}</p>
                            </div>
                            <div className='flex flex-wrap text-center gap-2 mt-2 sm:mt-0 '>
                                <button
                                    onClick={() => toggleStatus(task.id)}
                                    className='px-3 py-1 sm:px-1 lg:px-3 bg-green-500 text-white rounded hover:bg-green-600'

                                >
                                    {task.status}
                                </button>
                                <Link
                                    to={`/tasks/${task.id} `}
                                    className='px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600'
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className='px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600'
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default TaskList