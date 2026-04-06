import React from 'react';
import { motion } from 'framer-motion';
import { User, Activity, CalendarDays, BarChart2, Sparkles, Clock, Bell, Trash2, X } from 'lucide-react';
import { notificationService } from '../../api/notifications';
import { BASE_URL } from '../../api/config';

const HomeTab = ({ setActiveTab, reports, onReportClick, user, notifications, setNotifications }) => {
    const [showNotifications, setShowNotifications] = React.useState(false);
    const unreadCount = notifications ? notifications.filter(n => !n.is_read).length : 0;
    // Current Date logic
    const today = new Date();
    const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateString = today.toLocaleDateString('en-US', dateOptions).toUpperCase();

    const hour = today.getHours();
    let greeting = "Good Morning";
    if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
    else if (hour >= 17) greeting = "Good Evening";

    const handleClearAll = async () => {
        try {
            await notificationService.clearAll();
            setNotifications([]);
        } catch (err) {
            console.error("Failed to clear notifications:", err);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            await notificationService.markAllRead();
            setNotifications(notifications.map(n => ({ ...n, is_read: true })));
        } catch (err) {
            console.error("Failed to mark all read:", err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="p-6 md:p-10 max-w-5xl mx-auto w-full space-y-8 mt-4 md:mt-0 pb-24 md:pb-10 h-full overflow-y-auto no-scrollbar"
        >
            <header className="flex justify-between items-center">
                <div>
                    <p className="text-[11px] md:text-xs font-semibold text-[#8E8E93] tracking-wider mb-1">
                        {dateString}
                    </p>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                        {greeting}, {user?.full_name?.split(' ')[0] || 'Dr. Sanjay'}
                    </h1>
                </div>
                <div className="flex items-center space-x-3">
                    <button 
                        onClick={() => setShowNotifications(true)}
                        className="w-10 h-10 rounded-full border border-gray-200 dark:border-[#2C2C2E] flex items-center justify-center bg-white dark:bg-[#1C1C1E] relative hover:bg-gray-50 dark:hover:bg-[#252527] transition-all"
                    >
                        <Bell className="w-5 h-5 text-gray-500 dark:text-[#8E8E93]" />
                        {unreadCount > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold border-2 border-white dark:border-black">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </button>
                    <div 
                        onClick={() => setActiveTab('Profile')}
                        className="w-10 h-10 rounded-full border border-gray-200 dark:border-[#2C2C2E] overflow-hidden bg-white dark:bg-[#1C1C1E] cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        {user?.profile_image_url ? (
                            <img src={`${BASE_URL}${user.profile_image_url}`} alt="" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-blue-500/10">
                                <User className="w-5 h-5 text-[var(--theme-primary-light)]" fill="currentColor" />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Notifications Overlay */}
            {showNotifications && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex justify-end">
                    <motion.div 
                        initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }}
                        className="w-full max-w-sm h-full bg-white dark:bg-[#1C1C1E] shadow-2xl flex flex-col pt-12"
                    >
                        <div className="flex items-center justify-between px-6 mb-8">
                            <h2 className="text-xl font-bold text-black dark:text-white">Notifications</h2>
                            <button onClick={() => setShowNotifications(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#2C2C2E]">
                                <X size={20} className="text-gray-500" />
                            </button>
                        </div>

                        <div className="flex px-6 mb-4 space-x-3">
                            <button onClick={handleMarkAllRead} className="text-xs font-bold text-[var(--theme-primary-light)] hover:underline">Mark all as read</button>
                            <span className="text-gray-300">|</span>
                            <button onClick={handleClearAll} className="text-xs font-bold text-red-500 hover:underline">Clear all</button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 pb-10 space-y-3">
                            {notifications && notifications.length > 0 ? (
                                notifications.map((notif) => (
                                    <div key={notif.id} className={`p-4 rounded-2xl flex items-start space-x-3 border ${notif.is_read ? 'bg-white dark:bg-[#1C1C1E] border-gray-100 dark:border-transparent' : 'bg-blue-50/50 dark:bg-blue-500/5 border-blue-500/10'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${notif.is_read ? 'bg-gray-100 dark:bg-[#2C2C2E]' : 'bg-[var(--theme-primary-light)]/10'}`}>
                                            <Bell size={14} className={notif.is_read ? 'text-gray-400' : 'text-[var(--theme-primary-light)]'} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm ${notif.is_read ? 'text-gray-700 dark:text-gray-300' : 'text-black dark:text-white font-semibold'}`}>{notif.message}</p>
                                            <p className="text-[11px] text-gray-400 mt-1">{new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </div>
                                        {!notif.is_read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />}
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                                    <Bell size={32} className="mb-2 opacity-20" />
                                    <p className="text-sm">No notifications</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}

            <motion.div
                onClick={() => setActiveTab('Scan')}
                className="w-full bg-gradient-to-r from-[var(--theme-primary-light)] to-[#0070F0] rounded-3xl p-6 md:p-8 flex items-center justify-between shadow-[0_10px_40px_rgba(0,162,255,0.2)] cursor-pointer hover:shadow-[0_10px_50px_rgba(0,162,255,0.4)] transition-shadow"
            >
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <div className="w-2.5 h-2.5 bg-[#34C759] rounded-full shadow-[0_0_10px_rgba(52,199,89,0.8)]" />
                        <span className="text-[11px] md:text-xs font-semibold tracking-widest text-white/90">SYSTEM ONLINE</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        UltraXpert AI Ready
                    </h2>
                    <p className="text-white/80 text-sm md:text-base leading-snug max-w-[260px] md:max-w-md font-medium">
                        Scanner connected. AI Enhancement engine is active and ready for processing...
                    </p>
                </div>

                <div className="hidden sm:flex relative pl-4">
                    <Activity className="w-20 h-20 text-white/90" strokeWidth={1} />
                    <Sparkles className="absolute top-0 right-0 w-8 h-8 text-yellow-400" fill="currentColor" />
                </div>
                <div className="sm:hidden relative">
                    <Activity className="w-16 h-16 text-white/90" strokeWidth={1.5} />
                    <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-yellow-400" fill="currentColor" />
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-5 md:p-6 flex flex-col justify-between aspect-[1.1] md:aspect-auto md:h-44 relative overflow-hidden group cursor-pointer shadow-sm dark:shadow-lg border border-gray-100 dark:border-transparent" onClick={() => setActiveTab('Appointments')}>
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[var(--theme-primary-light)] to-transparent opacity-60"></div>
                    <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-[#1C2C3C] flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                        <CalendarDays className="w-6 h-6 text-[var(--theme-primary-light)]" fill="currentColor" />
                    </div>
                    <div>
                        <h3 className="text-[17px] md:text-xl font-bold mb-1 text-black dark:text-white">Appointments</h3>
                        <p className="text-sm font-medium text-[var(--theme-primary-light)]">Manage Schedule</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-5 md:p-6 flex flex-col justify-between aspect-[1.1] md:aspect-auto md:h-44 relative overflow-hidden group cursor-pointer shadow-sm dark:shadow-lg border border-gray-100 dark:border-transparent" onClick={() => setActiveTab('Analytics')}>
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FF9500] to-transparent opacity-60"></div>
                    <div className="w-14 h-14 rounded-full bg-orange-50 dark:bg-[#3C2A1C] flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                        <BarChart2 className="w-6 h-6 text-[#FF9500]" fill="currentColor" />
                    </div>
                    <div>
                        <h3 className="text-[17px] md:text-xl font-bold mb-1 text-black dark:text-white">Analytics</h3>
                        <p className="text-sm font-medium text-[#FF9500]">AI Insights</p>
                    </div>
                </div>
            </div>

            <div className="space-y-4 pt-2">
                <div className="flex justify-between items-end">
                    <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white">Recent Activity</h3>
                    <button 
                        onClick={() => setActiveTab('Patients')} 
                        className="text-[15px] font-semibold text-[var(--theme-primary-light)] hover:text-blue-400"
                    >
                        View All
                    </button>
                </div>
                {reports && reports.length > 0 ? (
                    <div className="space-y-3">
                        {reports.map((report, idx) => (
                            <div key={idx} onClick={() => onReportClick(report)} className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] rounded-3xl p-5 flex items-center cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-[#252527] shadow-sm">
                                <div className="w-14 h-14 rounded-2xl overflow-hidden mr-4 bg-blue-50 dark:bg-[#0A1A2F] flex items-center justify-center border border-blue-500/10">
                                    {report.image ? (
                                        <img src={report.image} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <Activity className="w-6 h-6 text-[var(--theme-primary-light)]" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[17px] text-black dark:text-white flex items-center">
                                        {report.patientName}
                                    </h4>
                                    <div className="flex items-center mt-1">
                                        <div className="bg-blue-50 dark:bg-[#0A1A2F] text-[var(--theme-primary-light)] px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider">
                                            Ultrasound Scan
                                        </div>
                                    </div>
                                    <p className="text-gray-500 dark:text-[#8E8E93] text-[13px] mt-1.5 font-medium">Report Generated</p>
                                </div>
                                <div className="bg-gray-100 dark:bg-[#2C2C2E] px-3 py-1.5 rounded-xl flex flex-col items-center justify-center">
                                    <Clock className="w-4 h-4 text-[var(--theme-primary-light)] mb-0.5" />
                                    <span className="text-gray-500 dark:text-[#8E8E93] text-[11px] font-medium whitespace-nowrap">{report.date}, {report.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-10 flex flex-col items-center justify-center shadow-sm dark:shadow-lg border border-gray-100 dark:border-[#2C2C2E]">
                        <p className="text-gray-500 dark:text-[#8E8E93] font-medium text-[15px]">No recent activity.</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default HomeTab;
