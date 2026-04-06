import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity, Home, ClipboardList, Camera, BookOpen, Settings, User, LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import HomeTab from './tabs/HomeTab';
import PatientsTab from './tabs/PatientsTab';
import ScanTab from './tabs/ScanTab';
import ResourcesTab from './tabs/ResourcesTab';
import SettingsTab from './tabs/SettingsTab';
import AppointmentsTab from './tabs/AppointmentsTab';
import AnalyticsTab from './tabs/AnalyticsTab';
import PatientReportDetailView from './tabs/PatientReportDetailView';
import ProfileTab from './tabs/ProfileTab';

import { authService } from '../api/auth';
import { userService } from '../api/users';
import { reportService } from '../api/reports';
import { patientService } from '../api/patients';
import { notificationService } from '../api/notifications';
import { BASE_URL } from '../api/config';

const DashboardScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Home');
    const [reports, setReports] = useState([]);
    const [patients, setPatients] = useState([]);
    const [analytics, setAnalytics] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [selectedReport, setSelectedReport] = useState(null);
    const [showReportDetail, setShowReportDetail] = useState(false);
    const [user, setUser] = useState(authService.getCurrentUser());

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Fetch latest user profile to keep synchronized
                const liveUser = await userService.getMe();
                setUser(liveUser);
                localStorage.setItem('user', JSON.stringify(liveUser));

                // 2. Fetch reports
                const reportsData = await reportService.getReports();
                if (reportsData && Array.isArray(reportsData)) {
                    const SERVER_BASE = BASE_URL;
                    const mappedReports = reportsData.map(report => {
                        const dateObj = new Date(report.created_at || new Date());
                        let resolvedImage = null;
                        if (report.image_url) {
                            if (report.image_url.startsWith('/static/')) {
                                resolvedImage = `${SERVER_BASE}${report.image_url}`;
                            } else {
                                // If it's a relative path (like /samples/), use it as is for local website assets
                                resolvedImage = report.image_url;
                            }
                        }
                        
                        return {
                            ...report,
                            image: resolvedImage,
                            patientName: report.patient_name || `Patient ${report.patient_id?.substring(0, 4)}`,
                            age: report.age,
                            gender: report.gender,
                            doctor_name: report.doctor_name,
                            scanType: report.scan_type || "Ultrasound Scan",
                            date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                            time: dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                            initials: (report.patient_name || 'P').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                        };
                    });
                    setReports(mappedReports);
                }

                // 3. Fetch analytics (enhancements)
                const analyticsData = await reportService.getAnalytics();
                if (analyticsData && Array.isArray(analyticsData)) {
                    setAnalytics(analyticsData);
                }

                // 4. Fetch patients
                const patientsData = await patientService.getPatients();
                if (patientsData && Array.isArray(patientsData)) {
                    setPatients(patientsData);
                }

                // 5. Fetch notifications
                const notifsData = await notificationService.getNotifications();
                if (notifsData && Array.isArray(notifsData)) {
                    setNotifications(notifsData);
                }
            } catch (err) {
                console.error("Failed to fetch dashboard data:", err);
            }
        };

        fetchData();
        
        // Polling every 5 seconds for real-time synchronization between app and website
        const intervalId = setInterval(fetchData, 5000);
        return () => clearInterval(intervalId);
    }, []);

    const handleLogout = () => {
        authService.logout();
        navigate('/');
    };

    const handleReportClick = (report) => {
        setSelectedReport(report);
        setShowReportDetail(true);
    };

    const closeDetailView = () => {
        setShowReportDetail(false);
        setSelectedReport(null);
    };

    // TAB CONTROLLER
    const renderContent = () => {
        if (showReportDetail && selectedReport) {
            return <PatientReportDetailView report={selectedReport} onBack={closeDetailView} />;
        }

        switch (activeTab) {
            case 'Home': return <HomeTab setActiveTab={setActiveTab} reports={reports} onReportClick={handleReportClick} user={user} notifications={notifications} setNotifications={setNotifications} fetchData={async () => {}} />;
            case 'Patients': return <PatientsTab patients={patients} reports={reports} onReportClick={handleReportClick} />;
            case 'Scan': return <ScanTab setActiveTab={setActiveTab} setReports={setReports} />;
            case 'Resources': return <ResourcesTab />;
            case 'Settings': return <SettingsTab />;
            case 'Appointments': return <AppointmentsTab setActiveTab={setActiveTab} />;
            case 'Analytics': return <AnalyticsTab setActiveTab={setActiveTab} scanData={analytics[0]} />;
            case 'Profile': return <ProfileTab user={user} onBack={() => setActiveTab('Home')} onUpdate={(updated) => setUser(updated)} />;
            default: return <HomeTab setActiveTab={setActiveTab} reports={reports} onReportClick={handleReportClick} user={user} />;
        }
    }

    return (
        <div className="min-h-screen bg-[#F2F2F7] dark:bg-black text-black dark:text-white font-sans flex flex-col md:flex-row overflow-hidden">

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 border-r border-gray-200 dark:border-[#1C1C1E] bg-white dark:bg-[#09090A] p-6 space-y-8 flex-shrink-0">
                <div className="flex items-center space-x-3 mb-4 cursor-pointer" onClick={() => setActiveTab('Home')}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[20px] font-bold tracking-tight text-black dark:text-white">UltraXpert</span>
                </div>

                <nav className="flex flex-col space-y-1.5 flex-1">
                    <SidebarItem icon={<Home size={22} />} label="Home" active={activeTab === 'Home'} onClick={() => setActiveTab('Home')} />
                    <SidebarItem icon={<ClipboardList size={22} />} label="Patients" active={activeTab === 'Patients'} onClick={() => setActiveTab('Patients')} />
                    <SidebarItem icon={<Camera size={22} />} label="Scan" active={activeTab === 'Scan'} onClick={() => setActiveTab('Scan')} />
                    <SidebarItem icon={<Settings size={22} />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
                </nav>

                <div
                    className="pt-6 border-t border-gray-200 dark:border-[#1C1C1E] flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-[#1C1C1E] p-2 rounded-xl transition-colors group"
                >
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center overflow-hidden">
                        {user?.profile_image_url ? (
                            <img src={`${BASE_URL}${user.profile_image_url}`} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User className="text-white w-5 h-5" />
                        )}
                    </div>
                    <div className="flex-1">
                        <p className="font-semibold text-sm text-black dark:text-white truncate">{user?.full_name || 'Dr. Sanjay'}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors flex items-center cursor-pointer" onClick={(e) => { e.stopPropagation(); handleLogout(); }}>
                            <LogOut className="w-3 h-3 mr-1" /> Log out
                        </p>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col relative h-screen bg-[#F2F2F7] dark:bg-black overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full flex flex-col"
                    >
                        {renderContent()}
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Mobile Bottom Tab Bar */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-lg border-t border-gray-200 dark:border-[#2C2C2E] px-2 pt-3 pb-6 flex justify-between items-center z-50 shadow-2xl">
                <MobileTab icon={<Home />} label="Home" active={activeTab === 'Home'} onClick={() => setActiveTab('Home')} />
                <MobileTab icon={<ClipboardList />} label="Patients" active={activeTab === 'Patients'} onClick={() => setActiveTab('Patients')} />
                <MobileTab icon={<Camera />} label="Scan" active={activeTab === 'Scan'} onClick={() => setActiveTab('Scan')} />
                <MobileTab icon={<Settings />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
            </div>

        </div>
    );
};

// ----------------------------------------------------
// UI Sub-components
// ----------------------------------------------------

const SidebarItem = ({ icon, label, active, onClick }) => (
    <div
        onClick={onClick}
        className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${active ? 'bg-[var(--theme-primary-light)]/10 text-[var(--theme-primary-light)] font-bold' : 'text-[#8E8E93] hover:bg-gray-100 dark:hover:bg-[#1C1C1E] hover:text-black dark:hover:text-white font-medium'}`}
    >
        {React.cloneElement(icon, { strokeWidth: active ? 2.5 : 2 })}
        <span className="text-[15px]">{label}</span>
    </div>
);

const MobileTab = ({ icon, label, active, onClick }) => (
    <div
        onClick={onClick}
        className={`flex flex-col items-center justify-center w-1/5 space-y-1 cursor-pointer transition-colors ${active ? 'text-[var(--theme-primary-light)]' : 'text-gray-500 dark:text-[#8E8E93] hover:text-black dark:hover:text-white/80'}`}
    >
        {React.cloneElement(icon, { size: 24, strokeWidth: active ? 2.5 : 2.0 })}
        <span className={`text-[10px] tracking-wide mt-1 ${active ? 'font-bold' : 'font-medium'}`}>{label}</span>
    </div>
);

export default DashboardScreen;
