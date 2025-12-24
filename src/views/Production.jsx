import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { Settings, Box, AlertTriangle, ArrowRight, Play, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductionView() {
    const { advanceStep, setProductionOrder, inventoryStatus, setInventoryStatus, goToStep } = useWorkflow();
    const [status, setStatus] = useState('idle'); // idle, checking, success, failure, manufacturing
    const [progress, setProgress] = useState(0);

    const startProductionCheck = () => {
        setStatus('checking');
        setTimeout(() => {
            // Simple toggle for demo: 80% chance available, or user could toggle via a debug switch. 
            // For now, let's just make it available unless we add a UI toggle.
            // Let's create a "Simulate Out of Stock" button for the user to try that path.
            if (inventoryStatus === 'out_of_stock') {
                setStatus('failure');
            } else {
                setStatus('success');
                setProductionOrder({ id: 'PO-9988' });
            }
        }, 1500);
    };

    const startManufacturing = () => {
        setStatus('manufacturing');
        let p = 0;
        const interval = setInterval(() => {
            p += 10;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(advanceStep, 500);
            }
        }, 300);
    };

    const handleVendorRequest = () => {
        // Navigate to Vendor step
        // We need to find the index of vendor step
        goToStep(8); // Index 8 is Vendor based on the array in Context
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-slate-800">Production Floor</h2>
                    <p className="text-slate-500">Manage Production Orders and Manufacturing Execution</p>
                </div>

                {/* Debug Tool for User Interaction */}
                <div className="bg-slate-100 p-2 rounded-lg flex items-center gap-2 text-xs">
                    <span>Simulate:</span>
                    <button
                        onClick={() => setInventoryStatus('available')}
                        className={`px-2 py-1 rounded ${inventoryStatus === 'available' ? 'bg-green-500 text-white' : 'bg-white'}`}
                    >
                        Stock Available
                    </button>
                    <button
                        onClick={() => setInventoryStatus('out_of_stock')}
                        className={`px-2 py-1 rounded ${inventoryStatus === 'out_of_stock' ? 'bg-red-500 text-white' : 'bg-white'}`}
                    >
                        Out of Stock
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
                            <Settings className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-lg text-slate-800">Production Control</h3>
                    </div>

                    {status === 'idle' && (
                        <div className="space-y-4">
                            <div className="p-4 bg-slate-50 rounded-lg text-sm text-slate-600">
                                Ready to process Sales Order demand. Check raw material availability to proceed.
                            </div>
                            <Button onClick={startProductionCheck} className="w-full" icon={Play}>
                                Create Production Order & Check Materials
                            </Button>
                        </div>
                    )}

                    {status === 'checking' && (
                        <div className="text-center py-8">
                            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                            <p className="text-slate-500">Checking Warehouse Inventory...</p>
                        </div>
                    )}

                    {status === 'success' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                            <div className="flex items-center gap-3 p-4 bg-green-50 text-green-700 rounded-xl border border-green-100">
                                <Check className="w-5 h-5" />
                                <span className="font-semibold">Raw Materials Available</span>
                            </div>
                            <Button onClick={startManufacturing} className="w-full" variant="success" icon={Settings}>
                                Start Manufacturing
                            </Button>
                        </motion.div>
                    )}

                    {status === 'failure' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                            <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100">
                                <AlertTriangle className="w-5 h-5" />
                                <div>
                                    <span className="font-semibold block">Raw Materials Unavailable</span>
                                    <span className="text-xs">Missing: High-Grade Steel (200kg)</span>
                                </div>
                            </div>
                            <Button onClick={handleVendorRequest} className="w-full" variant="danger" icon={ArrowRight}>
                                Notify Vendor
                            </Button>
                        </motion.div>
                    )}

                    {status === 'manufacturing' && (
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm font-medium text-slate-700">
                                <span>Manufacturing Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="text-center text-xs text-slate-400 animate-pulse">Assembling components...</p>
                        </div>
                    )}
                </Card>

                <div className="space-y-6">
                    <Card title="Production Log" className="bg-white">
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Batch Number</label>
                                <input type="text" defaultValue="BN-2024-889" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Production Line</label>
                                <select className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary">
                                    <option>Line A - Assembly</option>
                                    <option>Line B - Testing</option>
                                    <option>Line C - Packaging</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                                    <input type="number" defaultValue="100" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Supervisor</label>
                                    <input type="text" placeholder="Name" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                                <textarea className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" rows="3"></textarea>
                            </div>
                            <Button className="w-full" variant="secondary">Submit Log</Button>
                        </form>
                    </Card>

                    <Card title="Resource Monitor" className="bg-slate-50 border-dashed">
                        <h3 className="font-bold text-slate-700 mb-4">Material Status</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-slate-200">
                                <span className="text-slate-600 flex items-center gap-2"><Box className="w-4 h-4" /> Widget Core</span>
                                <Badge variant="success">Available</Badge>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-slate-200">
                                <span className="text-slate-600 flex items-center gap-2"><Box className="w-4 h-4" /> Logic Board</span>
                                <Badge variant="success">Available</Badge>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-slate-200">
                                <span className="text-slate-600 flex items-center gap-2"><Box className="w-4 h-4" /> Steel Frame</span>
                                <Badge variant={inventoryStatus === 'available' ? 'success' : 'danger'}>
                                    {inventoryStatus === 'available' ? 'Available' : 'Out of Stock'}
                                </Badge>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
