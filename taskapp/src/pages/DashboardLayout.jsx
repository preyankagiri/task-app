import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function DashboardLayout() {
    return (
        <div className='flex h-screen'>
            <div className='w-64 bg-gray-800 text-white p-4'>
                <h1 className='text-2xl font-bold mb-6 '>Task Tracker</h1>
                <nav className='flex flex-col gap-2 '>
                    <Link className='hover:bg-gray-700 p-2 rounded' to='/'>
                        Dashboard
                    </Link>
                    <Link className='hover:bg-gray-700 p-2 rounded' to='/tasks'>
                        Tasks
                    </Link>
                </nav>
            </div>

            <div className='flex-1 p-6 bg-gray-100 overflow-auto'>
                <Outlet />
            </div>
        </div >
    );
}

