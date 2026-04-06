import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';

const ColorOption = ({ colorName, colorCode, isSelected, onClick, isLast }) => (
    <div
        onClick={onClick}
        className={`flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${!isLast ? 'border-b border-gray-100 dark:border-[#2C2C2E]/60' : ''}`}
    >
        <div className="flex items-center space-x-4">
            <div className="w-5 h-5 rounded-full" style={{ backgroundColor: colorCode }}></div>
            <span className="text-[17px] text-black dark:text-white capitalize">{colorName}</span>
        </div>
        {isSelected && (
            <Check className="w-[20px] h-[20px] text-[var(--theme-primary)]" strokeWidth={2.5} />
        )}
    </div>
);

const AppearanceView = ({ onBack }) => {
    const { accentColor, updateAccentColor, fontSizeScale, updateFontSizeScale, resetAppearance } = useTheme();

    const colorOptions = [
        { name: 'blue', code: '#0A84FF' },
        { name: 'green', code: '#34C759' },
        { name: 'orange', code: '#FF9500' },
        { name: 'purple', code: '#AF52DE' },
        { name: 'pink', code: '#FF2D55' },
        { name: 'red', code: '#FF3B30' }
    ];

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
            </div>

            <h1 className="text-[32px] font-bold text-black dark:text-white mb-6 leading-tight pl-2">
                Appearance
            </h1>

            <div className="flex flex-col space-y-8">
                {/* App Color */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">App Color</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden">
                        <div className="px-5 py-3 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white">Accent Color</span>
                        </div>
                        {colorOptions.map((option, index) => (
                            <ColorOption
                                key={option.name}
                                colorName={option.name}
                                colorCode={option.code}
                                isSelected={accentColor === option.name}
                                onClick={() => updateAccentColor(option.name)}
                                isLast={index === colorOptions.length - 1}
                            />
                        ))}
                    </div>
                </div>

                {/* Typography */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Typography</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] overflow-hidden px-5 py-4 flex flex-col space-y-6">
                        <div className="flex flex-col">
                            <span className="text-[17px] text-black dark:text-white mb-4">Font Size Scale: {fontSizeScale.toFixed(1)}x</span>
                            <input
                                type="range"
                                min="0.8"
                                max="1.5"
                                step="0.1"
                                value={fontSizeScale}
                                onChange={(e) => updateFontSizeScale(parseFloat(e.target.value))}
                                className="w-full h-2 bg-gray-200 dark:bg-[#3A3A3C] rounded-lg appearance-none cursor-pointer accent-[var(--theme-primary)]"
                            />
                        </div>
                        <div className="pt-2 border-t border-gray-100 dark:border-[#2C2C2E]/60 mt-4 pt-4">
                            <span className="text-[17px] text-black dark:text-white">Sample Text Preview</span>
                        </div>
                    </div>
                </div>

                {/* Reset */}
                <div className="pt-2">
                    <button
                        onClick={resetAppearance}
                        className="w-full bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] px-5 py-4 flex justify-start items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2C2C2E] transition-colors"
                    >
                        <span className="text-[17px] text-red-500">Reset to Defaults</span>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default AppearanceView;
