import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { CreditCard, CheckCircle, FileText, Printer } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BillingView() {
    const { order, goToStep } = useWorkflow();
    const [paid, setPaid] = useState(false);

    const processPayment = () => {
        setTimeout(() => {
            setPaid(true);
        }, 1500);
    };

    const finish = () => {
        // Optional: Reset workflow or go back to start
        window.location.reload();
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Billing & Payment</h2>
                <p className="text-slate-500">Generate Invoice & Collect Final Payment Status</p>
            </div>

            <Card className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <FileText className="w-6 h-6 text-slate-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Invoice #INV-2024-001</h3>
                            <p className="text-xs text-slate-400">Date: {new Date().toLocaleDateString()}</p>
                        </div>
                    </div>
                    <Badge variant={paid ? "success" : "warning"}>{paid ? "PAID" : "PENDING"}</Badge>
                </div>

                <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-slate-500">Customer Order</span>
                        <span className="font-medium text-slate-900">{order?.id || 'ORD-MISSING'}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500">Shipping</span>
                        <span className="font-medium text-slate-900">Free</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t border-slate-100 pt-3">
                        <span className="text-slate-800">Total Due</span>
                        <span className="text-primary">${order?.total?.toFixed(2) || '0.00'}</span>
                    </div>
                </div>

                {!paid ? (
                    <Button onClick={processPayment} className="w-full" size="lg" icon={CreditCard}>
                        Verify Customer Payment
                    </Button>
                ) : (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <div className="p-4 bg-green-50 text-green-700 rounded-xl flex items-center gap-3 border border-green-100">
                            <CheckCircle className="w-6 h-6" />
                            <div>
                                <p className="font-bold">Payment Verified</p>
                                <p className="text-xs">Transaction ID: TXN-{Math.floor(Math.random() * 1000000)}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="secondary" className="flex-1" icon={Printer}>
                                Print Invoice
                            </Button>
                            <Button onClick={finish} variant="primary" className="flex-1">
                                Finish Workflow
                            </Button>
                        </div>
                    </motion.div>
                )}
            </Card>
        </div>
    );
}
