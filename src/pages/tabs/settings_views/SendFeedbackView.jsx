import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const SendFeedbackView = ({ onBack }) => {
    const [rating, setRating] = useState(5);
    const [message, setMessage] = useState('');
    const [email, setEmail] = useState('');

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            <div className="w-full flex items-center mb-6 relative justify-center">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <h1 className="text-[19px] font-semibold text-black dark:text-white pb-1 pt-1">
                    Send Feedback
                </h1>
            </div>

            <div className="flex flex-col space-y-6">
                {/* Experience */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Experience</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden p-[6px]">
                        <div className="flex bg-[#F2F2F7] dark:bg-[#2C2C2E] rounded-[20px] p-1 shadow-inner">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className={`flex-1 py-1.5 text-[15px] font-medium rounded-[16px] transition-all duration-300 transform active:scale-95 ${rating === star ? 'bg-[var(--theme-primary)] text-white shadow-md' : 'text-gray-500 dark:text-[#8E8E93] hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'}`}
                                >
                                    {star} Star{star > 1 ? 's' : ''}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Message */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Message</span>
                    </div>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us what you think... Help us improve."
                        className="w-full h-[200px] bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] px-5 py-4 text-[17px] text-black dark:text-white placeholder-gray-400 dark:placeholder-[#5A5A5C] focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/50 focus:border-transparent transition-all resize-none"
                    />
                </div>

                {/* Contact */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Contact (Optional)</span>
                    </div>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        className="w-full bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] px-5 py-4 text-[17px] text-black dark:text-white placeholder-gray-400 dark:placeholder-[#5A5A5C] focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/50 focus:border-transparent transition-all"
                    />
                </div>

                <div className="pt-4">
                    <button
                        className={`w-full rounded-[24px] shadow-sm border border-transparent px-5 py-4 flex justify-center items-center font-medium transition-all transform active:scale-[0.98] ${message ? 'bg-[var(--theme-primary)] text-white hover:opacity-90' : 'bg-gray-200 dark:bg-[#2C2C2E] text-gray-400 dark:text-[#5A5A5C] cursor-not-allowed'}`}
                        disabled={!message}
                    >
                        <span className="text-[17px]">Submit Feedback</span>
                    </button>
                    <p className="text-center text-gray-500 dark:text-[#8E8E93] text-[13px] mt-4 px-4 leading-relaxed">
                        Your input helps us make UltraXpert better for everyone. All submissions are read by our core development team.
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default SendFeedbackView;
