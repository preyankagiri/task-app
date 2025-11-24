import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import fbLogo from '../assets/Facebook_Logo_(2019).png';
import loginImg from '../assets/Login.avif';

export default function Login({ setIsLoggedIn }) {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        /* global google */
        google.accounts.id.initialize({
            client_id:
                '298651847328-6cker77284qnphph72ud7mnvultv7ao8.apps.googleusercontent.com',
            callback: handleGoogleResponse,
        });

        google.accounts.id.renderButton(
            document.getElementById('googleSignInDiv'),
            { theme: 'outline', size: 'large', width: '100%' }
        );

        google.accounts.id.prompt(); // optional: One Tap
    }, []);

    const handleGoogleResponse = (response) => {
        console.log('Google credential:', response.credential);
        localStorage.setItem('user', response.credential);
        setIsLoggedIn(true);
        navigate('/');
    };

    const validateForm = () => {
        const newErrors = {};
        if (!email) newErrors.email = 'Email is required';
        if (!password) newErrors.password = 'Password is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log('Form submitted:', { email, password });
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
            {/* Login Form */}
            <div className="flex flex-col justify-center items-center h-screen bg-gray-100 w-full">
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded shadow-md w-full max-w-md text-center relative"
                >
                    <h2 className="text-2xl font-bold mb-4">Login</h2>
                    <p className="mb-2.5 font-bold">Sign Up to Get Started</p>

                    <div className="flex flex-col relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="rounded shadow h-5 mt-1.5 px-4 py-4 bg-gray-200"
                            placeholder="Email"
                        />
                        {errors.email && (
                            <span className="text-red-500 text-sm">{errors.email}</span>
                        )}

                        <div className="relative mt-2">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="rounded shadow h-5 px-4 py-4 w-full bg-gray-200"
                                placeholder="Password"
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                        {errors.password && (
                            <span className="text-red-500 text-sm">{errors.password}</span>
                        )}
                    </div>

                    <div className="flex justify-center">
                        <button
                            type="submit"
                            className="bg-blue-500 text-white rounded text-bold h-8 mt-2 px-4 hover:bg-blue-600"
                        >
                            Login Now
                        </button>
                    </div>

                    <div
                        className="flex flex-col mt-5 rounded-2xl px-2 py-1.5"
                        id="googleSignInDiv"
                    ></div>

                    <button className="flex justify-items-center w-full mt-2 border border-gray-300 rounded px-3.5 py-1.5 text-center text-gray-700 text-s">
                        <img src={fbLogo} className="w-5 mr-4" alt="Facebook" />
                        Login with Facebook
                    </button>
                </form>
            </div>

            {/* Right Image */}
            <div className="hidden md:flex justify-center items-center bg-linear-to-bl from-purple-400 via-indigo-400 to-blue-500">
                <div className="bg-purple-300 w-80 h-80 flex justify-center items-center rounded border border-white">
                    <img
                        className="w-60 h-60 object-contain rounded"
                        src={loginImg}
                        alt="loginimg"
                    />
                </div>
            </div>
        </div>
    );
}
