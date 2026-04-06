import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, Phone, Hospital, BadgeCheck, Stethoscope, Bell, Activity, Camera, ChevronRight } from 'lucide-react';
import { userService } from '../../api/users';
import { BASE_URL } from '../../api/config';

const ProfileTab = ({ user, onBack, onUpdate }) => {
    const [formData, setFormData] = useState({
        full_name: user?.full_name || '',
        email: user?.email || '',
        phone_number: user?.phone_number || '',
        hospital_name: user?.hospital_name || '',
        medical_license_id: user?.medical_license_id || '',
        specialization: user?.specialization || '',
        enable_notifications: user?.enable_notifications ?? true,
        scan_updates: user?.scan_updates ?? true
    });

    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            setIsLoading(true);
            const updatedUser = await userService.uploadImage(formData);
            if (onUpdate) onUpdate(updatedUser);
            setMessage({ type: 'success', text: 'Profile image updated!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to upload image.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdate = async () => {
        setIsLoading(true);
        setMessage(null);
        try {
            const updatedUser = await userService.updateMe(formData);
            if (onUpdate) onUpdate(updatedUser);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            
            // Navigate back to home after a short delay so user sees the success message
            setTimeout(() => {
                onBack();
            }, 1000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-4 px-6 max-w-2xl mx-auto w-full h-full pb-24 md:pb-10 overflow-y-auto no-scrollbar"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <button 
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center shadow-md dark:shadow-none transition-transform active:scale-95"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <h2 className="text-[17px] font-bold text-black dark:text-white">Profile</h2>
                <div className="w-10"></div>
            </div>

            {/* Profile Avatar Header */}
            <div className="flex flex-col items-center mb-10">
                <div className="relative mb-4">
                    <div className="w-28 h-28 rounded-full border-4 border-white dark:border-[#1C1C1E] shadow-xl overflow-hidden bg-blue-500 flex items-center justify-center">
                        {user?.profile_image_url ? (
                            <img 
                                src={`${BASE_URL}${user.profile_image_url}`} 
                                alt="Profile" 
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <User className="w-12 h-12 text-white opacity-80" />
                        )}
                    </div>
                    <button 
                        onClick={() => document.getElementById('profile-upload').click()}
                        className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[var(--theme-primary-light)] border-2 border-white dark:border-[#1C1C1E] flex items-center justify-center shadow-md text-white"
                    >
                        <Camera className="w-4 h-4" />
                    </button>
                    <input 
                        id="profile-upload" 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageUpload} 
                    />
                </div>
                <h3 className="text-[22px] font-bold text-black dark:text-white mb-1">{formData.full_name || "Doctor Name"}</h3>
                <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[13px] font-bold">{formData.specialization || "Radiologist"}</span>
            </div>

            {/* Personal Information */}
            <div className="mb-8">
                <h4 className="text-[13px] font-bold text-[#8E8E93] uppercase tracking-widest pl-4 mb-3">Personal Information</h4>
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[28px] overflow-hidden shadow-sm p-4 space-y-4">
                    <ProfileInput 
                        icon={<User className="text-blue-500" />} 
                        label="Full Name" 
                        value={formData.full_name}
                        onChange={(val) => setFormData({...formData, full_name: val})}
                    />
                    <ProfileInput 
                        icon={<Mail className="text-blue-500" />} 
                        label="Email Address" 
                        value={formData.email}
                        onChange={(val) => setFormData({...formData, email: val})}
                    />
                    <ProfileInput 
                        icon={<Phone className="text-blue-500" />} 
                        label="Phone Number" 
                        value={formData.phone_number}
                        onChange={(val) => setFormData({...formData, phone_number: val})}
                    />
                </div>
            </div>

            {/* Professional Information */}
            <div className="mb-8">
                <h4 className="text-[13px] font-bold text-[#8E8E93] uppercase tracking-widest pl-4 mb-3">Professional Information</h4>
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[28px] overflow-hidden shadow-sm p-4 space-y-4">
                    <ProfileInput 
                        icon={<Hospital className="text-blue-500" />} 
                        label="Hospital Name" 
                        value={formData.hospital_name}
                        onChange={(val) => setFormData({...formData, hospital_name: val})}
                    />
                    <ProfileInput 
                        icon={<BadgeCheck className="text-blue-500" />} 
                        label="Medical License ID" 
                        value={formData.medical_license_id}
                        onChange={(val) => setFormData({...formData, medical_license_id: val})}
                    />
                    <ProfileInput 
                        icon={<Stethoscope className="text-blue-500" />} 
                        label="Specialization" 
                        value={formData.specialization}
                        onChange={(val) => setFormData({...formData, specialization: val})}
                        arrow
                    />
                </div>
            </div>

            {/* Preferences */}
            <div className="mb-10">
                <h4 className="text-[13px] font-bold text-[#8E8E93] uppercase tracking-widest pl-4 mb-3">Preferences</h4>
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[28px] overflow-hidden shadow-sm p-2 flex flex-col">
                    <PreferenceToggle 
                        icon={<Bell className="text-orange-500" />} 
                        label="Enable Notifications" 
                        isActive={formData.enable_notifications}
                        onToggle={() => setFormData({...formData, enable_notifications: !formData.enable_notifications})}
                    />
                    <PreferenceToggle 
                        icon={<Activity className="text-green-500" />} 
                        label="Scan Updates" 
                        isActive={formData.scan_updates}
                        onToggle={() => setFormData({...formData, scan_updates: !formData.scan_updates})}
                        isLast
                    />
                </div>
            </div>

            {/* Save Button */}
            <div className="pb-10">
                {message && (
                    <p className={`text-center text-[14px] font-bold mb-4 ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                        {message.text}
                    </p>
                )}
                <button 
                    onClick={handleUpdate}
                    disabled={isLoading}
                    className="w-full py-5 rounded-[22px] bg-[var(--theme-primary-light)] text-white font-black text-[17px] shadow-lg shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-50"
                >
                    {isLoading ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </motion.div>
    );
};

const ProfileInput = ({ icon, label, value, onChange, arrow }) => (
    <div className="flex flex-col space-y-1 px-2 border-b border-gray-100 dark:border-[#2C2C2E]/60 last:border-0 pb-3 last:pb-0">
        <label className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-tight ml-10">{label}</label>
        <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                {React.cloneElement(icon, { size: 16 })}
            </div>
            <input 
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="flex-1 bg-transparent text-[16px] font-semibold text-black dark:text-white outline-none"
            />
            {arrow && <ChevronRight className="w-5 h-5 text-gray-400 dark:text-[#4A4A4C]" />}
        </div>
    </div>
);

const PreferenceToggle = ({ icon, label, isActive, onToggle, isLast }) => (
    <div className={`flex items-center justify-between p-3.5 ${!isLast ? 'border-b border-gray-100 dark:border-[#2C2C2E]/60' : ''}`}>
        <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-[#2C2C2E] flex items-center justify-center">
                {React.cloneElement(icon, { size: 20 })}
            </div>
            <span className="text-[16px] font-bold text-black dark:text-white">{label}</span>
        </div>
        <div 
            onClick={onToggle}
            className={`w-[50px] h-[30px] rounded-full flex items-center p-1 cursor-pointer transition-colors duration-300 ${isActive ? 'bg-[var(--theme-primary-light)] justify-end' : 'bg-gray-200 dark:bg-[#2C2C2E] justify-start'}`}
        >
            <motion.div layout className="w-[22px] h-[22px] bg-white rounded-full shadow-sm" />
        </div>
    </div>
);

export default ProfileTab;
