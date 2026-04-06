import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import {
    Bell, Moon, Palette, Briefcase, HardDrive, Shield, Key, HelpCircle, Mail, Info, FileText, Hand, LogOut, Trash2, ChevronRight
} from 'lucide-react';
import ClinicSettings from './settings_views/ClinicSettings';

import StorageView from './settings_views/StorageView';
import SecurityPrivacyView from './settings_views/SecurityPrivacyView';
import HelpSupportView from './settings_views/HelpSupportView';
import SendFeedbackView from './settings_views/SendFeedbackView';
import AboutView from './settings_views/AboutView';
import TermsOfServiceView from './settings_views/TermsOfServiceView';
import PrivacyPolicyView from './settings_views/PrivacyPolicyView';
import AppearanceView from './settings_views/AppearanceView';
import { AnimatePresence } from 'framer-motion';
import { userService } from '../../api/users';

const SettingsRow = ({ icon, title, toggle, arrow, isLast, danger, onClick }) => (
    <div
        className={`flex items-center justify-between p-4 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${!isLast ? 'border-b border-gray-200 dark:border-[#2C2C2E]/60' : ''}`}
        onClick={onClick}
    >
        <div className="flex items-center space-x-4">
            <div className={`w-9 h-9 rounded-full ${danger ? 'bg-red-100 dark:bg-[#3A1C1C]' : 'bg-blue-100 dark:bg-[#182836]'} flex items-center justify-center relative overflow-hidden`}>
                <div className={`absolute inset-0 ${danger ? 'bg-red-500/10' : 'bg-[var(--theme-primary-light)]/10'}`}></div>
                {React.cloneElement(icon, { className: `${danger ? 'text-red-500' : 'text-[var(--theme-primary-light)]'} w-[18px] h-[18px]`, strokeWidth: 2.2 })}
            </div>
            <span className={`text-[17px] font-medium ${danger ? 'text-red-500' : 'text-[var(--theme-primary-light)]'}`}>{title}</span>
        </div>

        {toggle && (
            <div className={`w-[46px] h-7 rounded-full flex items-center p-0.5 transition-colors duration-300 ${toggle === 'on' ? 'bg-[var(--theme-primary)] justify-end' : 'bg-gray-300 dark:bg-[#3A3A3C] justify-start'}`}>
                <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-sm" />
            </div>
        )}

        {arrow && (
            <ChevronRight className="text-gray-400 dark:text-[#4A4A4C] w-5 h-5" />
        )}
    </div>
);

