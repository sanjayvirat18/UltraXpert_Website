import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CalendarDays, PlusCircle, Clock, MapPin, User as UserIcon } from 'lucide-react';
import ScheduleAppointmentView from './appointments/ScheduleAppointmentView';
import { appointmentService } from '../../api/appointments';

const AppointmentsTab = ({ setActiveTab }) => {
    const [activeView, setActiveView] = useState('main');
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const today = new Date();

    const fetchAppointments = async () => {
        try {
            setIsLoading(true);
            const data = await appointmentService.getAppointments();
            setAppointments(data);
        } catch (err) {
            console.error("Failed to fetch appointments:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    return (
        <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
                {activeView === 'main' && (
                    <motion.div
                        key="main"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col pt-8 px-4 md:px-10 max-w-2xl mx-auto w-full h-full overflow-y-auto no-scrollbar pb-24 md:pb-10 absolute inset-0 bg-[#F2F2F7] dark:bg-black"
                    >
                        <div className="w-full flex items-center mb-8 relative justify-center">
                            <button onClick={() => setActiveTab('Home')} className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent">
                                <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                            </button>
                            <h1 className="text-[19px] font-semibold text-black dark:text-white pb-1 pt-1 flex items-center">
                                Appointments <CalendarDays className="w-4 h-4 ml-2 text-gray-500 dark:text-[#8E8E93]" />
                            </h1>
                            <button className="absolute right-0" onClick={() => setActiveView('schedule')}>
                                <PlusCircle className="w-6 h-6 text-[var(--theme-primary)]" />
                            </button>
                        </div>

                        <div className="flex items-center justify-between mb-5 px-1">
                            <h2 className="text-[19px] font-bold text-black dark:text-white tracking-tight">Today, {today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</h2>
                            <span className="text-gray-500 dark:text-[#8E8E93] text-[14px]">{appointments.length} Appointments</span>
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center items-center py-10">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--theme-primary)]"></div>
                            </div>
                        ) : appointments.length > 0 ? (
                            <div className="flex flex-col gap-4">
                                {appointments.map((appt) => (
                                    <div key={appt.id} className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-[#2C2C2E] flex items-center group hover:bg-gray-50 dark:hover:bg-[#252527] transition-all">
                                        <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-[#1A2533] flex items-center justify-center mr-4 transition-transform group-hover:scale-105">
                                            <UserIcon className="w-6 h-6 text-[var(--theme-primary)]" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-[17px] text-black dark:text-white">
                                                {appt.patient_name || (appt.patient_id ? `Patient ${appt.patient_id.substring(0, 5)}` : 'Unknown Patient')}
                                            </h3>
                                            <div className="flex items-center mt-1 space-x-3">
                                                <div className="flex items-center text-[12px] text-gray-500 dark:text-[#8E8E93] font-medium">
                                                    <Clock size={12} className="mr-1" /> {appt.time}
                                                </div>
                                                <div className="flex items-center text-[12px] text-gray-500 dark:text-[#8E8E93] font-medium">
                                                    <MapPin size={12} className="mr-1" /> {appt.room}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="px-3 py-1 bg-green-50 dark:bg-[#0A2F1A] text-green-600 dark:text-[#32D74B] text-[11px] font-bold rounded-full uppercase tracking-wider border border-green-500/10">
                                            {appt.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center mt-20">
                                <div className="w-16 h-16 bg-gray-100 dark:bg-[#1C1C1E] rounded-full flex items-center justify-center mb-4">
                                    <CalendarDays className="w-8 h-8 text-gray-400" />
                                </div>
                                <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] font-medium">No appointments for today.</p>
                                <p className="text-gray-400 dark:text-gray-600 text-[13px] mt-1">Tap the plus icon to schedule one.</p>
                            </div>
                        )}
                    </motion.div>
                )}

                {activeView === 'schedule' && (
                    <ScheduleAppointmentView
                        key="schedule"
                        onBack={() => setActiveView('main')}
                        onConfirm={() => {
                            setActiveView('main');
                            fetchAppointments();
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default AppointmentsTab;
