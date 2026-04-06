import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const ProtocolSection = ({ title, items }) => {
    const [checkedItems, setCheckedItems] = useState({});

    const toggleItem = (index) => {
        setCheckedItems(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <div className="w-full mb-8">
            <div className="pl-4 mb-2">
                <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">{title}</span>
            </div>
            <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-2 flex flex-col">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    const isChecked = checkedItems[index];

                    return (
                        <div
                            key={index}
                            onClick={() => toggleItem(index)}
                            className={`flex items-center space-x-4 p-4 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${!isLast ? 'border-b border-gray-100 dark:border-[#2C2C2E]/60' : ''}`}
                        >
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${isChecked ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]' : 'border-[var(--theme-primary)]'}`}>
                                {isChecked && (
                                    <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                                )}
                            </div>
                            <span className="text-[17px] text-black dark:text-white">{item}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const ScanProtocols = ({ onBack }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-6 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Scan Protocols</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-4 pb-12">
                <ProtocolSection
                    title="Abdominal Complete"
                    items={[
                        "Liver (Long/Trans)",
                        "Gallbladder",
                        "CBD",
                        "Pancreas",
                        "Spleen",
                        "Kidneys",
                        "Aorta"
                    ]}
                />

                <ProtocolSection
                    title="Carotid Doppler"
                    items={[
                        "CCA PROX/MID/DIST",
                        "Bulb",
                        "ICA PROX/MID/DIST",
                        "ECA",
                        "Vertebral"
                    ]}
                />

                <ProtocolSection
                    title="Thyroid"
                    items={[
                        "Right Lobe (Long/Trans)",
                        "Left Lobe (Long/Trans)",
                        "Isthmus",
                        "Vascularity"
                    ]}
                />
            </div>
        </motion.div>
    );
};

export default ScanProtocols;
