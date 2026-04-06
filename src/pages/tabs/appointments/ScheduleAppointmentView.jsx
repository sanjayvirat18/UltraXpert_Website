import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, Loader2 } from 'lucide-react';
import { appointmentService } from '../../../api/appointments';

const ScheduleAppointmentView = ({ onBack, onConfirm }) => {
    const [patientName, setPatientName] = useState('');
    const [date, setDate] = useState(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }));
    const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    const [type, setType] = useState('Ultrasound Scan');
    const [notes, setNotes] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const handleConfirm = async () => {
        if (!patientName.trim()) {
            alert("Please enter a patient name");
            return;
        }

        try {
            setIsSaving(true);
            const appointmentData = {
                patient_id: patientName, // Backend expects patient_id, using name as proxy here 
                time: time,
                type: type,
                room: "Room 101", // Default room for web-scheduled appointments
                status: "Upcoming",
                notes: notes
            };
            
            await appointmentService.createAppointment(appointmentData);
            onConfirm(); // This will trigger the fetch and view change in parent
        } catch (err) {
            console.error("Failed to save appointment:", err);
            alert("Failed to schedule appointment. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 absolute inset-0 bg-[#F2F2F7] dark:bg-black z-10"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-6 relative justify-center">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <h1 className="text-[19px] font-bold text-black dark:text-white pb-1 pt-1">
                    Schedule Appointment
                </h1>
            </div>

            <div className="flex-1 flex flex-col space-y-4">
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] p-6 shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">
                    {/* Patient */}
                    <div className="mb-5">
                        <label className="text-[13px] text-gray-500 dark:text-[#8E8E93] ml-1 mb-1.5 block">Select Patient</label>
                        <input
                            type="text"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="Enter patient name..."
                            className="w-full bg-[#F2F2F7] dark:bg-[#2C2C2E] rounded-[16px] px-5 py-4 text-[17px] text-black dark:text-white placeholder-gray-400 dark:placeholder-[#5A5A5C] focus:outline-none"
                        />
                    </div>

                    {/* Date & Time */}
                    <div className="flex space-x-4 mb-5">
                        <div className="flex-1">
                            <label className="text-[13px] text-gray-500 dark:text-[#8E8E93] ml-1 mb-1.5 block">Date</label>
                            <input
                                type="text"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full bg-[#F2F2F7] dark:bg-[#2C2C2E] rounded-[16px] px-5 py-4 text-[17px] text-black dark:text-white focus:outline-none"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="text-[13px] text-gray-500 dark:text-[#8E8E93] ml-1 mb-1.5 block">Time</label>
                            <input
                                type="text"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className="w-full bg-[#F2F2F7] dark:bg-[#2C2C2E] rounded-[16px] px-5 py-4 text-[17px] text-black dark:text-white focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Appointment Type */}
                    <div className="mb-5 relative">
                        <label className="text-[13px] text-gray-500 dark:text-[#8E8E93] ml-1 mb-1.5 block">Appointment Type</label>
                        <div className="relative">
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="w-full bg-[#F2F2F7] dark:bg-[#2C2C2E] rounded-[16px] px-5 py-4 text-[17px] text-[var(--theme-primary)] font-medium focus:outline-none appearance-none cursor-pointer"
                            >
                                <option value="Ultrasound Scan">Ultrasound Scan</option>
                                <option value="Checkup">Checkup</option>
                                <option value="Consultation">Consultation</option>
                            </select>
                            <ChevronDown className="absolute right-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--theme-primary)] pointer-events-none" />
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="mb-2">
                        <label className="text-[13px] text-gray-500 dark:text-[#8E8E93] ml-1 mb-1.5 block">Notes</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full h-[120px] bg-[#F2F2F7] dark:bg-[#2C2C2E] rounded-[16px] px-5 py-4 text-[17px] text-black dark:text-white focus:outline-none resize-none"
                        />
                    </div>
                </div>
            </div>

            {/* Confirm Button */}
            <div className="pt-4 pb-2 mt-auto">
                <button
                    onClick={handleConfirm}
                    disabled={isSaving}
                    className="w-full bg-[var(--theme-primary)] rounded-[16px] shadow-sm px-5 py-4 flex justify-center items-center cursor-pointer transition-all transform active:scale-[0.98] hover:opacity-90 mt-4 disabled:opacity-50"
                >
                    {isSaving ? (
                        <Loader2 className="w-5 h-5 text-white animate-spin mr-2" />
                    ) : (
                        <span className="text-[17px] font-bold text-white">Confirm Schedule</span>
                    )}
                </button>
            </div>
        </motion.div>
    );
};

export default ScheduleAppointmentView;
