import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ── Validation helpers ──────────────────────────────────────────────
const isValidEmail = (v) => /^[A-Z0-9a-z._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,64}$/.test(v);
const isValidLicense = (v) => /^[A-Za-z0-9]{6,}$/.test(v.trim());
const isValidPassword = (v) => {
    if (v.length < 8) return false;
    if (!/\d/.test(v)) return false;
    if (!/[!@#$%^&*()\-_+=\[\]{}|;':",.<>/?`~\\]/.test(v)) return false;
    return true;
};

// ── Inline error message component ─────────────────────────────────
const FieldError = ({ message }) => (
    <AnimatePresence>
        {message && (
            <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex items-center gap-1.5 text-red-500 text-[12px] ml-1 mt-1"
            >
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {message}
            </motion.p>
        )}
    </AnimatePresence>
);

const inputClass = (hasError) =>
    `w-full bg-white dark:bg-[#000000] border rounded-xl py-3.5 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#3A3A3C] shadow-sm dark:shadow-none focus:outline-none focus:ring-1 transition-all text-[15px] ${
        hasError
            ? 'border-red-400 dark:border-red-500 focus:ring-red-400 focus:border-red-400'
            : 'border-gray-200 dark:border-[#2C2C2E] focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)]'
    }`;

// ── Alert Modal ─────────────────────────────────────────────────────
const AlertModal = ({ title, message, type, onClose }) => (
    <AnimatePresence>
        {message && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-[#1C1C1E] rounded-[24px] p-6 w-full max-w-[320px] shadow-xl flex flex-col items-center space-y-3"
                >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${type === 'error' ? 'bg-red-100 dark:bg-[#3A1C1C]' : 'bg-green-100 dark:bg-[#1A3A1C]'}`}>
                        {type === 'error'
                            ? <AlertCircle className="w-6 h-6 text-red-500" />
                            : <CheckCircle2 className="w-6 h-6 text-green-500" />}
                    </div>
                    <h3 className="text-[19px] font-bold text-black dark:text-white text-center">{title}</h3>
                    <p className="text-[15px] text-gray-500 dark:text-[#8E8E93] text-center leading-relaxed">{message}</p>
                    <button
                        onClick={onClose}
                        className={`w-full mt-2 py-3 rounded-[14px] font-semibold text-[16px] transition-colors ${
                            type === 'error'
                                ? 'bg-red-500 hover:bg-red-600 text-white'
                                : 'bg-[var(--theme-primary)] text-white'
                        }`}
                    >
                        OK
                    </button>
                </motion.div>
            </div>
        )}
    </AnimatePresence>
);

// ── Main Component ──────────────────────────────────────────────────
const CreateAccountScreen = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: '',
        email: '',
        licenseID: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});
    const [agreed, setAgreed] = useState(false);
    const [alert, setAlert] = useState(null); // { title, message, type }

    const set = (field) => (e) => {
        setForm((f) => ({ ...f, [field]: e.target.value }));
        // Clear field error on change
        if (errors[field]) setErrors((err) => ({ ...err, [field]: '' }));
    };

    const validate = () => {
        const errs = {};

        const letterCount = (form.fullName.match(/[a-zA-Z]/g) || []).length;
        if (letterCount < 3)
            errs.fullName = 'Full Name must contain at least 3 letters.';

        if (!form.email.trim())
            errs.email = 'Email Address cannot be empty.';
        else if (!isValidEmail(form.email.trim()))
            errs.email = 'Please enter a valid email address.';

        if (!form.licenseID.trim())
            errs.licenseID = 'Medical License ID cannot be empty.';
        else if (!isValidLicense(form.licenseID))
            errs.licenseID = 'Medical License ID must be at least 6 characters (letters optional).';

        if (!isValidPassword(form.password))
            errs.password = 'Password needs 8+ characters, at least 1 number, and 1 special character (e.g. @, #, !).';

        if (form.confirmPassword !== form.password)
            errs.confirmPassword = 'Passwords do not match.';

        return errs;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!agreed) {
            setAlert({ title: 'Agreement Required', message: 'Please agree to the Terms of Service, Privacy Policy, and HIPAA Agreement before continuing.', type: 'error' });
            return;
        }

        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            // Show first error in alert popup as well
            const firstMsg = Object.values(errs)[0];
            setAlert({ title: 'Validation Error', message: firstMsg, type: 'error' });
            return;
        }

        // All valid — navigate on success
        setAlert({ title: 'Account Created!', message: 'Your account has been created successfully. Please sign in.', type: 'success' });
    };

    const closeAlert = () => {
        if (alert?.type === 'success') {
            navigate('/');
        }
        setAlert(null);
    };

    return (
        <div className="min-h-screen bg-[#F2F2F7] dark:bg-black text-black dark:text-white p-6 relative overflow-hidden flex justify-center">
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md pt-6 pb-20"
            >
                {/* Header */}
                <div className="flex items-center mb-8 relative">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-9 h-9 bg-white dark:bg-[#1C1C1E] rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent transition-colors absolute left-0"
                    >
                        <ChevronLeft className="w-5 h-5 text-black dark:text-white pr-0.5" strokeWidth={2.5} />
                    </button>
                    <div className="w-full text-center">
                        <h1 className="text-xl font-bold">Create Account</h1>
                    </div>
                </div>

                {/* Title */}
                <div className="mb-8">
                    <h2 className="text-[34px] font-bold tracking-tight mb-2 text-black dark:text-white">Create Account</h2>
                    <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] leading-snug">
                        Register for AI-powered ultrasound enhancement
                    </p>
                </div>

                {/* Form */}
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>

                    {/* Full Name */}
                    <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1">Full Name</label>
                        <input
                            type="text"
                            value={form.fullName}
                            onChange={set('fullName')}
                            className={inputClass(!!errors.fullName)}
                            placeholder="Dr. Jane Smith"
                        />
                        <FieldError message={errors.fullName} />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1">Email Address</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={set('email')}
                            className={inputClass(!!errors.email)}
                            placeholder="doctor@hospital.org"
                        />
                        <FieldError message={errors.email} />
                    </div>

                    {/* Medical License ID */}
                    <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1">Medical License ID</label>
                        <input
                            type="text"
                            value={form.licenseID}
                            onChange={set('licenseID')}
                            className={inputClass(!!errors.licenseID)}
                            placeholder="123456"
                        />
                        <FieldError message={errors.licenseID} />
                        {!errors.licenseID && (
                            <p className="text-gray-500 dark:text-[#8E8E93] text-[12px] ml-1">
                                At least 6 digits (letters optional)
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="space-y-1.5 pt-1">
                        <label className="text-[13px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1">Password</label>
                        <input
                            type="password"
                            value={form.password}
                            onChange={set('password')}
                            className={inputClass(!!errors.password)}
                            placeholder="Min 8 chars, 1 number, 1 special char"
                        />
                        <FieldError message={errors.password} />
                        {!errors.password && (
                            <p className="text-gray-500 dark:text-[#8E8E93] text-[12px] ml-1">
                                8+ characters • at least 1 number • at least 1 special character
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1">Confirm Password</label>
                        <input
                            type="password"
                            value={form.confirmPassword}
                            onChange={set('confirmPassword')}
                            className={inputClass(!!errors.confirmPassword)}
                            placeholder="Re-enter password"
                        />
                        <FieldError message={errors.confirmPassword} />
                    </div>

                    {/* Checkbox */}
                    <div className="flex items-start pt-2 px-1">
                        <div className="flex items-center mt-0.5">
                            <div
                                className={`w-5 h-5 rounded flex items-center justify-center cursor-pointer transition-colors border-2 ${agreed ? 'bg-[var(--theme-primary)] border-[var(--theme-primary)]' : 'border-gray-400 dark:border-[#3A3A3C] bg-white dark:bg-transparent'}`}
                                onClick={() => setAgreed(!agreed)}
                            >
                                {agreed && <div className="w-2.5 h-1.5 border-b-2 border-l-2 border-white -rotate-45 -mt-0.5 pointer-events-none" />}
                            </div>
                        </div>
                        <label className="ml-3 text-[13px] text-gray-500 dark:text-[#8E8E93] leading-snug cursor-pointer" onClick={() => setAgreed(!agreed)}>
                            I agree to the <span className="text-[var(--theme-primary)]">Terms of Service</span>, <span className="text-[var(--theme-primary)]">Privacy Policy</span>, and <span className="text-[var(--theme-primary)]">HIPAA Business Associate Agreement</span>. I confirm I am a licensed healthcare provider.
                        </label>
                    </div>

                    <button
                        type="submit"
                        className={`w-full mt-4 py-3.5 px-4 rounded-xl text-white font-semibold text-[17px] transition-all active:scale-[0.98] ${agreed ? 'bg-[var(--theme-primary)] hover:bg-blue-500' : 'bg-[var(--theme-primary)] opacity-40 cursor-not-allowed'}`}
                    >
                        Create Account
                    </button>
                </form>

                <div className="flex justify-center mt-6 gap-1 text-[14px]">
                    <span className="text-gray-500 dark:text-[#8E8E93]">Already have an account?</span>
                    <button className="text-[var(--theme-primary)] font-semibold" onClick={() => navigate('/')}>Sign In</button>
                </div>
            </motion.div>

            {/* Alert Modal */}
            <AlertModal
                title={alert?.title}
                message={alert?.message}
                type={alert?.type}
                onClose={closeAlert}
            />
        </div>
    );
};

export default CreateAccountScreen;
