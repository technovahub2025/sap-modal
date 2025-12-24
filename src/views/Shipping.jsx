import React, { useState, useEffect } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { Truck, MapPin, PackageCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ShippingView() {
    const { advanceStep } = useWorkflow();
    const [status, setStatus] = useState('preparing'); // preparing, transit, delivered

    useEffect(() => {
        const timer1 = setTimeout(() => setStatus('transit'), 2000);
        const timer2 = setTimeout(() => setStatus('delivered'), 6000);
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Logistics & Shipping</h2>
                <p className="text-slate-500">Dispatching goods to customer location</p>
            </div>

            <Card className="min-h-[400px] flex flex-col items-center justify-center space-y-8 relative overflow-hidden">



                <div className="relative z-10 w-full max-w-lg">
                    <div className="flex justify-between items-center mb-8 px-4">
                        <div className="flex flex-col items-center">
                            <div className={`w-4 h-4 rounded-full ${status === 'preparing' ? 'bg-primary animate-pulse' : 'bg-primary'}`} />
                            <span className="text-xs font-bold text-slate-600 mt-2">Warehouse</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-4 h-4 rounded-full ${status === 'transit' ? 'bg-primary animate-pulse' : (status === 'delivered' ? 'bg-primary' : 'bg-slate-200')}`} />
                            <span className="text-xs font-bold text-slate-600 mt-2">In Transit</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-4 h-4 rounded-full ${status === 'delivered' ? 'bg-green-500' : 'bg-slate-200'}`} />
                            <span className="text-xs font-bold text-slate-600 mt-2">Customer</span>
                        </div>
                    </div>

                    {/* Progress Line */}
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden relative mb-16 mx-4">
                        <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: status === 'preparing' ? '10%' : (status === 'transit' ? '60%' : '100%') }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="h-full bg-primary"
                        />
                        {/* Truck Icon following the line */}
                        <motion.div
                            initial={{ left: '0%' }}
                            animate={{ left: status === 'preparing' ? '10%' : (status === 'transit' ? '60%' : '100%') }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="absolute top-1/2 -translate-y-1/2 -ml-4"
                        >
                            <div className="p-2 bg-white rounded-full shadow-lg border border-slate-100">
                                <Truck className="w-6 h-6 text-primary" />
                            </div>
                        </motion.div>
                    </div>

                    <div className="text-center space-y-4">
                        {status === 'preparing' && (
                            <p className="text-lg font-medium text-slate-700 animate-pulse">Scanning package...</p>
                        )}
                        {status === 'transit' && (
                            <p className="text-lg font-medium text-blue-600 animate-pulse">En route to destination...</p>
                        )}
                        {status === 'delivered' && (
                            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-6">
                                <div className="flex items-center justify-center gap-2 text-green-600 font-bold text-2xl">
                                    <PackageCheck className="w-8 h-8" />
                                    Delivered
                                </div>
                                <Button onClick={advanceStep} variant="primary" className="mx-auto">
                                    Initiate Billing
                                </Button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </Card>

            <Card className="p-8 bg-white max-w-2xl mx-auto">
                <h3 className="font-bold text-lg text-slate-800 mb-6">Dispatch Details Log</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Carrier Name</label>
                            <select className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary">
                                <option>FedEx Logistics</option>
                                <option>DHL Express</option>
                                <option>UPS Freight</option>
                                <option>Internal Fleet</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tracking Number</label>
                            <input type="text" defaultValue="TRK-99887766" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Vehicle Number</label>
                            <input type="text" defaultValue="V-2024-X" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Driver Name</label>
                            <input type="text" placeholder="Driver Name" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div className="flex justify-end mt-2">
                        <Button variant="secondary">Generate Manifest</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
