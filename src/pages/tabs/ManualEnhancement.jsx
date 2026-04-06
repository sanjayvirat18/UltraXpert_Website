import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Sun, Contrast, Monitor, Scissors, Loader2 } from 'lucide-react';
import { reportService } from '../../api/reports';
import { BASE_URL } from '../../api/config';

const SliderControl = ({ icon, label, value, setValue, color, accentHex }) => (
    <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.2)] border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md w-full">
        <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-xl flex items-center justify-center`} style={{ backgroundColor: `${accentHex}1A` }}>
                    {React.cloneElement(icon, { className: `w-5 h-5 ${color}` })}
                </div>
                <span className="text-black dark:text-white font-bold text-[15px]">{label}</span>
            </div>
            <div className={`text-[12px] font-bold px-3 py-1 rounded-full flex items-center justify-center`} style={{ backgroundColor: `${accentHex}20`, color: accentHex }}>
                {value}%
            </div>
        </div>
        <div className="relative w-full h-2 bg-gray-100 dark:bg-[#2C2C2E] rounded-full flex items-center mt-2 group">
            <div
                className="absolute left-0 h-full rounded-full transition-all duration-150"
                style={{ width: `${value}%`, backgroundColor: accentHex }}
            />
            <input
                type="range"
                min="0" max="100"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div
                className="absolute w-5 h-5 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.2)] border border-gray-200 pointer-events-none transition-all duration-150 group-hover:scale-110"
                style={{ left: `calc(${value}% - 10px)` }}
            />
        </div>
    </div>
);

const ManualEnhancement = ({ imageSrc, onBack, onApply }) => {
    const [noise, setNoise] = useState(0);
    const [contrast, setContrast] = useState(0);
    const [sharpening, setSharpening] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);

    // Calculate structural clarity intensity
    const clarityAmount = sharpening / 100;

    const handleApply = async () => {
        setIsProcessing(true);
        try {
            // In a real scenario, we would use a real patient ID.
            // For this version, we'll try to get it from context/parent or use a demo ID
            const patientId = "demo_patient"; 

            // The backend expect the relative URL
            // If imageSrc is like http://localhost:8000/static/scans/..., we need the /static part
            const imagePath = imageSrc.includes('/static/') 
                ? '/static/' + imageSrc.split('/static/')[1] 
                : imageSrc;

            const response = await reportService.manualEnhanceScan({
                patient_id: patientId,
                original_image_url: imagePath,
                noise_reduction: noise,
                contrast: contrast,
                sharpening: sharpening,
                enhanced_image_url: "" // Required by schema
            });

            const enhancedUrl = `${BASE_URL}${response.enhanced_image_url}`;
            onApply(enhancedUrl, response);
        } catch (err) {
            console.error("Manual enhancement failed:", err);
            // Fallback for demo
            onApply(imageSrc);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <motion.div
            key="manual"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 mx-auto w-full h-full pb-24 md:pb-10 overflow-hidden bg-gray-50 dark:bg-[#0A0A0C]"
        >
            {/* Hidden SVG Filter for Professional Structural Clarity (High-Radius Unsharp Mask) */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <filter id="structural-clarity">
                    {/* Step 1: Create a large-radius blur */}
                    <feGaussianBlur in="SourceGraphic" stdDeviation={3 * clarityAmount} result="blurred" />
                    
                    {/* Step 2: Extract details by comparing original with blurred version */}
                    {/* Formula: Source + (Source - Blurred) * Amount */}
                    <feComposite in="SourceGraphic" in2="blurred" operator="arithmetic" 
                                k1="0" k2={1 + clarityAmount * 1.5} k3={-clarityAmount * 1.5} k4="0" />
                </filter>
            </svg>

            <div className="flex-none px-6 w-full flex items-center mb-4 relative max-w-2xl mx-auto">
                <button onClick={onBack} disabled={isProcessing} className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] shadow-sm flex items-center justify-center absolute left-6 z-10 transition-colors hover:bg-gray-50 dark:hover:bg-[#2C2C2E] border border-gray-100 dark:border-gray-800 disabled:opacity-50">
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Manual Enhancement</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar overflow-x-hidden w-full flex flex-col items-center max-w-2xl mx-auto px-4 sm:px-6">

                {/* Image Viewer Container */}
                <div className="w-full mb-8 mt-2 relative">
                    <div className="w-full h-[360px] sm:h-[400px] bg-black dark:bg-[#111111] rounded-[24px] overflow-hidden flex items-center justify-center shadow-lg relative group border border-gray-200 dark:border-gray-800">
                        <img
                            src={imageSrc}
                            alt="Scan to enhance"
                            className="w-full h-full object-contain transition-all duration-300"
                            style={{
                                filter: `contrast(${100 + contrast * 0.8}%) brightness(${100 - contrast * 0.12}%) blur(${noise * 0.004}px) url(#structural-clarity)`
                            }}
                        />
                        {/* Scanner Line Effect while processing */}
                        {isProcessing && (
                            <motion.div
                                animate={{ top: ["0%", "100%", "0%"] }}
                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                className="absolute left-0 right-0 h-1 bg-[var(--theme-primary)] shadow-[0_0_15px_var(--theme-primary)] z-10 opacity-80"
                            />
                        )}
                        {/* Elegant Inner Shadow & Gradients */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                        {/* Live Indicator */}
                        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md rounded-full px-4 py-1.5 flex items-center border border-white/10 shadow-lg">
                            <Monitor className="w-4 h-4 text-white mr-2" />
                            <span className="text-white text-xs font-bold tracking-wide">LIVE PREVIEW</span>
                        </div>
                        
                        {isProcessing && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/60 backdrop-blur-md rounded-full px-6 py-3 flex items-center border border-white/10 shadow-xl z-20">
                                <Loader2 className="w-5 h-5 text-white mr-3 animate-spin" />
                                <span className="text-white font-bold tracking-wide">PROCESSING...</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="w-full mb-5 px-2">
                    <h3 className="text-gray-900 dark:text-white font-black text-xl tracking-tight">Adjust Enhancements</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Fine-tune your scan for better diagnostic clarity</p>
                </div>

                <div className="w-full flex flex-col gap-4 pb-8 px-1">
                    <SliderControl
                        icon={<Sparkles />}
                        label="Noise Reduction"
                        value={noise}
                        setValue={setNoise}
                        color="text-[#B952E3]"
                        accentHex="#B952E3"
                    />
                    <SliderControl
                        icon={<Contrast />}
                        label="Contrast"
                        value={contrast}
                        setValue={setContrast}
                        color="text-[#FF9F0A]"
                        accentHex="#FF9F0A"
                    />
                    <SliderControl
                        icon={<Scissors />}
                        label="Sharpening"
                        value={sharpening}
                        setValue={setSharpening}
                        color="text-[var(--theme-primary)]"
                        accentHex="var(--theme-primary)"
                    />
                </div>
            </div>

            <div className="flex-none px-6 pt-2 pb-4 border-t border-gray-200 dark:border-[#1C1C1E] bg-white dark:bg-black">
                <button
                    onClick={handleApply}
                    disabled={isProcessing}
                    className="w-full bg-[var(--theme-primary)] hover:bg-[#0070F0] text-white font-bold py-4 rounded-[16px] transition-colors text-[17px] disabled:opacity-50 shadow-[0_5px_15px_rgba(0,112,240,0.3)]"
                >
                    {isProcessing ? 'Enhancing...' : 'Apply Enhancement'}
                </button>
            </div>
        </motion.div>
    );
};

export default ManualEnhancement;
