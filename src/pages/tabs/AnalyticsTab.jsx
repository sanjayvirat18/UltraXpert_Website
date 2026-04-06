import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Activity } from 'lucide-react';
import { BASE_URL } from '../../api/config';

const AnalyticsTab = ({ setActiveTab, scanData }) => {
    if (!scanData) {
        return (
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-24 md:pb-10"
            >
                <div className="w-full flex items-center mb-8 relative">
                    <button onClick={() => setActiveTab('Home')} className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent">
                        <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                    </button>
                    <div className="w-full flex justify-center">
                        <span className="text-[17px] font-bold">Analytics</span>
                    </div>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                    <h3 className="text-[20px] font-bold mb-3">No Analytics Data</h3>
                    <p className="text-[#8E8E93] text-[15px] leading-relaxed">
                        Enhance an ultrasound scan to view detailed AI processing reports here.
                    </p>
                </div>
            </motion.div>
        );
    }

    const dateStr = scanData.created_at ? new Date(scanData.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '30 March 2026';
    const timeStr = scanData.created_at ? new Date(scanData.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '11:40 AM';

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex-1 flex flex-col pt-6 pb-24 md:pb-10 w-full h-full overflow-y-auto no-scrollbar max-w-md mx-auto bg-white dark:bg-black"
        >
            {/* Nav Header */}
            <div className="px-6 flex items-center mb-6 relative">
                <button onClick={() => setActiveTab('Home')} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1C1C1E] flex items-center justify-center absolute left-6 z-10 transition-colors hover:bg-gray-200 dark:hover:bg-[#2C2C2E] shadow-sm">
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold tracking-tight">Analytics</span>
                </div>
            </div>

            <div className="px-6 text-center mb-6">
                <h2 className="text-[26px] font-bold tracking-tight mb-1 text-black dark:text-white">Enhancement Report</h2>
                <p className="text-[#8E8E93] text-[15px]">AI Analysis computed on {dateStr} at {timeStr}</p>
            </div>

            {/* Comparison Images */}
            <div className="flex w-full px-4 mb-6 space-x-0.5">
                <div className="flex-1 flex flex-col items-center">
                    <div className="w-full aspect-square bg-[#0a0a0a] rounded-l-3xl overflow-hidden mb-2 relative">
                        <img 
                            src={scanData.original_image_url ? `${BASE_URL}${scanData.original_image_url}` : "/samples/sample1.png"} 
                            alt="Original" 
                            className="w-full h-full object-cover" 
                        />
                        <div className="absolute inset-x-0 bottom-0 py-2 bg-white/10 backdrop-blur-md text-center">
                            <span className="text-white text-[12px] font-bold uppercase tracking-wider">Original</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex flex-col items-center">
                    <div className="w-full aspect-square bg-[#0a0a0a] rounded-r-3xl overflow-hidden mb-2 relative border-l border-white/10">
                        <img 
                            src={scanData.enhanced_image_url ? `${BASE_URL}${scanData.enhanced_image_url}` : "/samples/sample1.png"} 
                            alt="Enhanced" 
                            className="w-full h-full object-cover" 
                        />
                        <div className="absolute inset-x-0 bottom-0 py-2 bg-white/10 backdrop-blur-md text-center">
                            <span className="text-[var(--theme-primary-light)] text-[12px] font-bold uppercase tracking-wider">Enhanced (AI)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Total Improvement Card */}
            <div className="px-6 mb-8">
                <div className="bg-[#EAF9EE] dark:bg-[#0A1A0F] rounded-3xl p-6 flex flex-col relative overflow-hidden">
                    <p className="text-[#6B7280] dark:text-[#8E8E93] text-[15px] font-medium mb-1">Total Quality Improvement</p>
                    <div className="flex justify-between items-end">
                        <h3 className="text-[#34C759] text-[40px] font-bold leading-none">
                            {scanData.improvement_percentage || '+148%'}
                        </h3>
                        <div className="w-10 h-10 rounded-full bg-[#34C759] flex items-center justify-center shadow-[0_0_20px_rgba(52,199,89,0.3)]">
                            <ArrowUpRight className="w-6 h-6 text-white" strokeWidth={3} />
                        </div>
                    </div>
                    <p className="text-[#6B7280] dark:text-[#8E8E93] text-[13px] mt-4 font-medium uppercase tracking-tight">
                        30 March 2026 at 11:40:11 AM
                    </p>
                </div>
            </div>

            {/* Quality Metrics */}
            <div className="px-6 mb-8">
                <h3 className="text-[20px] font-bold mb-6 text-black dark:text-white">Quality Metrics</h3>
                <div className="space-y-8">
                    {/* SNR */}
                    <div className="flex justify-between items-center">
                        <div className="space-y-1">
                            <p className="text-black dark:text-white font-bold text-[17px]">Signal-to-Noise Ratio</p>
                            <div className="flex items-center text-[15px]">
                                <span className="text-[#8E8E93] line-through decoration-1">{scanData.snr_before || '13.8dB'}</span>
                                <span className="text-[#8E8E93] mx-2">→</span>
                                <span className="text-[#B952E3] font-bold">{scanData.snr_after || '29.2dB'}</span>
                            </div>
                        </div>
                        <div className="bg-[#EAF9EE] dark:bg-[#14301A] text-[#34C759] font-black text-[12px] px-3 py-1 rounded-lg">
                            +SNR
                        </div>
                    </div>

                    {/* Edge Sharpness */}
                    <div className="flex justify-between items-center">
                        <div className="space-y-1">
                            <p className="text-black dark:text-white font-bold text-[17px]">Edge Sharpness</p>
                            <div className="flex items-center text-[15px]">
                                <span className="text-[#8E8E93] line-through decoration-1">{scanData.edge_sharpness_before || '30%'}</span>
                                <span className="text-[#8E8E93] mx-2">→</span>
                                <span className="text-[var(--theme-primary-light)] font-bold">{scanData.edge_sharpness_after || '92%'}</span>
                            </div>
                        </div>
                        <div className="bg-[#EAF9EE] dark:bg-[#14301A] text-[#34C759] font-black text-[12px] px-3 py-1 rounded-lg">
                            +Details
                        </div>
                    </div>

                    {/* Contrast clarity */}
                    <div className="flex justify-between items-center">
                        <div className="space-y-1">
                            <p className="text-black dark:text-white font-bold text-[17px]">Contrast Clarity</p>
                            <div className="flex items-center text-[15px]">
                                <span className="text-[#8E8E93] line-through decoration-1">{scanData.contrast_clarity_before || 'Low'}</span>
                                <span className="text-[#8E8E93] mx-2">→</span>
                                <span className="text-[#FF9500] font-bold uppercase italic">{scanData.contrast_clarity_after || 'High'}</span>
                            </div>
                        </div>
                        <div className="bg-[#EAF9EE] dark:bg-[#14301A] text-[#34C759] font-black text-[12px] px-3 py-1 rounded-lg text-center">
                            +Clarity
                        </div>
                    </div>
                </div>
            </div>

            {/* Breakdown */}
            <div className="px-6 pb-12">
                <h3 className="text-[20px] font-bold mb-6 text-black dark:text-white">Enhancement Breakdown</h3>
                <div className="space-y-8">
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-black dark:text-white text-[17px] font-bold">Noise Reduction Efficiency</span>
                            <span className="text-[#B952E3] font-black text-[15px]">{Math.round((scanData.noise_reduction_efficiency || 0.83) * 100)}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-100 dark:bg-[#1C1C1E] rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[#B952E3] to-[#B952E3]/80 rounded-full" style={{ width: `${(scanData.noise_reduction_efficiency || 0.83) * 100}%` }}></div>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-black dark:text-white text-[17px] font-bold">Structure Recovery</span>
                            <span className="text-[#5E5CE6] font-black text-[15px]">{Math.round((scanData.structure_recovery || 0.97) * 100)}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-100 dark:bg-[#1C1C1E] rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[#5E5CE6] to-[#5E5CE6]/80 rounded-full" style={{ width: `${(scanData.structure_recovery || 0.97) * 100}%` }}></div>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-black dark:text-white text-[17px] font-bold">Detail Preservation</span>
                            <span className="text-[var(--theme-primary-light)] font-black text-[15px]">{Math.round((scanData.detail_preservation || 0.82) * 100)}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-100 dark:bg-[#1C1C1E] rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[var(--theme-primary-light)] to-[var(--theme-primary-light)]/80 rounded-full" style={{ width: `${(scanData.detail_preservation || 0.82) * 100}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
export default AnalyticsTab;
