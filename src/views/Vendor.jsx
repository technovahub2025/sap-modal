import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { Truck, PackagePlus, ArrowLeft } from 'lucide-react';

export default function VendorView() {
    const { setInventoryStatus, goToStep } = useWorkflow();
    const [status, setStatus] = useState('idle'); // idle, requesting, delivering, received

    const requestMaterials = () => {
        setStatus('requesting');
        setTimeout(() => {
            setStatus('delivering');
            setTimeout(() => {
                setStatus('received');
                setInventoryStatus('available');
            }, 3000); // 3 seconds delivery time
        }, 1500);
    };

    const backToProduction = () => {
        // Production is index 3
        goToStep(3);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Vendor Portal</h2>
                <p className="text-slate-500">External Material Procurement</p>
            </div>

            <Card className="space-y-6">
                {status === 'idle' && (
                    <div className="text-center space-y-6">
                        <div className="p-6 bg-red-50 text-red-600 rounded-full w-24 h-24 flex items-center justify-center mx-auto">
                            <PackagePlus className="w-12 h-12" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Urgent Material Request</h3>
                        <p className="text-slate-500">Production has stalled due to missing logic boards.</p>
                        <Button onClick={requestMaterials} variant="danger" className="w-full" size="lg">
                            Request Emergency Restock
                        </Button>
                    </div>
                )}

                {(status === 'requesting' || status === 'delivering') && (
                    <div className="text-center space-y-6 py-8">
                        <div className="animate-bounce p-4 bg-orange-100 text-orange-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
                            <Truck className="w-10 h-10" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                {status === 'requesting' ? 'Processing Request...' : 'Materials En Route'}
                            </h3>
                            <p className="text-slate-500 text-sm mt-2">Vendor: Acme Supplies Ltd.</p>
                        </div>
                    </div>
                )}

                {status === 'received' && (
                    <div className="text-center space-y-6">
                        <div className="p-6 bg-green-50 text-green-600 rounded-full w-24 h-24 flex items-center justify-center mx-auto">
                            <PackagePlus className="w-12 h-12" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Restock Complete</h3>
                        <p className="text-slate-500">Materials have been delivered to the warehouse.</p>
                        <Button onClick={backToProduction} variant="primary" className="w-full" icon={ArrowLeft}>
                            Return to Production
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
