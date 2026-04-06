import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Key, LogOut, ArrowUpRight, Trash2, FileText, FileSignature, Check, ScanFace } from 'lucide-react';
import { ChevronsUpDown } from 'lucide-react';

const InnerPolicyView = ({ title, text, onBack }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 absolute inset-0 bg-[#F2F2F7] dark:bg-black"
    >
        <div className="w-full flex items-center mb-6 relative justify-center">
            <button
                onClick={onBack}
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
            >
                <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
            </button>
            <h1 className="text-[19px] font-semibold text-black dark:text-white pb-1 pt-1">
                {title}
            </h1>
        </div>

        <div className="flex flex-col mb-8 px-2">
            <h1 className="text-[28px] font-bold text-black dark:text-white mb-4 leading-tight">
                {title}
            </h1>
            <div className="text-[16px] text-black dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {text}
            </div>
        </div>
    </motion.div>
);

const SecurityPrivacyView = ({ onBack }) => {
    const [patientData, setPatientData] = useState(true);
    const [analytics, setAnalytics] = useState(false);
    const [crashReports, setCrashReports] = useState(true);
    const [biometricLock, setBiometricLock] = useState(false);
    const [autoLock, setAutoLock] = useState('1 Minute');
    const [showAutoLockDropdown, setShowAutoLockDropdown] = useState(false);
    const [showLogoutPopup, setShowLogoutPopup] = useState(false);
    const [showExportPopup, setShowExportPopup] = useState(false);
    const [showClearPopup, setShowClearPopup] = useState(false);
    const [activeSubView, setActiveSubView] = useState('main');
    const navigate = useNavigate();

    return (
        <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
                {activeSubView === 'main' && (
                    <motion.div
                        key="main"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 absolute inset-0 bg-[#F2F2F7] dark:bg-black"
                    >
                        <div className="w-full flex items-center mb-6 relative">
                            <button
                                onClick={onBack}
                                className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                            >
                                <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                            </button>
                        </div>

                        <h1 className="text-[28px] font-bold text-black dark:text-white mb-6 leading-tight">
                            Security & Privacy
                        </h1>

                        <div className="flex flex-col space-y-6">

                            {/* Security Container */}
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">
                                {/* Biometric Lock */}
                                <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex justify-between items-center cursor-pointer" onClick={() => setBiometricLock(!biometricLock)}>
                                    <div className="flex items-center space-x-3">
                                        <ScanFace className="w-[18px] h-[18px] text-[var(--theme-primary)]" />
                                        <span className="text-[17px] text-black dark:text-white">Biometric Lock</span>
                                    </div>
                                    <div className={`w-[46px] h-7 rounded-full flex items-center p-0.5 transition-colors duration-300 ${biometricLock ? 'bg-[var(--theme-primary)] justify-end' : 'bg-gray-300 dark:bg-[#3A3A3C] justify-start'}`}>
                                        <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-sm" />
                                    </div>
                                </div>

                                <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex justify-between items-center cursor-pointer relative" onClick={() => setShowAutoLockDropdown(true)}>
                                    <span className="text-[17px] text-black dark:text-white pl-[30px]">Auto Lock</span>
                                    <div className="flex items-center space-x-1">
                                        <span className="text-[17px] text-gray-500">{autoLock}</span>
                                        <ChevronsUpDown className="w-4 h-4 text-gray-500" />
                                    </div>
                                </div>

                                <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex justify-between items-center cursor-pointer group" onClick={() => navigate('/reset-password')}>
                                    <div className="flex items-center space-x-3">
                                        <Key className="w-[18px] h-[18px] text-[var(--theme-primary)]" />
                                        <span className="text-[17px] text-black dark:text-white group-hover:text-[var(--theme-primary)] transition-colors">Change Password</span>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-gray-400 dark:text-[#5A5A5C]" />
                                </div>

                                <div className="px-5 py-4 flex items-center space-x-3 cursor-pointer group hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-colors rounded-b-[24px]" onClick={() => setShowLogoutPopup(true)}>
                                    <LogOut className="w-[18px] h-[18px] text-red-500" />
                                    <span className="text-[17px] text-red-500">Logout From All Devices</span>
                                </div>
                            </div>

                            {/* Privacy */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Privacy</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">

                                    {/* Patient Data Protection */}
                                    <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex justify-between items-center cursor-pointer" onClick={() => setPatientData(!patientData)}>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-6 h-6 rounded bg-[var(--theme-primary)] flex items-center justify-center">
                                                <div className="w-3 h-3 bg-white" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
                                            </div>
                                            <span className="text-[17px] text-black dark:text-white">Patient Data Protection</span>
                                        </div>
                                        <div className={`w-[46px] h-7 rounded-full flex items-center p-0.5 transition-colors duration-300 ${patientData ? 'bg-[var(--theme-primary)] justify-end' : 'bg-gray-300 dark:bg-[#3A3A3C] justify-start'}`}>
                                            <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-sm" />
                                        </div>
                                    </div>

                                    {/* Allow Analytics */}
                                    <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex justify-between items-center cursor-pointer" onClick={() => setAnalytics(!analytics)}>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-6 h-6 rounded bg-[var(--theme-primary)] flex items-end justify-center space-x-[2px] p-1">
                                                <div className="w-1 h-2 bg-white rounded-sm" />
                                                <div className="w-1 h-3.5 bg-white rounded-sm" />
                                                <div className="w-1 h-1.5 bg-white rounded-sm" />
                                            </div>
                                            <span className="text-[17px] text-black dark:text-white">Allow Analytics</span>
                                        </div>
                                        <div className={`w-[46px] h-7 rounded-full flex items-center p-0.5 transition-colors duration-300 ${analytics ? 'bg-[var(--theme-primary)] justify-end' : 'bg-gray-300 dark:bg-[#3A3A3C] justify-start'}`}>
                                            <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-sm" />
                                        </div>
                                    </div>

                                    {/* Allow Crash Reports */}
                                    <div className="px-5 py-4 flex justify-between items-center cursor-pointer" onClick={() => setCrashReports(!crashReports)}>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-6 h-6 rounded bg-[var(--theme-primary)] flex items-center justify-center">
                                                <span className="text-white text-xs font-bold font-serif mb-0.5">!</span>
                                            </div>
                                            <span className="text-[17px] text-black dark:text-white">Allow Crash Reports</span>
                                        </div>
                                        <div className={`w-[46px] h-7 rounded-full flex items-center p-0.5 transition-colors duration-300 ${crashReports ? 'bg-[var(--theme-primary)] justify-end' : 'bg-gray-300 dark:bg-[#3A3A3C] justify-start'}`}>
                                            <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-sm" />
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Data Management */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Data Management</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">
                                    <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex items-center space-x-3 cursor-pointer group hover:bg-black/5 dark:hover:bg-white/5 transition-colors" onClick={() => setShowExportPopup(true)}>
                                        <ArrowUpRight className="w-[18px] h-[18px] text-[var(--theme-primary)]" />
                                        <span className="text-[17px] text-[var(--theme-primary)]">Export Data</span>
                                    </div>

                                    <div className="px-5 py-4 flex items-center space-x-3 cursor-pointer group hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-colors rounded-b-[24px]" onClick={() => setShowClearPopup(true)}>
                                        <Trash2 className="w-[18px] h-[18px] text-red-500" />
                                        <span className="text-[17px] text-red-500">Clear Cache</span>
                                    </div>
                                </div>
                            </div>

                            {/* Policy */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Policy</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">
                                    <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 flex justify-between items-center cursor-pointer group hover:bg-black/5 dark:hover:bg-white/5 transition-colors" onClick={() => setActiveSubView('privacy')}>
                                        <div className="flex items-center space-x-3">
                                            <FileText className="w-[18px] h-[18px] text-[var(--theme-primary)]" />
                                            <span className="text-[17px] text-black dark:text-white">Privacy Policy</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-400 dark:text-[#5A5A5C]" />
                                    </div>

                                    <div className="px-5 py-4 flex justify-between items-center cursor-pointer group hover:bg-black/5 dark:hover:bg-white/5 transition-colors rounded-b-[24px]" onClick={() => setActiveSubView('terms')}>
                                        <div className="flex items-center space-x-3">
                                            <FileSignature className="w-[18px] h-[18px] text-[var(--theme-primary)]" />
                                            <span className="text-[17px] text-black dark:text-white">Terms & Conditions</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-400 dark:text-[#5A5A5C]" />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}

                {activeSubView === 'privacy' && (
                    <InnerPolicyView
                        key="privacy"
                        title="Privacy Policy"
                        text={`We respect your privacy. This application is designed for healthcare use and patient data protection is a priority.\n\n• Patient information is securely handled.\n• No data is shared without permission.\n• Images and reports remain protected.\n\n(Replace this text with your official privacy policy.)`}
                        onBack={() => setActiveSubView('main')}
                    />
                )}

                {activeSubView === 'terms' && (
                    <InnerPolicyView
                        key="terms"
                        title="Terms & Conditions"
                        text={`Please read these terms and conditions carefully before using the UltraXpert application.\n\n• You must be a qualified medical professional to use this software for clinical diagnosis.\n• All AI enhancements are meant to support, not replace, clinical judgment.\n• Data should only be uploaded with proper consent.\n\n(Replace this text with your official terms and conditions.)`}
                        onBack={() => setActiveSubView('main')}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {/* Auto Lock Menus */}
                {showAutoLockDropdown && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-[2px]" onClick={() => setShowAutoLockDropdown(false)}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-[#2C2C2E] rounded-[24px] shadow-xl pt-2 pb-2 w-full max-w-[280px]"
                            onClick={e => e.stopPropagation()}
                        >
                            {['Immediately', '30 Seconds', '1 Minute', '5 Minutes'].map((opt, index) => (
                                <div key={opt} onClick={() => { setAutoLock(opt); setShowAutoLockDropdown(false); }} className={`px-5 py-[14px] flex items-center cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5 ${index !== 3 ? 'border-b border-gray-100 dark:border-[#3A3A3C]' : ''}`}>
                                    <div className="w-[30px] flex items-center justify-center">
                                        {autoLock === opt && <Check className="w-[18px] h-[18px] text-black dark:text-white mr-1" strokeWidth={2.5} />}
                                    </div>
                                    <span className="text-[17px] text-black dark:text-white">{opt}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                )}

                {/* Logout Popup */}
                {showLogoutPopup && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-[24px] p-6 w-full max-w-[320px] shadow-xl flex flex-col items-center justify-center"
                        >
                            <h3 className="text-[17px] font-bold text-black dark:text-white text-center mb-1">Logout from all devices?</h3>
                            <p className="text-[13px] text-gray-500 dark:text-[#8E8E93] text-center mb-5 leading-relaxed px-2">
                                This will sign out your account from all devices where you are logged in.
                            </p>
                            <div className="flex w-full space-x-3">
                                <button
                                    onClick={() => setShowLogoutPopup(false)}
                                    className="flex-1 py-3 rounded-[16px] bg-gray-200/60 dark:bg-[#2C2C2E] text-[var(--theme-primary)] font-medium text-[16px] transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        setShowLogoutPopup(false);
                                        navigate('/');
                                    }}
                                    className="flex-1 py-3 rounded-[16px] bg-gray-200/60 dark:bg-[#2C2C2E] text-red-500 font-medium text-[16px] transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* Clear Cache Popup */}
                {showClearPopup && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-[24px] p-6 w-full max-w-[320px] shadow-xl flex flex-col items-center justify-center"
                        >
                            <h3 className="text-[17px] font-bold text-black dark:text-white text-center mb-1">Clear cache?</h3>
                            <p className="text-[13px] text-gray-500 dark:text-[#8E8E93] text-center mb-5 leading-relaxed px-2">
                                This removes temporary stored files. It will not delete your reports.
                            </p>
                            <div className="flex w-full space-x-3">
                                <button
                                    onClick={() => setShowClearPopup(false)}
                                    className="flex-1 py-3 rounded-[16px] bg-gray-200/60 dark:bg-[#2C2C2E] text-[var(--theme-primary)] font-medium text-[16px] transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        setShowClearPopup(false);
                                    }}
                                    className="flex-1 py-3 rounded-[16px] bg-gray-200/60 dark:bg-[#2C2C2E] text-red-500 font-medium text-[16px] transition-colors"
                                >
                                    Clear
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* Export Data Popup */}
                {showExportPopup && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-[24px] p-6 w-full max-w-[320px] shadow-xl flex flex-col items-center justify-center"
                        >
                            <h3 className="text-[17px] font-bold text-black dark:text-white text-center mb-1">Export Data</h3>
                            <p className="text-[13px] text-gray-500 dark:text-[#8E8E93] text-center mb-5 leading-relaxed px-2">
                                Your reports and app data will be prepared for export.
                            </p>
                            <div className="flex w-full">
                                <button
                                    onClick={() => setShowExportPopup(false)}
                                    className="flex-1 py-3 rounded-[16px] bg-gray-200/60 dark:bg-[#2C2C2E] text-[var(--theme-primary)] font-medium text-[16px] transition-colors"
                                >
                                    OK
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SecurityPrivacyView;
