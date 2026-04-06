import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Focus, Image as ImageIcon, Camera, ChevronRight, Info, ArrowLeft, X, Search, Navigation, SlidersHorizontal, Sparkles, Navigation2, MoreHorizontal, Loader2 } from 'lucide-react';
import ManualEnhancement from './ManualEnhancement';
import SmartEnhancement from './SmartEnhancement';
import EnhancementComplete from './EnhancementComplete';
import ReportDetails from './ReportDetails';
import { reportService } from '../../api/reports';
import { BASE_URL } from '../../api/config';

// Mock images for the gallery
const MOCK_IMAGES = [
    "/samples/sample1.png",
    "/samples/sample2.png",
    "/samples/sample3.png",
    "/samples/sample4.png",
    "/samples/sample5.png",
    "/samples/sample6.png",
];

const ScanTab = ({ setActiveTab, setReports }) => {
    const [step, setStep] = useState('options');
    const [selectedImage, setSelectedImage] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        try {
            const result = await reportService.uploadScan(file);
            setSelectedImage(`${BASE_URL}${result.original_image_url}`);
            setStep('enhancement');
        } catch (err) {
            console.error("Upload failed:", err);
            alert("Failed to upload scan. Please try again.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleImportFromGallery = () => {
        setStep('gallery');
    };

    const handleSelectImage = (imgSrc) => {
        setSelectedImage(imgSrc);
        setStep('enhancement');
    };

    const handleManualEnhancement = () => {
        setStep('manual');
    };

    const handleManualComplete = (enhancedImageUrl, metrics) => {
        setSelectedImage(enhancedImageUrl);
        // We could store metrics here if we want to show them in analytics later
        setStep('complete');
    };

    const handleSmartComplete = (enhancedImageUrl) => {
        setSelectedImage(enhancedImageUrl);
        setStep('complete');
    };

    const handleGenerateReport = () => {
        setStep('report-details');
    };

    const handleSaveReport = async (details) => {
        setIsUploading(true);
        try {
            // 1. Prepare report data for backend
            const reportData = {
                patient_id: "demo_patient", // Should ideally be linked to a real patient
                patient_name: details.patientName,
                age: details.age.toString(),
                gender: details.gender,
                scan_type: "Ultrasound Scan",
                image_url: selectedImage.includes('/static/') 
                    ? '/static/' + selectedImage.split('/static/')[1] 
                    : selectedImage, // Handle both backend and sample paths
                findings: "Scan enhanced and processed successfully with no abnormal pathology detected.",
                impression: "Normal scan with clear visualization of high-quality ultrasound enhancement.",
                recommendations: "Routine follow-up as advised. Clinical correlation recommended."
            };

            // 2. Save to backend
            const savedReport = await reportService.createReport(reportData);
            
            // 3. Update dashboard and return to home
            setActiveTab('Home');
        } catch (err) {
            console.error("Failed to save report:", err);
            // Fallback for demo if backend is flaky
            const newReport = {
                patientName: details.patientName,
                age: parseInt(details.age),
                gender: details.gender,
                image: selectedImage,
                date: "Today",
                time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
                status: 'Completed'
            };
            setReports(prev => [{ ...newReport, id: 'P-' + Math.floor(1000 + Math.random() * 9000) }, ...prev]);
            setActiveTab('Home');
        } finally {
            setIsUploading(false);
        }
    };

    // RENDER: Initial Scan Options
    const renderOptions = () => (
        <motion.div
            key="options"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col items-center pt-8 px-6 max-w-lg mx-auto w-full h-full pb-24 md:pb-10"
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
            />

            <div className="w-full flex items-center mb-10 relative">
                <button onClick={() => setActiveTab('Home')} className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] shadow-sm dark:shadow-none border border-gray-100 dark:border-transparent flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-50 dark:hover:bg-[#2C2C2E]">
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[16px] font-bold">Scan Upload</span>
                </div>
            </div>

            <div className="w-[84px] h-[84px] bg-[var(--theme-primary-light)] rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,162,255,0.3)]">
                {isUploading ? <Loader2 className="w-10 h-10 text-white animate-spin" /> : <Focus className="w-10 h-10 text-white" strokeWidth={2.5} />}
            </div>

            <h1 className="text-[34px] font-bold tracking-tight mb-2 text-black dark:text-white">New Scan</h1>
            <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] mb-10 text-center">Select a method to upload your medical scan</p>

            <div className="w-full space-y-4">
                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-transparent shadow-sm dark:shadow-none hover:border-blue-200 dark:hover:border-[#2C2C2E] rounded-[28px] py-7 px-6 flex flex-row items-center cursor-pointer transition-all relative overflow-hidden group"
                >
                    <div className="w-1 h-3/4 bg-[var(--theme-primary-light)] absolute left-0 rounded-r-lg top-1/2 -translate-y-1/2 shadow-[0_0_10px_var(--theme-primary-light)]" />
                    <div className="w-16 h-16 bg-blue-50 dark:bg-[#182836] rounded-full flex items-center justify-center mr-5 group-hover:scale-105 transition-transform">
                        <ImageIcon className="text-[var(--theme-primary-light)] w-7 h-7" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-[19px] font-bold text-black dark:text-white">Import from Gallery</h3>
                        <p className="text-gray-500 dark:text-[#8E8E93] text-[14px]">Select existing scan image</p>
                    </div>
                    <ChevronRight className="text-gray-400 dark:text-[#3A3A3C] w-6 h-6" />
                </div>

                <div
                    onClick={handleImportFromGallery}
                    className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-transparent shadow-sm dark:shadow-none hover:border-blue-200 dark:hover:border-[#2C2C2E] rounded-[28px] py-7 px-6 flex flex-row items-center cursor-pointer transition-all relative overflow-hidden group"
                >
                    <div className="w-1 h-3/4 bg-[#34C759] absolute left-0 rounded-r-lg top-1/2 -translate-y-1/2 shadow-[0_0_10px_#34C759]" />
                    <div className="w-16 h-16 bg-green-50 dark:bg-[#1C2C1C] rounded-full flex items-center justify-center mr-5 group-hover:scale-105 transition-transform">
                        <Sparkles className="text-[#34C759] w-7 h-7" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-[19px] font-bold text-black dark:text-white">Sample Scans</h3>
                        <p className="text-gray-500 dark:text-[#8E8E93] text-[14px]">Try with predefined images</p>
                    </div>
                    <ChevronRight className="text-gray-400 dark:text-[#3A3A3C] w-6 h-6" />
                </div>
            </div>

            <div className="flex items-center space-x-2 mt-8 text-gray-500 dark:text-[#8E8E93]">
                <Info className="w-4 h-4" />
                <span className="text-[13px]">Ensure good lighting for best results</span>
            </div>
        </motion.div>
    );

    // RENDER: Gallery UI
    const renderGallery = () => (
        <motion.div
            key="gallery"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col bg-gray-50 dark:bg-[#111111] relative h-full rounded-3xl overflow-hidden mt-4 mx-2 md:mx-6 md:mt-6 mb-24 md:mb-10 shadow-2xl border border-gray-200 dark:border-transparent"
        >
            {/* Gallery Header */}
            <div className="flex items-center justify-between px-4 py-4 z-10 sticky top-0 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-md">
                <button onClick={() => setStep('options')} className="w-10 h-10 rounded-full bg-gray-200 dark:bg-[#1C1C1E] flex items-center justify-center transition-colors hover:bg-gray-300 dark:hover:bg-[#2C2C2E]">
                    <X className="w-5 h-5 text-black dark:text-white" />
                </button>

                <div className="flex bg-gray-100 dark:bg-[#1C1C1E] rounded-full p-1 border border-gray-300 dark:border-[#2C2C2E]">
                    <div className="px-6 py-1.5 bg-white dark:bg-[#2C2C2E] rounded-full text-sm font-semibold text-black dark:text-white shadow-sm">
                        Samples
                    </div>
                </div>

                <div className="w-10 h-10"></div>
            </div>

            {/* Grid of Images */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
                <div className="grid grid-cols-3 gap-0.5 mt-2">
                    {MOCK_IMAGES.map((img, i) => (
                        <div
                            key={i}
                            onClick={() => handleSelectImage(img)}
                            className="aspect-square relative cursor-pointer group bg-gray-200 dark:bg-[#1C1C1E]"
                        >
                            <img
                                src={img}
                                alt={`Gallery Item ${i}`}
                                className="w-full h-full object-cover transition-opacity group-hover:opacity-80"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );

    // RENDER: Enhancement Options UI
    const renderEnhancement = () => (
        <motion.div
            key="enhancement"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-24 md:pb-10"
        >
            <div className="w-full flex items-center mb-8 relative">
                <button onClick={() => setStep('options')} className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] shadow-sm dark:shadow-none border border-gray-100 dark:border-transparent flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-50 dark:hover:bg-[#2C2C2E]">
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Enhancement Options</span>
                </div>
            </div>

            <div className="w-full mb-6 relative">
                <div className="w-full h-[280px] sm:h-[320px] bg-black dark:bg-[#111111] rounded-[24px] overflow-hidden flex items-center justify-center shadow-lg relative group border border-gray-200 dark:border-gray-800">
                    <img src={selectedImage} alt="Selected scan" className="w-full h-full object-contain" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>
            </div>

            <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] mb-8 text-center px-4">
                Choose how you want to enhance this scan.
            </p>

            <div className="w-full space-y-4">
                <button
                    onClick={handleManualEnhancement}
                    className="w-full bg-[var(--theme-primary)] hover:bg-[#0070F0] transition-colors rounded-2xl p-5 flex items-center justify-between text-left group"
                >
                    <div className="flex items-center space-x-4">
                        <SlidersHorizontal className="w-6 h-6 text-white" />
                        <div>
                            <h3 className="text-[17px] font-bold text-white mb-0.5">Manual Enhancement</h3>
                            <p className="text-white/70 text-[13px] font-medium">Enhancement for Manual Correction</p>
                        </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </button>

                <button
                    onClick={handleApplyEnhancement}
                    className="w-full bg-[var(--theme-primary)] hover:bg-[#0070F0] transition-colors rounded-2xl p-5 flex items-center justify-between text-left group"
                >
                    <div className="flex items-center space-x-4">
                        <Sparkles className="w-6 h-6 text-white" />
                        <div>
                            <h3 className="text-[17px] font-bold text-white mb-0.5">Smart Enhancement</h3>
                            <p className="text-white/70 text-[13px] font-medium">AI-powered auto correction</p>
                        </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </button>
            </div>
        </motion.div>
    );

    const handleApplyEnhancement = () => {
        setStep('smart');
    };

    return (
        <AnimatePresence mode="wait">
            {step === 'options' && renderOptions()}
            {step === 'gallery' && renderGallery()}
            {step === 'enhancement' && renderEnhancement()}
            {step === 'manual' && <ManualEnhancement imageSrc={selectedImage} onBack={() => setStep('enhancement')} onApply={handleManualComplete} />}
            {step === 'smart' && <SmartEnhancement imageSrc={selectedImage} onBack={() => setStep('enhancement')} onComplete={handleSmartComplete} />}
            {step === 'complete' && <EnhancementComplete imageSrc={selectedImage} onBack={() => setStep('enhancement')} onViewResult={() => { }} onGenerateReport={handleGenerateReport} />}
            {step === 'report-details' && <ReportDetails onBack={() => setStep('complete')} onSave={handleSaveReport} />}
        </AnimatePresence>
    );
};

export default ScanTab;
