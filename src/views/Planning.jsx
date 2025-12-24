import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import {
    BarChart, Search, CheckCircle, ArrowRight,
    Activity, Users, DollarSign, Truck, PieChart, TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import PlanningDashboard from '../components/PlanningDashboard';

const MetricCard = ({ title, value, subtext, icon: Icon, color, trend }) => (
    <Card className="p-4 flex items-start justify-between hover:shadow-md transition-shadow">
        <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
            <h4 className="text-2xl font-bold text-slate-800">{value}</h4>
            {subtext && <p className={`text-xs mt-1 ${trend === 'up' ? 'text-green-600' : 'text-slate-400'}`}>{subtext}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-5 h-5 text-white" />
        </div>
    </Card>
);

const ProgressBar = ({ label, value, max, color = "bg-primary" }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-xs font-medium text-slate-600">
            <span>{label}</span>
            <span>{Math.round((value / max) * 100)}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(value / max) * 100}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`h-full rounded-full ${color}`}
            />
        </div>
    </div>
);

export default function PlanningView() {
    const { salesOrder, advanceStep } = useWorkflow();
    const [checking, setChecking] = useState(false);
    const [demandFound, setDemandFound] = useState(null);

    const checkDemand = () => {
        setChecking(true);
        setTimeout(() => {
            setChecking(false);
            setDemandFound(true);
        }, 2000);
    };

    // if (!salesOrder) return (
    //     <div className="flex flex-col items-center justify-center p-10 text-slate-500 h-[60vh]">
    //         <BarChart className="w-16 h-16 mb-4 opacity-20" />
    //         <h2 className="text-xl font-semibold">Waiting for Sales Order...</h2>
    //         <p>Please complete the Sales step first.</p>
    //     </div>
    // );

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-slate-800">Strategic Planning Dashboard</h2>
                    <p className="text-slate-500">Real-time Operational Metrics & Demand Forecasting</p>
                </div>
                <div className="text-right">
                    <Badge variant="primary">Q4 2024</Badge>
                    <p className="text-xs text-slate-400 mt-1">Last updated: Just now</p>
                </div>
            </header>

            {/* High-Level KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Machine Capacity"
                    value="87%"
                    subtext="+2.4% vs last week"
                    icon={Activity}
                    color="bg-blue-500"
                    trend="up"
                />
                <MetricCard
                    title="Manpower"
                    value="142"
                    subtext="12 Active Shifts"
                    icon={Users}
                    color="bg-purple-500"
                />
                <MetricCard
                    title="Q4 Budget"
                    value="$1.2M"
                    subtext="65% Utilized"
                    icon={DollarSign}
                    color="bg-emerald-500"
                />
                <MetricCard
                    title="On-Time Shipping"
                    value="98.2%"
                    subtext="Target: 99%"
                    icon={Truck}
                    color="bg-orange-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Action Area: Demand Planning */}
                <Card className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-3 mb-2 border-b border-slate-100 pb-4">
                        <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                            <PieChart className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Demand & Production Planning</h3>
                            <p className="text-xs text-slate-500">SAP APO Module Integration</p>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-slate-600 font-medium">Incoming Request</span>
                                {/* <span className="text-slate-900 font-bold bg-white px-3 py-1 rounded shadow-sm">SO-{salesOrder.soId}</span> */}
                                <span className="text-slate-900 font-bold bg-white px-3 py-1 rounded shadow-sm">SO-</span>
                            </div>

                            {/* Analysis Visualization */}
                            <div className="h-4 bg-slate-200 rounded-full overflow-hidden mb-2">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: checking ? "100%" : (demandFound ? "100%" : "0%") }}
                                    transition={{ duration: 2 }}
                                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                                />
                            </div>
                            <div className="flex justify-between text-xs text-slate-400 font-mono">
                                <span>INIT</span>
                                <span>ANALYSIS</span>
                                <span>APPROVAL</span>
                            </div>
                        </div>
                    </div>

                    {!demandFound ? (
                        <Button onClick={checkDemand} disabled={checking} className="w-full h-12 text-lg" icon={Search}>
                            {checking ? "Analyzing Database..." : "Execute Demand Analysis"}
                        </Button>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                        >
                            <div className="flex items-center gap-4 p-4 bg-green-50 text-green-700 rounded-xl border border-green-100">
                                <div className="bg-white p-2 rounded-full shadow-sm">
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-bold">Production Approved</p>
                                    <p className="text-xs opacity-80">Resources allocated. Ready for scheduling.</p>
                                </div>
                            </div>
                            <Button onClick={advanceStep} className="w-full h-12 text-lg shadow-green-200 shadow-xl" variant="success" icon={ArrowRight}>
                                Release to Production
                            </Button>
                        </motion.div>
                    )}
                </Card>

                {/* Side Stats Column */}
                <div className="space-y-4">
                    <Card title="Resource Allocation" className="space-y-6">
                        <h3 className="font-bold text-slate-700">Budget Utilization</h3>
                        <div className="space-y-4">
                            <ProgressBar label="Manufacturing" value={75} max={100} color="bg-blue-500" />
                            <ProgressBar label="Logistics" value={45} max={100} color="bg-orange-500" />
                            <ProgressBar label="R&D" value={90} max={100} color="bg-purple-500" />
                        </div>
                    </Card>

                    <Card className="bg-slate-900 text-white space-y-4">
                        <div className="flex items-center gap-2 text-slate-300 border-b border-slate-800 pb-2">
                            <TrendingUp className="w-4 h-4" />
                            <span className="font-semibold text-sm">Live System Logs</span>
                        </div>
                        <div className="text-xs font-mono space-y-2 text-slate-400 h-48 overflow-y-auto custom-scrollbar">
                            <p className="text-slate-500">--- System Initialized ---</p>
                            <p> Connecting to APO Server...</p>
                            <p className="text-green-500">Connection Established (14ms)</p>
                            <p>Fetching capacity plans...</p>
                            <p> Syncing warehouse data...</p>
                            {/* <p> Received Sales Order {salesOrder.soId}</p> */}
                            <p> Received Sales Order </p>
                            {checking && (
                                <>
                                    <p className="animate-pulse"> Running forecasting model v2.1...</p>
                                    <p className="animate-pulse">Verifying raw material index...</p>
                                </>
                            )}
                            {demandFound && (
                                <>
                                    <p className="text-green-400"> Demand confirmed ( Threshold)</p>
                                    <p className="text-green-400"> Production Route: STANDARD</p>
                                    <p className="text-blue-400"> Output generated.</p>
                                </>
                            )}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Detailed Dashboard */}
            <PlanningDashboard />
        </div>
    );
}

