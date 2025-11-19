import react, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import DashboardLayout from './DashboardLayout'
import DashboardOverview from './DashboardOverview'
import TaskList from './TaskList'
import TaskDetail from './TaskDetail'
import CreateTask from './CreateTask'

export default function AppRoutes() {

    const [tasks, setTasks] = useState([
        { id: 1, title: 'Buy groceries', category: 'Personal', priority: 'Medium', status: 'pending', dueDate: '2025-11-25' },
        { id: 2, title: 'Complete project', category: 'Work', priority: 'High', status: 'completed', dueDate: '2025-11-20' },
        { id: 3, title: 'Read book', category: 'Perosnal', priority: 'Low', status: 'pending', dueDate: '2025-11-30' },
    ]);

    return (
        <Routes>
            <Route path='/' element={<DashboardLayout />}>
                <Route index element={<DashboardOverview />} />

                <Route path='tasks' element={<TaskList tasks={tasks} setTasks={setTasks} />} />
                <Route path='tasks/new' element={<CreateTask tasks={tasks} setTasks={setTasks} />} />
                <Route path='tasks/:id' element={<TaskDetail tasks={tasks} setTasks={setTasks} />} />
            </Route>
        </Routes>
    )
}