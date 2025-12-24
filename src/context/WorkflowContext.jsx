import React, { createContext, useContext, useState } from 'react';

const WorkflowContext = createContext();

export const WORKFLOW_STEPS = [
    { id: 'customer', label: 'Customer', path: '/' },
    { id: 'sales', label: 'Sales', path: '/sales' },
    { id: 'planning', label: 'Planning', path: '/planning' },
    { id: 'production', label: 'Production', path: '/production' },
    { id: 'quality', label: 'Quality', path: '/quality' },
    { id: 'warehouse', label: 'Warehouse', path: '/warehouse' },
    { id: 'shipping', label: 'Shipping', path: '/shipping' },
    { id: 'billing', label: 'Billing', path: '/billing' },
    { id: 'vendor', label: 'Vendor', path: '/vendor' },
];

export const WorkflowProvider = ({ children }) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [order, setOrder] = useState(null); // { id, items: [], total: 0 }
    const [salesOrder, setSalesOrder] = useState(null);
    const [productionPlan, setProductionPlan] = useState(null); // { status: 'pending' | 'approved' | 'rejected' }
    const [productionOrder, setProductionOrder] = useState(null);
    const [inventoryStatus, setInventoryStatus] = useState('available'); // 'available' | 'low' | 'out_of_stock'
    const [qualityCheck, setQualityCheck] = useState(null);
    const [warehouseStatus, setWarehouseStatus] = useState(null);
    const [shippingStatus, setShippingStatus] = useState(null);
    const [paymentStatus, setPaymentStatus] = useState('pending');

    const updateOrder = (data) => setOrder(data);
    const updateSalesOrder = (data) => setSalesOrder(data);

    const advanceStep = () => {
        if (currentStepIndex < WORKFLOW_STEPS.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        }
    };

    const goToStep = (index) => {
        setCurrentStepIndex(index);
    }

    const value = {
        currentStepIndex,
        currentStep: WORKFLOW_STEPS[currentStepIndex],
        order, updateOrder,
        salesOrder, updateSalesOrder,
        productionPlan, setProductionPlan,
        productionOrder, setProductionOrder,
        inventoryStatus, setInventoryStatus,
        qualityCheck, setQualityCheck,
        warehouseStatus, setWarehouseStatus,
        shippingStatus, setShippingStatus,
        paymentStatus, setPaymentStatus,
        advanceStep,
        goToStep
    };

    return (
        <WorkflowContext.Provider value={value}>
            {children}
        </WorkflowContext.Provider>
    );
};

export const useWorkflow = () => useContext(WorkflowContext);
