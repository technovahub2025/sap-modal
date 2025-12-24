import React, { useEffect, useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { FileCheck, ArrowRight, Loader2 } from 'lucide-react';

export default function SalesView() {
    const { order, updateSalesOrder, advanceStep } = useWorkflow();
    const [isLoading, setIsLoading] = useState(false);
    const [isCreated, setIsCreated] = useState(false);

    useEffect(() => {
        // Auto-trigger simulation if needed, but let's make it manual for interaction
    }, []);

    const createSalesOrder = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsCreated(true);
            updateSalesOrder({
                soId: `SO-${order.id.split('-')[1]}`,
                status: 'Created',
                erpTimestamp: new Date().toISOString()
            });
        }, 2000);
    };

    // if (!order) return <div className="text-center p-10 text-slate-500">No active customer order found. Go back to Customer step.</div>;

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Sales Department</h2>
                <p className="text-slate-500">Process incoming customer orders into SAP ERP System</p>
            </div>

            <Card className="border-l-4 border-l-primary/50">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Incoming Order Request</h3>
                        <p className="text-sm text-slate-500">From Customer Portal</p>
                    </div>
                    <Badge variant="primary">New Request</Badge>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg space-y-2 mb-6 font-mono text-sm">
                    <div className="flex justify-between">
                        <span className="text-slate-500">Order ID:</span>
                        {/* <span className="font-medium text-slate-900">{order.id}</span> */}
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500">Items:</span>
                        {/* <span className="font-medium text-slate-900">{order.items.length} items</span> */}
                        <span className="font-medium text-slate-900">54 items</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500">Total Value:</span>
                        {/* <span className="font-medium text-slate-900">${order.total.toFixed(2)}</span> */}
                        <span className="font-medium text-slate-900">500</span>
                    </div>
                </div>

                {!isCreated ? (
                    <Button onClick={createSalesOrder} disabled={isLoading} className="w-full" icon={isLoading ? Loader2 : FileCheck}>
                        {isLoading ? "Communicating with SAP ERP..." : "Create Sales Order in SAP"}
                    </Button>
                ) : (
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg">
                            <FileCheck className="w-5 h-5" />
                            {/* <span className="font-medium">Sales Order SO-{order.id.split('-')[1]} created successfully in SAP.</span> */}
                            <span className="font-medium">Sales Order SO-created successfully in SAP.</span>
                        </div>
                        <Button onClick={advanceStep} variant="success" className="w-full" icon={ArrowRight}>
                            Send to Planning
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
