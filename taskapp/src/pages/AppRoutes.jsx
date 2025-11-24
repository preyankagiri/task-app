import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import DashboardOverview from './DashboardOverview';
import TaskList from './TaskList';
import TaskDetail from './TaskDetail';
import CreateTask from './CreateTask';
import Login from './Login';

export default function AppRoutes({ isLoggedIn, setIsLoggedIn, tasks, setTasks }) {
    return (
        <Routes>
            {/* Login route */}
            <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

            {/* Protected routes */}
            <Route
                path="/"
                element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" />}
            >
                <Route index element={<DashboardOverview />} />
                <Route path="tasks" element={<TaskList tasks={tasks} setTasks={setTasks} />} />
                <Route path="tasks/new" element={<CreateTask tasks={tasks} setTasks={setTasks} />} />
                <Route path="tasks/:id" element={<TaskDetail tasks={tasks} setTasks={setTasks} />} />
            </Route>
        </Routes>
    );
}
