import React, { useState, useEffect } from 'react';
import { BrowserRouter } from "react-router-dom";
import AppRoutes from './pages/AppRoutes';
import { GoogleOAuthProvider } from '@react-oauth/google';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  })
  // Persist login in localStorage
  useEffect(() => {
    const saved = localStorage.getItem('isLoggedIn');
    if (saved === 'true') setIsLoggedIn(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
  }, [isLoggedIn]);

  return (
    <GoogleOAuthProvider clientId="298651847328-6cker77284qnphph72ud7mnvultv7ao8.apps.googleusercontent.com">
      <BrowserRouter>
        <AppRoutes isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}
          tasks={tasks}
          setTasks={setTasks}
        />
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;
