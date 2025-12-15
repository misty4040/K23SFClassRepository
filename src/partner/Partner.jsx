import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Partner = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        profession: '',
        pincode: '',
        locality: '',
        city: '',
        state: '',
        termsAccepted: false
    });
    const [flipped, setFlipped] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = () => {
        if (!formData.termsAccepted) {
            alert('Please accept the Terms & Conditions');
            return;
        }
        setSuccess(true);
        setFlipped(false);
        setTimeout(() => {
            console.log('Form Submitted:', formData);
        }, 1000);
    };

    const Icons = {
        User: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
        Mail: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
        Phone: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
        Briefcase: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
        MapPin: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
        Check: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>,
        Sparkles: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13"></path></svg>,
        Trophy: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>,
        Star: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
    };

    return (
        <div className="h-screen relative overflow-hidden font-sans">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&display=swap');
                
                .fraunces {
                    font-family: 'Fraunces', serif;
                    font-optical-sizing: auto;
                }
                
                .backface-hidden {
                    backface-visibility: hidden;
                    -webkit-backface-visibility: hidden;
                }
                
                .perspective-1000 {
                    perspective: 1000px;
                }
            `}</style>

            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=80"
                    alt="Modern Office Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/85 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-900/80 to-blue-800/70"></div>
            </div>

            {/* Animated Background Elements (Subtle) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <motion.div
                    className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -30, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="flex flex-col lg:flex-row h-full relative z-10">
                {/* Left Side - Hero Content */}
                <div className="flex-1 p-8 lg:p-16 flex flex-col justify-center relative">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl mx-auto w-full"
                    >
                        <motion.h1
                            className="fraunces text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Elevate Your Business
                        </motion.h1>

                        <motion.p
                            className="text-xl text-blue-100 mb-10 leading-relaxed"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            Join an exclusive network of premium sellers and scale your business with our world-class platform.
                        </motion.p>

                        <motion.div
                            className="space-y-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            {[
                                { icon: Icons.Sparkles, text: 'Access to 10M+ premium customers' },
                                { icon: Icons.Trophy, text: 'Zero commission for first 90 days' },
                                { icon: Icons.Check, text: 'Dedicated success manager' },
                                { icon: Icons.Check, text: 'Advanced analytics & insights' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-center gap-4 text-lg text-white"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + i * 0.1 }}
                                >
                                    <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/20">
                                        <item.icon />
                                    </div>
                                    <span className="font-medium text-blue-50">{item.text}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right Side - Flip Card Form */}
                <div className="flex-1 p-8 lg:p-16 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="w-full max-w-xl"
                    >
                        <div className="perspective-1000 w-full" style={{ minHeight: '600px' }}>
                            <motion.div
                                className="relative w-full h-full"
                                animate={{ rotateY: flipped ? 180 : 0 }}
                                transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {/* FRONT SIDE */}
                                <div className="absolute w-full backface-hidden">
                                    <div className="bg-white/95 backdrop-blur-md border border-white/20 rounded-3xl p-10 shadow-2xl shadow-black/20">
                                        {!success ? (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-center"
                                            >
                                                <div className="bg-blue-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-600/30 text-white">
                                                    <Icons.Briefcase />
                                                </div>
                                                <h2 className="fraunces text-4xl font-bold text-blue-900 mb-4">
                                                    Become a Partner
                                                </h2>
                                                <p className="text-slate-600 text-lg mb-8">
                                                    Start your journey to success with us
                                                </p>
                                                <button
                                                    onClick={() => setFlipped(true)}
                                                    className="w-full py-4 bg-blue-600 text-white rounded-2xl text-lg font-semibold hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 transition-all hover:-translate-y-1"
                                                >
                                                    Get Started
                                                </button>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="text-center"
                                            >
                                                <motion.div
                                                    className="bg-green-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-500/30 text-white"
                                                    animate={{ rotate: [0, 360] }}
                                                    transition={{ duration: 0.6 }}
                                                >
                                                    <Icons.Check />
                                                </motion.div>
                                                <h2 className="fraunces text-4xl font-bold text-blue-900 mb-4">
                                                    Welcome Aboard! 🎉
                                                </h2>
                                                <p className="text-slate-600 text-lg mb-8">
                                                    Your application has been submitted successfully. We'll reach out shortly!
                                                </p>
                                                <button
                                                    onClick={() => setSuccess(false)}
                                                    className="w-full py-4 bg-green-600 text-white rounded-2xl text-lg font-semibold hover:bg-green-700 hover:shadow-xl hover:shadow-green-600/30 transition-all"
                                                >
                                                    Continue
                                                </button>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>

                                {/* BACK SIDE */}
                                <div
                                    className="absolute w-full backface-hidden"
                                    style={{ transform: "rotateY(180deg)" }}
                                >
                                    <div className="bg-white/95 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl shadow-black/20 max-h-[600px] overflow-y-auto">
                                        <h3 className="fraunces text-3xl font-bold text-blue-900 mb-2">Application Form</h3>
                                        <p className="text-slate-600 mb-6">Fill in your details below</p>

                                        <div className="space-y-4">
                                            {/* Full Name */}
                                            <div>
                                                <label className="text-sm font-medium text-blue-900 mb-2 block">Full Name</label>
                                                <div className="relative">
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500">
                                                        <Icons.User />
                                                    </span>
                                                    <input
                                                        type="text"
                                                        name="fullName"
                                                        className="w-full py-3 pl-12 pr-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                                        placeholder="John Doe"
                                                        value={formData.fullName}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>

                                            {/* Email & Phone */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-sm font-medium text-blue-900 mb-2 block">Email</label>
                                                    <div className="relative">
                                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500">
                                                            <Icons.Mail />
                                                        </span>
                                                        <input
                                                            type="email"
                                                            name="email"
                                                            className="w-full py-3 pl-12 pr-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                                            placeholder="john@example.com"
                                                            value={formData.email}
                                                            onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium text-blue-900 mb-2 block">Phone</label>
                                                    <div className="relative">
                                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500">
                                                            <Icons.Phone />
                                                        </span>
                                                        <input
                                                            type="tel"
                                                            name="phone"
                                                            className="w-full py-3 pl-12 pr-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                                            placeholder="+1 234 567"
                                                            value={formData.phone}
                                                            onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Profession */}
                                            <div>
                                                <label className="text-sm font-medium text-blue-900 mb-2 block">Business Type</label>
                                                <div className="relative">
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500">
                                                        <Icons.Briefcase />
                                                    </span>
                                                    <input
                                                        type="text"
                                                        name="profession"
                                                        className="w-full py-3 pl-12 pr-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                                        placeholder="Fashion Retailer"
                                                        value={formData.profession}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>

                                            {/* Location Fields */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-sm font-medium text-blue-900 mb-2 block">Pincode</label>
                                                    <input
                                                        type="text"
                                                        name="pincode"
                                                        className="w-full py-3 px-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                                        placeholder="10001"
                                                        value={formData.pincode}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium text-blue-900 mb-2 block">City</label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        className="w-full py-3 px-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                                        placeholder="New York"
                                                        value={formData.city}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>

                                            {/* Terms */}
                                            <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="termsAccepted"
                                                    className="mt-1 accent-blue-600"
                                                    checked={formData.termsAccepted}
                                                    onChange={handleChange}
                                                />
                                                <span>I agree to the Terms & Conditions and Privacy Policy</span>
                                            </label>

                                            {/* Buttons */}
                                            <div className="space-y-3 pt-2">
                                                <button
                                                    onClick={handleSubmit}
                                                    className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 transition-all hover:-translate-y-0.5"
                                                >
                                                    Submit Application
                                                </button>
                                                <button
                                                    onClick={() => setFlipped(false)}
                                                    className="w-full py-3.5 bg-white border border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all"
                                                >
                                                    Back
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Partner;