import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight, BookOpen, HelpCircle, Wrench, Mail, Phone, MessageSquare, Star, Info, Hash } from 'lucide-react';

const InnerHelpView = ({ title, text, onBack }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 absolute inset-0 bg-[#F2F2F7] dark:bg-black z-10"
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

const HelpSupportRow = ({ icon, title, isLast, value, isLink, onClick }) => (
    <div
        onClick={onClick}
        className={`flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${!isLast ? 'border-b border-gray-100 dark:border-[#2C2C2E]/60' : ''}`}
    >
        <div className="flex items-center space-x-4">
            {React.cloneElement(icon, { className: 'w-[22px] h-[22px] text-[var(--theme-primary)]' })}
            <span className={`text-[17px] ${isLink ? 'text-[var(--theme-primary)]' : 'text-black dark:text-white'}`}>{title}</span>
        </div>
        {!isLink && (
            <div className="flex items-center space-x-2">
                {value ? (
                    <span className="text-[17px] text-gray-500">{value}</span>
                ) : (
                    <ChevronRight className="text-gray-300 dark:text-[#4A4A4C] w-5 h-5" />
                )}
            </div>
        )}
    </div>
);

const HelpSupportView = ({ onBack, onNavigate }) => {
    const [activeSubView, setActiveSubView] = useState('main');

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
                        {/* Header */}
                        <div className="w-full flex items-center mb-6 relative justify-center">
                            <button
                                onClick={onBack}
                                className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                            >
                                <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                            </button>
                            <h1 className="text-[19px] font-semibold text-black dark:text-white pb-1 pt-1">
                                Help & Support
                            </h1>
                        </div>

                        <div className="flex flex-col space-y-6">
                            {/* Quick Help */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Quick Help</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden">
                                    <HelpSupportRow icon={<BookOpen />} title="How to Use the App" onClick={() => setActiveSubView('how-to')} />
                                    <HelpSupportRow icon={<HelpCircle />} title="FAQs" onClick={() => setActiveSubView('faqs')} />
                                    <HelpSupportRow icon={<Wrench />} title="Troubleshooting" isLast onClick={() => setActiveSubView('troubleshooting')} />
                                </div>
                            </div>

                            {/* Contact */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Contact</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden">
                                    <HelpSupportRow icon={<Mail />} title="Email Support" isLink onClick={() => window.location.href = "mailto:support@ultraxpert.com"} />
                                    <HelpSupportRow icon={<Phone />} title="Call Support" isLink isLast onClick={() => window.location.href = "tel:+18001234567"} />
                                </div>
                            </div>

                            {/* Feedback */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Feedback</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden">
                                    <HelpSupportRow icon={<MessageSquare />} title="Report a Bug" onClick={() => onNavigate('feedback')} />
                                    <HelpSupportRow icon={<Star />} title="Rate This App" isLast onClick={() => { }} />
                                </div>
                            </div>

                            {/* App Info */}
                            <div>
                                <div className="pl-4 mb-2">
                                    <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">App Info</span>
                                </div>
                                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden">
                                    <HelpSupportRow icon={<Info />} title="About UltraVision AI" onClick={() => onNavigate('about')} />
                                    <HelpSupportRow icon={<Hash />} title="Version" value="1.0" isLast />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeSubView === 'how-to' && (
                    <InnerHelpView
                        key="how-to"
                        title="How to Use the App"
                        text={`Getting Started with UltraXpert:\n\n1. Use the 'Scan' tab to process a new ultrasound image.\n2. Navigate to 'Patients' to see previous patients and their processed reports.\n3. Explore 'Tools' for various calculators and calculators specific to the patient profile.\n\nKeep your application updated for the best results.`}
                        onBack={() => setActiveSubView('main')}
                    />
                )}

                {activeSubView === 'faqs' && (
                    <InnerHelpView
                        key="faqs"
                        title="FAQs"
                        text={`Frequently Asked Questions:\n\nQ: Is patient data secure?\nA: Yes, data protection is a core feature. We use encryption both in transit and at rest.\n\nQ: Can I use the app offline?\nA: Some tools work offline, but AI enhancements require an active internet connection.\n\nQ: Who can I contact for urgent issues?\nA: Please use the 'Call Support' option on the main Help & Support screen.`}
                        onBack={() => setActiveSubView('main')}
                    />
                )}

                {activeSubView === 'troubleshooting' && (
                    <InnerHelpView
                        key="troubleshooting"
                        title="Troubleshooting"
                        text={`Common Issues & Solutions:\n\n• App is running slow: Check your connection or try clearing the app cache from the Data Management settings.\n• Processing fails: Ensure the uploaded image is clear and conforms to DICOM or standard image formats.\n\nIf the issue persists, use the 'Report a Bug' button to reach out to our team.`}
                        onBack={() => setActiveSubView('main')}
                    />
                )}
            </AnimatePresence>
        </div >
    );
};

export default HelpSupportView;
