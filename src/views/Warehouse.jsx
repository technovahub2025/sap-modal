import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { Package, Truck, CheckSquare, List } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WarehouseView() {
    const { advanceStep } = useWorkflow();
    const [step, setStep] = useState(0); // 0: Receipt, 1: Store, 2: Pick/Pack

    const handleReceipt = () => {
        setStep(1);
    };

    const handleStore = () => {
        setTimeout(() => setStep(2), 1000);
    };

    const handlePack = () => {
        setTimeout(advanceStep, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Warehouse Operations</h2>
                <p className="text-slate-500">Inbound Receipt & Outbound Fulfillment</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Step 1: Goods Receipt */}
                <Card className={`relative transition-all duration-300 ${step >= 0 ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="absolute top-4 right-4">
                        {step > 0 && <Badge variant="success">Completed</Badge>}
                    </div>
                    <div className="p-4 bg-blue-50 text-blue-700 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                        <List className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">1. Goods Receipt</h3>
                    <p className="text-sm text-slate-500 mb-6">Record incoming goods from Production into SAP ERP.</p>
                    {step === 0 ? (
                        <Button onClick={handleReceipt} className="w-full">Confirm Receipt</Button>
                    ) : (
                        <div className="text-center text-green-600 font-medium text-sm flex items-center justify-center gap-2">
                            <CheckSquare className="w-4 h-4" /> Recorded
                        </div>
                    )}
                </Card>

                {/* Step 2: Storage */}
                <Card className={`relative transition-all duration-300 ${step >= 1 ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="absolute top-4 right-4">
                        {step > 1 && <Badge variant="success">Stored</Badge>}
                    </div>
                    <div className="p-4 bg-orange-50 text-orange-700 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                        <Package className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">2. Putaway</h3>
                    <p className="text-sm text-slate-500 mb-6">Move goods to designated storage bin A-14.</p>
                    {step === 1 ? (
                        <Button onClick={handleStore} className="w-full" variant="secondary">Store Goods</Button>
                    ) : step > 1 ? (
                        <div className="text-center text-green-600 font-medium text-sm flex items-center justify-center gap-2">
                            <CheckSquare className="w-4 h-4" /> In Bin A-14
                        </div>
                    ) : <Button disabled className="w-full bg-slate-100 text-slate-400">Waiting...</Button>}
                </Card>

                {/* Step 3: Pick & Pack */}
                <Card className={`relative transition-all duration-300 ${step >= 2 ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="p-4 bg-purple-50 text-purple-700 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                        <Truck className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">3. Pick & Pack</h3>
                    <p className="text-sm text-slate-500 mb-6">Prepare goods for delivery to customer.</p>
                    {step === 2 ? (
                        <Button onClick={handlePack} className="w-full" variant="primary">Pack for Delivery</Button>
                    ) : <Button disabled className="w-full bg-slate-100 text-slate-400">Waiting...</Button>}
                </Card>
            </div>

            <Card className="p-8 bg-white max-w-2xl mx-auto">
                <h3 className="font-bold text-lg text-slate-800 mb-6">Manual Stock Entry</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">SKU / Item Code</label>
                            <input type="text" defaultValue="RAW-ST-001" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Bin Location</label>
                            <input type="text" defaultValue="A-14-02" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Quantity Received</label>
                            <input type="number" defaultValue="500" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Handler ID</label>
                            <input type="text" placeholder="e.g. WH-USER-09" className="w-full text-slate-900 border-slate-200 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div className="flex justify-end mt-2">
                        <Button variant="secondary">Update Inventory</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
