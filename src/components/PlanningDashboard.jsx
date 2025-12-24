import React, { useState } from 'react';
import { Card, Badge, Button } from './ui';
import {
    Cpu, Users, Wallet, Truck, Package,
    AlertCircle, CheckCircle, Clock, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

// Dummy Data
const MACHINE_DATA = [
    { id: 'M-101', name: 'CNC Milling Unit A', status: 'Running', efficiency: 92, lastMaint: '2024-10-15' },
    { id: 'M-102', name: 'CNC Milling Unit B', status: 'Idle', efficiency: 0, lastMaint: '2024-11-01' },
    { id: 'M-201', name: 'Lathe Station X', status: 'Running', efficiency: 88, lastMaint: '2024-09-20' },
    { id: 'M-305', name: 'Assembly Bot Alpha', status: 'Maintenance', efficiency: 0, lastMaint: 'Now' },
    { id: 'M-306', name: 'Assembly Bot Beta', status: 'Running', efficiency: 95, lastMaint: '2024-10-30' },
];

const MANPOWER_DATA = [
    { shift: 'Morning (06:00 - 14:00)', active: 45, absent: 2, supervisor: 'J. Smith' },
    { shift: 'Afternoon (14:00 - 22:00)', active: 42, absent: 0, supervisor: 'M. Garcia' },
    { shift: 'Night (22:00 - 06:00)', active: 30, absent: 5, supervisor: 'A. Patel' },
];

const BUDGET_DATA = [
    { category: 'Raw Materials', allocated: 500000, used: 320000, pending: 45000 },
    { category: 'Maintenance', allocated: 150000, used: 90000, pending: 15000 },
    { category: 'Logistics', allocated: 200000, used: 145000, pending: 20000 },
    { category: 'Labor', allocated: 350000, used: 280000, pending: 0 },
];

const SHIPPING_DATA = [
    { id: 'SH-2024-001', dest: 'New York, NY', status: 'In Transit', eta: '2 hrs' },
    { id: 'SH-2024-002', dest: 'London, UK', status: 'Customs', eta: '2 days' },
    { id: 'SH-2024-003', dest: 'Tokyo, JP', status: 'Scheduled', eta: '5 days' },
];

const DISPATCH_DATA = [
    { id: 'DP-885', order: 'SO-1024', items: 150, priority: 'High', ready: true },
    { id: 'DP-886', order: 'SO-1025', items: 50, priority: 'Medium', ready: true },
    { id: 'DP-887', order: 'SO-1027', items: 200, priority: 'Low', ready: false },
];

const TabButton = ({ active, onClick, icon: Icon, label }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 
        ${active
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
    >
        <Icon className="w-4 h-4" />
        {label}
    </button>
);

const StatusBadge = ({ status }) => {
    const styles = {
        Running: 'bg-green-100 text-green-700',
        Idle: 'bg-amber-100 text-amber-700',
        Maintenance: 'bg-red-100 text-red-700',
        'In Transit': 'bg-blue-100 text-blue-700',
        Customs: 'bg-indigo-100 text-indigo-700',
        Scheduled: 'bg-slate-100 text-slate-600',
        High: 'bg-red-50 text-red-600 border border-red-100',
        Medium: 'bg-orange-50 text-orange-600 border border-orange-100',
        Low: 'bg-green-50 text-green-600 border border-green-100',
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || 'bg-slate-100 text-slate-600'}`}>
            {status}
        </span>
    );
};

export default function PlanningDashboard() {
    const [activeTab, setActiveTab] = useState('machines');

    return (
        <Card className="overflow-hidden">
            <div className="border-b border-slate-100 flex overflow-x-auto">
                <TabButton
                    active={activeTab === 'machines'}
                    onClick={() => setActiveTab('machines')}
                    icon={Cpu}
                    label="Machine Status"
                />
                <TabButton
                    active={activeTab === 'manpower'}
                    onClick={() => setActiveTab('manpower')}
                    icon={Users}
                    label="Manpower"
                />
                <TabButton
                    active={activeTab === 'budget'}
                    onClick={() => setActiveTab('budget')}
                    icon={Wallet}
                    label="Budget Plan"
                />
                <TabButton
                    active={activeTab === 'logistics'}
                    onClick={() => setActiveTab('logistics')}
                    icon={Truck}
                    label="Shipping & Dispatch"
                />
            </div>

            <div className="p-6 bg-slate-50/50 min-h-[300px]">
                {activeTab === 'machines' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-slate-800">Shop Floor Machines</h3>
                            <Button size="sm" variant="outline" icon={AlertCircle}>Report Issue</Button>
                        </div>
                        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                                    <tr>
                                        <th className="px-4 py-3">Machine ID</th>
                                        <th className="px-4 py-3">Name</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Efficiency</th>
                                        <th className="px-4 py-3">Last Maintenance</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {MACHINE_DATA.map(m => (
                                        <tr key={m.id} className="hover:bg-slate-50/50">
                                            <td className="px-4 py-3 font-mono text-slate-600">{m.id}</td>
                                            <td className="px-4 py-3 font-medium text-slate-800">{m.name}</td>
                                            <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full ${m.efficiency > 90 ? 'bg-green-500' : m.efficiency > 70 ? 'bg-orange-500' : 'bg-red-500'}`}
                                                            style={{ width: `${m.efficiency}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-xs text-slate-500">{m.efficiency}%</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500">{m.lastMaint}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'manpower' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        <h3 className="font-bold text-slate-800 mb-4">Shift Overview</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {MANPOWER_DATA.map((shift, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                    <h4 className="font-semibold text-slate-800 mb-2">{shift.shift}</h4>
                                    <div className="flex items-center justify-between text-sm text-slate-600 mb-4">
                                        <span>Supervisor:</span>
                                        <span className="font-medium">{shift.supervisor}</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-green-600 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Active: {shift.active}</span>
                                            <span className="text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Absent: {shift.absent}</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-blue-500"
                                                style={{ width: `${(shift.active / (shift.active + shift.absent)) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'budget' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-slate-800">Q4 Budget Utilization</h3>
                            <div className="text-right">
                                <span className="text-2xl font-bold text-slate-800">$1.2M</span>
                                <span className="text-xs text-slate-500 block">Total Budget</span>
                            </div>
                        </div>
                        <div className="grid gap-4">
                            {BUDGET_DATA.map((item, i) => (
                                <div key={i} className="bg-white p-4 rounded-lg border border-slate-100 flex items-center justify-between">
                                    <div className="w-1/4">
                                        <p className="font-medium text-slate-800">{item.category}</p>
                                        <p className="text-xs text-slate-500">Allocated: ${item.allocated.toLocaleString()}</p>
                                    </div>
                                    <div className="flex-1 px-8">
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-500">Used: ${item.used.toLocaleString()}</span>
                                            <span className="text-slate-500">{Math.round((item.used / item.allocated) * 100)}%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-emerald-500"
                                                style={{ width: `${(item.used / item.allocated) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                    <div className="text-right w-1/5">
                                        <p className="font-bold text-slate-700">${(item.allocated - item.used).toLocaleString()}</p>
                                        <p className="text-xs text-slate-400">Remaining</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'logistics' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Shipping */}
                        <div className="space-y-3">
                            <h4 className="font-bold text-slate-700 flex items-center gap-2">
                                <Truck className="w-4 h-4 text-blue-500" /> Active Shipments
                            </h4>
                            <div className="space-y-2">
                                {SHIPPING_DATA.map(ship => (
                                    <div key={ship.id} className="bg-white p-3 rounded border border-slate-200 hover:shadow-sm transition-shadow">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-mono text-xs font-medium text-slate-500">{ship.id}</span>
                                            <StatusBadge status={ship.status} />
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <div className="font-medium text-slate-800">{ship.dest}</div>
                                            <div className="text-slate-500 flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {ship.eta}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dispatch */}
                        <div className="space-y-3">
                            <h4 className="font-bold text-slate-700 flex items-center gap-2">
                                <Package className="w-4 h-4 text-orange-500" /> Dispatch Queue
                            </h4>
                            <div className="space-y-2">
                                {DISPATCH_DATA.map(disp => (
                                    <div key={disp.id} className="bg-white p-3 rounded border border-slate-200 hover:shadow-sm transition-shadow">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="font-bold text-slate-700">{disp.order}</span>
                                            <StatusBadge status={disp.priority} />
                                        </div>
                                        <div className="flex justify-between items-center text-sm mt-2">
                                            <span className="text-slate-500">{disp.items} Items</span>
                                            {disp.ready ? (
                                                <Button size="sm" variant="ghost" className="h-6 text-xs text-green-600 hover:text-green-700 p-0">
                                                    Dispatch Now <ChevronRight className="w-3 h-3" />
                                                </Button>
                                            ) : (
                                                <span className="text-xs text-slate-400 italic">Packing...</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </Card>
    );
}
