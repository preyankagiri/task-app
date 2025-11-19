import React, { useEffect, useState } from 'react'
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function DashboardOverview() {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Buy groceries', status: 'completed' },
        { id: 2, title: 'Complete project', status: 'pending' },
        { id: 3, title: 'Read book', status: 'completed' },
    ]);

    const completedCount = tasks.filter(task => task.status === 'completed').length;
    const pendingCount = tasks.filter(task => task.status === 'pending').length;

    const data = {
        labels: ['Completed', 'Pending'],
        datasets: [
            {
                label: 'Tasks',
                data: [completedCount, pendingCount],
                backgroundColor: ['#34D399', '#FBBF24']
            }
        ]
    };
    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Task Status Overview' },
        },
    };

    return (
        <div className='space-y-4'>
            <h2 className='text-3xl font-bold'>Dashboard Overview</h2>
            <p className='text-gray-600'>Summary of your tasks and progress.</p>

            <div className='border p-4 rounded bg-white shadow'>
                <Bar data={data} options={options} />
            </div>
        </div>
    );
}

export default DashboardOverview