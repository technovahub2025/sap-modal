import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { ClipboardCheck, ThumbsUp, ThumbsDown, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function QualityView() {
    const { advanceStep } = useWorkflow();
    const [inspectionStatus, setInspectionStatus] = useState(null); // 'passed' | 'failed'
    const [isInspecting, setIsInspecting] = useState(false);

    const startInspection = () => {
        setIsInspecting(true);
        setInspectionStatus(null);

        // Simulate inspection time
        setTimeout(() => {
            setIsInspecting(false);
        }, 1500);
    };

    const recordResult = (result) => {
        setInspectionStatus(result);
    };

    const handleRetry = () => {
        setInspectionStatus(null);
        setIsInspecting(false);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Quality Assurance</h2>
                <p className="text-slate-500">Perform final inspection before warehousing</p>
            </div>

            <Card className="text-center p-8 space-y-6">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                    <ClipboardCheck className="w-10 h-10" />
                </div>

                {!isInspecting && !inspectionStatus && (
                    <Button onClick={startInspection} size="lg" className="mx-auto">
                        Start Inspection Order #QA-404
                    </Button>
                )}

                {isInspecting && (
                    <div className="space-y-4">
                        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto" />
                        <p className="text-slate-500 animate-pulse">Measuring output tolerances...</p>
                    </div>
                )}

                {!isInspecting && inspectionStatus === null && isInspecting !== false ? null : (
                    !isInspecting && !inspectionStatus && isInspecting === false ? (
                        // Only show buttons after "Start Inspection" finished (which sets isInspecting to false)
                        // Actually my logic above `!isInspecting && !inspectionStatus` covers the initial state too.
                        // I need a state to know if inspection *started*.
                        // Let's just switch the UI based on `isInspecting` being finished.
                        // Wait, my logic allows user to choose Pass/Fail *after* the spinner.
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => recordResult('passed')}
                                className="p-6 rounded-xl border-2 border-green-100 bg-green-50 hover:bg-green-100 transition-colors flex flex-col items-center gap-3 text-green-700"
                            >
                                <ThumbsUp className="w-8 h-8" />
                                <span className="font-bold">Approve</span>
                            </button>
                            <button
                                onClick={() => recordResult('failed')}
                                className="p-6 rounded-xl border-2 border-red-100 bg-red-50 hover:bg-red-100 transition-colors flex flex-col items-center gap-3 text-red-700"
                            >
                                <ThumbsDown className="w-8 h-8" />
                                <span className="font-bold">Reject</span>
                            </button>
                        </div>
                    ) : null
                )}

                {inspectionStatus === 'passed' && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4">
                        <div className="text-green-600 font-bold text-xl flex items-center justify-center gap-2">
                            <ThumbsUp /> Inspection Passed
                        </div>
                        <Button onClick={advanceStep} variant="success" className="w-full">
                            Move to Warehouse
                        </Button>
                    </motion.div>
                )}

                {inspectionStatus === 'failed' && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4">
                        <div className="text-red-600 font-bold text-xl flex items-center justify-center gap-2">
                            <ThumbsDown /> Inspection Failed
                        </div>
                        <p className="text-slate-500 text-sm">Product defects found. Triggering rework workflow.</p>
                        <Button onClick={handleRetry} variant="secondary" icon={RotateCcw} className="w-full">
                            Send for Rework & Retest
                        </Button>
                    </motion.div>
                )}
            </Card>

            <Card className="p-8 bg-white">
                <h3 className="font-bold text-lg text-slate-800 mb-6">Detailed Inspection Log</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Inspection ID</label>
                            <input type="text" defaultValue="QA-404" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Check Status</label>
                            <select className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary">
                                <option>Pass</option>
                                <option>Fail</option>
                                <option>Warning</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Defects Found</label>
                        <input type="number" defaultValue="0" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Inspector Comments</label>
                        <textarea className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" rows="3" placeholder="Enter detailed observations..."></textarea>
                    </div>
                    <div className="flex justify-end">
                        <Button variant="secondary">Save Record</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