const SettingsTab = () => {
    const [notifications, setNotifications] = React.useState(true);
    const { isDarkMode, toggleDarkMode } = useTheme();
    const [activeView, setActiveView] = React.useState('main');
    const [showDeletePopup, setShowDeletePopup] = React.useState(false);
    const navigate = useNavigate();

    return (
        <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
                {activeView === 'main' && (
                    <motion.div
                        key="main"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col p-6 md:p-10 max-w-3xl mx-auto w-full space-y-8 h-full overflow-y-auto no-scrollbar pb-24 md:pb-10 absolute inset-0"
                    >
                        {/* PREFERENCES */}
                        <div>
                            <div className="flex items-center mb-3">
                                <div className="w-1 h-3.5 bg-[var(--theme-primary-light)] mr-2"></div>
                                <h3 className="text-gray-500 dark:text-[#8E8E93] text-[13px] font-bold tracking-widest uppercase">Preferences</h3>
                            </div>
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-2 flex flex-col shadow-sm dark:shadow-none">
                                <SettingsRow
                                    icon={<Bell />} title="Notifications"
                                    toggle={notifications ? 'on' : 'off'}
                                    onClick={() => setNotifications(!notifications)}
                                />
                                <SettingsRow
                                    icon={<Moon />} title="Dark Mode"
                                    toggle={isDarkMode ? 'on' : 'off'}
                                    onClick={toggleDarkMode}
                                />
                                <SettingsRow icon={<Palette />} title="Appearance" arrow isLast onClick={() => setActiveView('appearance')} />
                            </div>
                        </div>

                        {/* CLINIC MANAGEMENT */}
                        <div>
                            <div className="flex items-center mb-3">
                                <div className="w-1 h-3.5 bg-[var(--theme-primary-light)] mr-2"></div>
                                <h3 className="text-gray-500 dark:text-[#8E8E93] text-[13px] font-bold tracking-widest uppercase">Clinic Management</h3>
                            </div>
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-2 flex flex-col shadow-sm dark:shadow-none">
                                <SettingsRow icon={<Briefcase />} title="Clinic Details" arrow onClick={() => setActiveView('clinic')} />
                                <SettingsRow icon={<HardDrive />} title="Storage" arrow isLast onClick={() => setActiveView('storage')} />
                            </div>
                        </div>

                        {/* SECURITY & PRIVACY */}
                        <div>
                            <div className="flex items-center mb-3">
                                <div className="w-1 h-3.5 bg-[var(--theme-primary-light)] mr-2"></div>
                                <h3 className="text-gray-500 dark:text-[#8E8E93] text-[13px] font-bold tracking-widest uppercase">Security & Privacy</h3>
                            </div>
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-2 flex flex-col shadow-sm dark:shadow-none">
                                <SettingsRow icon={<Shield />} title="Security & Privacy" arrow onClick={() => setActiveView('security')} />
                                <SettingsRow icon={<Key />} title="Change Password" arrow isLast onClick={() => navigate('/reset-password')} />
                            </div>
                        </div>

                        {/* HELP & SUPPORT */}
                        <div>
                            <div className="flex items-center mb-3">
                                <div className="w-1 h-3.5 bg-[var(--theme-primary-light)] mr-2"></div>
                                <h3 className="text-gray-500 dark:text-[#8E8E93] text-[13px] font-bold tracking-widest uppercase">Help & Support</h3>
                            </div>
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-2 flex flex-col shadow-sm dark:shadow-none">
                                <SettingsRow icon={<HelpCircle />} title="Help & Support" arrow onClick={() => setActiveView('helpsupport')} />
                                <SettingsRow icon={<Mail />} title="Send Feedback" arrow onClick={() => setActiveView('feedback')} />
                                <SettingsRow icon={<Info />} title="About" arrow isLast onClick={() => setActiveView('about')} />
                            </div>
                        </div>

                        {/* LEGAL */}
                        <div>
                            <div className="flex items-center mb-3">
                                <div className="w-1 h-3.5 bg-[var(--theme-primary-light)] mr-2"></div>
                                <h3 className="text-gray-500 dark:text-[#8E8E93] text-[13px] font-bold tracking-widest uppercase">Legal</h3>
                            </div>
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-2 flex flex-col shadow-sm dark:shadow-none">
                                <SettingsRow icon={<FileText />} title="Terms of Service" arrow onClick={() => setActiveView('terms')} />
                                <SettingsRow icon={<Hand />} title="Privacy Policy" arrow isLast onClick={() => setActiveView('privacy')} />
                            </div>
                        </div>

                        {/* ACCOUNT */}
                        <div className="pb-10">
                            <div className="flex items-center mb-3">
                                <div className="w-1 h-3.5 bg-[var(--theme-primary-light)] mr-2"></div>
                                <h3 className="text-gray-500 dark:text-[#8E8E93] text-[13px] font-bold tracking-widest uppercase">Account</h3>
                            </div>
                            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-2 flex flex-col shadow-sm dark:shadow-none">
                                <SettingsRow icon={<LogOut />} title="Logout" danger onClick={() => navigate('/')} />
                                <SettingsRow icon={<Trash2 />} title="Delete Account" danger isLast onClick={() => setShowDeletePopup(true)} />
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeView === 'clinic' && (
                    <ClinicSettings key="clinic" onBack={() => setActiveView('main')} />
                )}



                {activeView === 'storage' && (
                    <StorageView key="storage" onBack={() => setActiveView('main')} />
                )}

                {activeView === 'security' && (
                    <SecurityPrivacyView key="security" onBack={() => setActiveView('main')} />
                )}

                {activeView === 'helpsupport' && (
                    <HelpSupportView key="helpsupport" onBack={() => setActiveView('main')} onNavigate={(view) => setActiveView(view)} />
                )}

                {activeView === 'feedback' && (
                    <SendFeedbackView key="feedback" onBack={() => setActiveView('main')} />
                )}

                {activeView === 'about' && (
                    <AboutView key="about" onBack={() => setActiveView('main')} />
                )}

                {activeView === 'terms' && (
                    <TermsOfServiceView key="terms" onBack={() => setActiveView('main')} />
                )}

                {activeView === 'privacy' && (
                    <PrivacyPolicyView key="privacy" onBack={() => setActiveView('main')} />
                )}

                {activeView === 'appearance' && (
                    <AppearanceView key="appearance" onBack={() => setActiveView('main')} />
                )}
            </AnimatePresence>

            {/* Delete Account Modal */}
            <AnimatePresence>
                {showDeletePopup && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-[#1C1C1E] rounded-[24px] p-6 w-full max-w-[320px] shadow-xl flex flex-col items-center justify-center space-y-2"
                        >
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-[#3A1C1C] flex items-center justify-center mb-1">
                                <Trash2 className="w-6 h-6 text-red-500" />
                            </div>
                            <h3 className="text-[19px] font-bold text-black dark:text-white text-center">Delete Account</h3>
                            <p className="text-[15px] text-gray-500 dark:text-[#8E8E93] text-center mb-4 leading-relaxed">
                                Are you sure you want to delete your account? This action cannot be undone.
                            </p>
                            <div className="flex w-full space-x-3 mt-4">
                                <button
                                    onClick={() => setShowDeletePopup(false)}
                                    className="flex-1 py-3.5 rounded-[16px] bg-gray-100 dark:bg-[#2C2C2E] text-black dark:text-white font-semibold text-[16px] transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={async () => {
                                        try {
                                            await userService.deleteMe();
                                            setShowDeletePopup(false);
                                            navigate('/');
                                        } catch (error) {
                                            console.error("Failed to delete account", error);
                                            // Handle error if needed
                                        }
                                    }}
                                    className="flex-1 py-3.5 rounded-[16px] bg-red-500 text-white font-semibold text-[16px] shadow-sm hover:bg-red-600 transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};
export default SettingsTab;
