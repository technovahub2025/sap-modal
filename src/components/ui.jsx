import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export const Card = ({ children, className }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={clsx("bg-white p-6 rounded-2xl shadow-sm border border-slate-100", className)}
    >
        {children}
    </motion.div>
);

export const Button = ({ children, onClick, variant = 'primary', className, disabled, icon: Icon }) => {
    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20",
        secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
        success: "bg-success text-white hover:bg-success/90 shadow-lg shadow-success/20",
        danger: "bg-danger text-white hover:bg-danger/90",
        outline: "border-2 border-primary text-primary hover:bg-primary/5"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                "px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2",
                variants[variant],
                disabled && "opacity-50 cursor-not-allowed",
                className
            )}
        >
            {Icon && <Icon className="w-5 h-5" />}
            {children}
        </motion.button>
    );
};

export const Badge = ({ children, variant = 'neutral' }) => {
    const variants = {
        neutral: "bg-slate-100 text-slate-600",
        success: "bg-green-100 text-green-700",
        warning: "bg-yellow-100 text-yellow-700",
        danger: "bg-red-100 text-red-700",
        primary: "bg-blue-100 text-blue-700"
    }
    return (
        <span className={clsx("px-2.5 py-0.5 rounded-full text-xs font-semibold", variants[variant])}>
            {children}
        </span>
    )
}
