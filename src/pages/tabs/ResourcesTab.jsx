import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, CalendarClock, Ruler, FunctionSquare, PlusCircle, Radio, ClipboardList, FileText, ChevronRight, CalendarDays, ArrowLeft
} from 'lucide-react';
import ResourceDetails from './tools/ResourceDetails';
import GestationalAgeCalc from './tools/GestationalAgeCalc';
import OrganDimensions from './tools/OrganDimensions';
import EGFRCalculator from './tools/EGFRCalculator';
import ScanProtocols from './tools/ScanProtocols';
import TIRADSCalculator from './tools/TIRADSCalculator';
import LiverElastography from './tools/LiverElastography';
import GuidelineDetails from './guidelines/GuidelineDetails';

const ResourceCard = ({ icon, title, tag, onClick }) => (
    <div onClick={onClick} className="bg-white dark:bg-[#1C1C1E] p-5 rounded-3xl relative overflow-hidden h-[150px] flex flex-col justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-[#202022] shadow-sm dark:shadow-none border border-gray-100 dark:border-transparent hover:border-blue-100 dark:hover:border-[#2C2C2E] transition-all">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[var(--theme-primary-light)]/60 to-transparent"></div>
        <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-[#182836] flex items-center justify-center group-hover:scale-105 transition-transform">
            {React.cloneElement(icon, { className: "text-[var(--theme-primary-light)] w-5 h-5", strokeWidth: 2.2 })}
        </div>
        <div>
            <h3 className="font-bold text-[15px] leading-tight mb-2 text-black dark:text-white/95">{title}</h3>
            <span className="bg-blue-50 dark:bg-[#182836] text-[var(--theme-primary-light)] text-[10px] font-bold tracking-wide uppercase px-2 py-1.5 rounded-md leading-none inline-block">{tag}</span>
        </div>
    </div>
);

const GuidelineRow = ({ title, date, onClick }) => (
    <div onClick={onClick} className="bg-white dark:bg-[#1C1C1E] p-4 rounded-[20px] flex items-center cursor-pointer relative overflow-hidden group hover:bg-gray-50 dark:hover:bg-[#202022] shadow-sm dark:shadow-none border border-gray-100 dark:border-transparent hover:border-blue-100 dark:hover:border-[#2C2C2E] transition-all">
        <div className="w-1 h-2/3 bg-[var(--theme-primary-light)] absolute left-0 rounded-r-lg top-1/2 -translate-y-1/2" />
        <div className="w-12 h-12 bg-blue-50 dark:bg-[#182836] rounded-full flex items-center justify-center mr-4 ml-2 group-hover:scale-105 transition-transform">
            <FileText className="text-[var(--theme-primary-light)] w-6 h-6" strokeWidth={2} />
        </div>
        <div className="flex-1">
            <h3 className="font-bold text-[16px] pr-2 text-black dark:text-white/95">{title}</h3>
        </div>
        <div className="bg-gray-100 dark:bg-[#2C2C2E] px-3 py-1.5 rounded-lg flex items-center text-[12px] text-gray-500 dark:text-[#8E8E93] font-medium mr-2 whitespace-nowrap">
            <CalendarDays className="w-3.5 h-3.5 mr-1.5" />
            {date}
        </div>
        <ChevronRight className="text-gray-400 dark:text-[#3A3A3C] w-5 h-5" />
    </div>
);

const TOOLS = [
    {
        id: 'ai_noise_reduction',
        title: 'AI Noise Reduction',
        tag: 'Enhancement',
        icon: <Radio />,
        description: 'Advanced convolutional neural networks designed to remove acoustic speckle and shadowing artifacts from raw ultrasound feeds. The purpose is to create a cleaner, diagnostic-grade image without losing critical high-frequency tissue details.',
        usageSteps: [
            'Capture or upload your basal ultrasound image.',
            'Select the \"Noise Reduction\" toggle in the Smart Enhancement panel.',
            'Adjust the intensity slider based on the required diagnostic clarity.'
        ]
    },
    {
        id: 'smart_contrast',
        title: 'Smart Contrast Validation',
        tag: 'Image Processing',
        icon: <FunctionSquare />,
        description: 'Utilizes deep learning to dynamically adjust the contrast envelope of the ultrasound. This tool is purpose-built to differentiate between iso-echoic tissues, making masses, fluid-filled cysts, and distinct anatomical boundaries stand out clearly.',
        usageSteps: [
            'Load your image into the UltraXpert viewer.',
            'Apply Smart Contrast to automatically balance white and black levels.',
            'Review the histogram optimization presented alongside the image.'
        ]
    },
    {
        id: 'anomaly_detection',
        title: 'Lesion Detection AI',
        tag: 'Diagnostics',
        icon: <Search />,
        description: 'An AI-assisted bounding box tool that highlights potential structural anomalies. Its purpose is to serve as a second reader for clinicians, automatically calculating the confidence score of suspicious hypoechoic or hyperechoic regions.',
        usageSteps: [
            'Run the automated Scan Analysis on your chosen image.',
            'Review the bounding boxes generated over regions of interest.',
            'Check the AI confidence score for each highlighted region.'
        ]
    },
    {
        id: 'edge_sharpening',
        title: 'Detail & Edge Sharpening',
        tag: 'Enhancement',
        icon: <PlusCircle />,
        description: 'Applies frequency-domain algorithms to intelligently sharpen the margins of organs such as the liver, kidneys, or fetal structures. The purpose is to allow for highly precise caliper measurements.',
        usageSteps: [
            'Load an image containing complex overlapping structures.',
            'Activate Edge Sharpening to define the borders.',
            'Use the measurement tools accurately on the refined boundaries.'
        ]
    }
];

const GUIDELINES = [
    {
        id: 'ai-acquisition',
        title: 'Optimal Scan Acquisition for AI Processing',
        date: 'Mar 15, 2026',
        summary: 'This guide details the best practices for acquiring ultrasound images to be interpreted by UltraXpert AI. Achieving optimal base image quality drastically improves AI enhancement results.',
        keyUpdates: [
            'Recommendations on optimal depth and gain settings.',
            'Importance of minimizing probe movement during capture.',
            'Supported probe frequencies for best AI results.'
        ],
        recommendations: [
            { title: '1. Patient Positioning', text: 'Ensure the patient is comfortably positioned to reduce respiratory motion...' },
            { title: '2. Frequency Tuning', text: 'Select a frequency that balances penetration and resolution before using the AI...' },
            { title: '3. Image Freezing', text: 'Freeze the image at peak clarity before uploading to the server.' }
        ]
    },
    {
        id: 'ai-confidence',
        title: 'Interpreting AI Confidence Scores',
        date: 'Feb 10, 2026',
        summary: 'Understanding the metrics provided by the UltraXpert AI. Learn how to interpret Signal-to-Noise Ratio (SNR) improvements and structural confidence percentages.',
        keyUpdates: [
            'New explanation of the normalized SNR scoring system.',
            'How to handle low-confidence AI predictions.',
            'Integration of AI scores into clinical reporting.'
        ],
        recommendations: [
            { title: '1. Confidence Thresholds', text: 'Scores above 85% correlate strongly with expert sonographer consensus...' },
            { title: '2. SNR Interpretation', text: 'An SNR improvement of >5dB typically indicates substantial noise removal...' }
        ]
    }
];

const ResourcesTab = ({ onBack }) => {
    const [view, setView] = useState('list'); // 'list', 'details', 'tool', 'guideline'
    const [selectedTool, setSelectedTool] = useState(null);
    const [selectedGuideline, setSelectedGuideline] = useState(null);

    const handleToolClick = (tool) => {
        setSelectedTool(tool);
        setView('details');
    };

    const handleGuidelineClick = (guideline) => {
        setSelectedGuideline(guideline);
        setView('guideline');
    };

    const handleOpenTool = () => {
        setView('tool');
    };

    const handleBack = () => {
        if (view === 'tool') {
            setView('details');
        } else if (view === 'details') {
            setView('list');
            setTimeout(() => setSelectedTool(null), 300);
        } else if (view === 'guideline') {
            setView('list');
            setTimeout(() => setSelectedGuideline(null), 300);
        }
    };

    return (
        <div className="flex-1 w-full h-full relative overflow-hidden bg-[#F2F2F7] dark:bg-black">
            <AnimatePresence mode="wait">
                {view === 'list' && (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col p-6 md:p-10 xl:px-16 max-w-6xl mx-auto w-full space-y-8 h-full overflow-y-auto no-scrollbar pb-24 md:pb-10 absolute inset-0"
                    >
                        <div className="flex items-center mb-4">
                            {onBack && (
                                <button
                                    onClick={onBack}
                                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center mr-4 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent flex-shrink-0"
                                >
                                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                                </button>
                            )}
                            <div className="relative w-full max-w-3xl mx-auto md:mx-0 flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#8E8E93] w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search guidelines, calc..."
                                    className="w-full bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-transparent shadow-sm dark:shadow-none rounded-2xl py-4 pl-12 pr-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#2C2C2E] text-[15px]"
                                />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-[22px] font-bold mb-4 text-black dark:text-white">Clinical Tools</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {TOOLS.map(tool => (
                                    <ResourceCard
                                        key={tool.id}
                                        icon={tool.icon}
                                        title={tool.title}
                                        tag={tool.tag}
                                        onClick={() => handleToolClick(tool)}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="pt-2">
                            <h2 className="text-[22px] font-bold mb-4 text-black dark:text-white">Latest Guidelines</h2>
                            <div className="space-y-3">
                                {GUIDELINES.map(guideline => (
                                    <GuidelineRow
                                        key={guideline.id}
                                        title={guideline.title}
                                        date={guideline.date}
                                        onClick={() => handleGuidelineClick(guideline)}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {view === 'details' && selectedTool && (
                    <ResourceDetails
                        key="details"
                        tool={selectedTool}
                        onBack={handleBack}
                        onOpenTool={handleOpenTool}
                    />
                )}

                {view === 'tool' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#F2F2F7] dark:bg-black z-50">
                        <div className="text-center p-8 bg-white dark:bg-[#1C1C1E] rounded-3xl shadow-lg border border-gray-100 dark:border-[#2C2C2E]">
                            <h2 className="text-xl font-bold mb-4">{selectedTool?.title}</h2>
                            <p className="text-gray-500 mb-6">This interactive AI tool module will be available in the next UltraXpert release.</p>
                            <button onClick={handleBack} className="bg-[var(--theme-primary)] text-white px-6 py-2 rounded-xl font-bold">Go Back</button>
                        </div>
                    </div>
                )}

                {view === 'guideline' && selectedGuideline && (
                    <GuidelineDetails key="guideline" guideline={selectedGuideline} onBack={handleBack} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default ResourcesTab;
