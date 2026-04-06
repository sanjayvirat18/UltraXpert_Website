import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Stethoscope, Image as ImageIcon, Zap, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../api/auth';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            await authService.login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000] text-black dark:text-white flex flex-col font-sans">

            {/* Main Content Area */}
            <div className="flex-1 flex items-center justify-center p-4 lg:p-0">
                <div className="max-w-[1000px] w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">

                    {/* Left Column: Hero Showcase */}
                    <div className="hidden lg:flex flex-col w-1/2 relative space-y-10">
                        {/* Logo area */}
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                                <Activity className="w-7 h-7 text-white" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">UltraXpert</span>
                        </div>

                        <h1 className="text-4xl lg:text-[42px] leading-[1.2] font-semibold tracking-tight">
                            Experience unprecedented clarity with AI-powered <br />
                            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">ultrasound enhancement</span>.
                        </h1>

                        {/* Mockup Floating Cards */}
                        <div className="relative h-[360px] w-full mt-8">
                            {/* Card 1: Original */}
                            <motion.div
                                initial={{ opacity: 0, x: -20, y: 20, rotate: -5 }}
                                animate={{ opacity: 1, x: 0, y: 0, rotate: -6 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="absolute left-0 top-16 w-52 h-72 bg-[#121212] rounded-2xl border border-white/10 p-2 shadow-2xl flex flex-col z-10"
                            >
                                <div className="w-full h-full bg-gray-900 rounded-xl overflow-hidden relative flex items-center justify-center">
                                    <img src="/original_scan.png" alt="Original Scan" className="w-full h-full object-cover opacity-60" />
                                    <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
                                    <span className="absolute text-white/70 text-sm font-medium drop-shadow-md">Original Scan</span>
                                </div>
                            </motion.div>

                            {/* Card 2: Enhanced */}
                            <motion.div
                                initial={{ opacity: 0, x: 20, y: -20, rotate: 5 }}
                                animate={{ opacity: 1, x: 0, y: 0, rotate: 4 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="absolute right-4 top-0 w-64 h-80 bg-[#1C1C1E] rounded-2xl border border-blue-500/40 p-2 shadow-[0_0_50px_rgba(59,130,246,0.25)] flex flex-col z-20"
                            >
                                <div className="w-full h-full bg-black rounded-xl overflow-hidden relative flex items-center justify-center border border-white/10">
                                    <img src="/enhanced_scan.png" alt="Enhanced Scan" className="w-full h-full object-cover" />
                                    <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                                    <span className="absolute text-white text-lg font-bold tracking-wide drop-shadow-lg">Enhanced UI</span>
                                    <div className="absolute top-3 right-3 bg-blue-500 rounded-full p-2 shadow-lg z-10">
                                        <Zap className="w-4 h-4 text-white fill-current" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Column: Login Form */}
                    <div className="w-full lg:w-[400px] flex flex-col items-center">

                        {/* Mobile Logo (only visible on small screens) */}
                        <div className="lg:hidden flex flex-col items-center mb-8">
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg mb-4">
                                <Activity className="w-8 h-8 text-white" />
                            </div>
                            <span className="text-3xl font-bold tracking-tight">UltraXpert</span>
                        </div>

                        <div className="w-full bg-white dark:bg-black lg:border lg:border-gray-200 dark:lg:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[24px] lg:p-8">
                            <h2 className="hidden lg:block text-[22px] font-semibold mb-6">Log into UltraXpert</h2>

                            <form className="space-y-4" onSubmit={handleLogin}>
                                {error && (
                                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 p-3 rounded-xl text-sm font-medium">
                                        {error}
                                    </div>
                                )}
                                <div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-gray-50 dark:bg-[#121212] border border-gray-200 dark:border-[#2C2C2E] focus:border-blue-500 dark:focus:border-[#4A4A4C] rounded-xl py-3.5 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] focus:outline-none transition-all text-[14px]"
                                        placeholder="Email or medical ID"
                                        required
                                    />
                                </div>
                                <div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-gray-50 dark:bg-[#121212] border border-gray-200 dark:border-[#2C2C2E] focus:border-blue-500 dark:focus:border-[#4A4A4C] rounded-xl py-3.5 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] focus:outline-none transition-all text-[14px]"
                                        placeholder="Password"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full mt-2 py-3.5 px-4 rounded-xl text-white font-semibold text-[15px] bg-[#005CFF] hover:bg-[#0050E6] transition-colors flex items-center justify-center"
                                >
                                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Log In'}
                                </button>

                                <div className="flex justify-center pt-2">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/reset-password')}
                                        className="text-[13px] text-gray-500 dark:text-[#8E8E93] hover:text-black dark:hover:text-[#EAEAEA] transition-colors"
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                            </form>

                            <div className="flex items-center my-6">
                                <div className="flex-1 h-[1px] bg-gray-200 dark:bg-[#2C2C2E]"></div>
                                <span className="px-4 text-[13px] text-gray-500 dark:text-[#8E8E93] font-medium uppercase tracking-wider">or</span>
                                <div className="flex-1 h-[1px] bg-gray-200 dark:bg-[#2C2C2E]"></div>
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate('/create-account')}
                                className="w-full py-3.5 px-4 rounded-xl text-black dark:text-white font-semibold text-[15px] border border-gray-200 dark:border-[#2C2C2E] hover:border-blue-200 dark:hover:border-[#4A4A4C] hover:bg-gray-50 dark:hover:bg-transparent transition-colors"
                            >
                                Create new account
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Modern Footer similar to Instagram */}
            <footer className="w-full py-8 text-center text-[12px] text-[#737373] mt-auto">
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-3 max-w-4xl mx-auto px-4">
                    <a href="#" className="hover:underline">About</a>
                    <a href="#" className="hover:underline">Blog</a>
                    <a href="#" className="hover:underline">Jobs</a>
                    <a href="#" className="hover:underline">Help</a>
                    <a href="#" className="hover:underline">API</a>
                    <a href="#" className="hover:underline">Privacy</a>
                    <a href="#" className="hover:underline">Terms</a>
                    <a href="#" className="hover:underline">Locations</a>
                    <a href="#" className="hover:underline">HIPAA Compliance</a>
                </div>
                <div className="flex flex-wrap justify-center gap-x-4">
                    <span>English</span>
                    <span>© 2026 UltraXpert Inc.</span>
                </div>
            </footer>

        </div>
    );
};

export default LoginScreen;
