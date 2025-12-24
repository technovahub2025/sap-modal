import React from 'react';
import { useWorkflow, WORKFLOW_STEPS } from '../context/WorkflowContext';
import { Link, useLocation } from 'react-router-dom';
import {
    ShoppingCart, FileText, BarChart, Settings,
    CheckCircle, Package, Truck, CreditCard, Users, Menu, X
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../src/assets/logo.png'

const stepIcons = {
    customer: ShoppingCart,
    sales: FileText,
    planning: BarChart,
    production: Settings,
    quality: CheckCircle,
    warehouse: Package,
    shipping: Truck,
    billing: CreditCard,
    vendor: Users,
};

export default function Layout({ children }) {
    const { currentStepIndex, goToStep } = useWorkflow();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    // Close mobile menu on route change
    React.useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar for Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200">
                <div className="p-6 border-b border-slate-100">
                    <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                        <Package className="w-6 h-6" />
                        FlowMaster
                    </h1>
                    <p className="text-xs text-slate-500 mt-1">Order to Delivery System</p>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                    {WORKFLOW_STEPS.map((step, index) => {
                        const Icon = stepIcons[step.id];
                        const isActive = index === currentStepIndex;
                        const isCompleted = index < currentStepIndex;

                        return (
                            <button
                                key={step.id}
                                onClick={() => goToStep(index)} // For demo purposes, allow jumping
                                className={clsx(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                    isActive ? "bg-primary/10 text-primary shadow-sm" : "text-slate-600 hover:bg-slate-50",
                                    isCompleted ? "text-slate-400" : ""
                                )}
                            >
                                <div className={clsx(
                                    "w-2 h-2 rounded-full",
                                    isActive ? "bg-primary" : (isCompleted ? "bg-success" : "bg-slate-300")
                                )} />
                                <Icon className={clsx("w-5 h-5", isActive ? "text-primary" : "text-slate-400")} />
                                {step.label}
                            </button>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-500">
                        <p className="font-semibold text-slate-700">System Status</p>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                            Online
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full bg-white z-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Package className="w-6 h-6 text-primary" />
                    <span className="font-bold text-slate-800">FlowMaster</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 top-14 bg-white z-40 p-4 md:hidden overflow-y-auto"
                    >
                        <nav className="space-y-2">
                            {WORKFLOW_STEPS.map((step, index) => {
                                const Icon = stepIcons[step.id];
                                const isActive = index === currentStepIndex;
                                return (
                                    <button
                                        key={step.id}
                                        onClick={() => {
                                            goToStep(index);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={clsx(
                                            "w-full flex items-center gap-4 px-4 py-4 rounded-xl text-base font-medium transition-colors",
                                            isActive ? "bg-primary/10 text-primary" : "bg-slate-50 text-slate-600"
                                        )}
                                    >
                                        <Icon className="w-6 h-6" />
                                        {step.label}
                                    </button>
                                )
                            })}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 flex flex-col pt-16 md:pt-0 overflow-hidden relative">
                <header className="hidden md:flex h-16 bg-white border-b border-slate-100 px-8 items-center justify-between z-10">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
                    <img
                        src={logo}
                        alt="Logo"
                        className="h-14 w-14 object-contain"
                    />
                    {WORKFLOW_STEPS[currentStepIndex].label} Dashboard
                    </h2>

                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs ring-2 ring-white shadow-sm">
                            AD
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50">
                    <div className="max-w-5xl mx-auto h-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStepIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="h-full"
                            >
                                {children}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
}
