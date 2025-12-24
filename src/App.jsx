import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WorkflowProvider, useWorkflow } from './context/WorkflowContext';
import Layout from './components/Layout';

// Views
import CustomerView from './views/Customer';
import SalesView from './views/Sales';
import PlanningView from './views/Planning';
import ProductionView from './views/Production';
import QualityView from './views/Quality';
import WarehouseView from './views/Warehouse';
import ShippingView from './views/Shipping';
import BillingView from './views/Billing';
import VendorView from './views/Vendor';

function AppContent() {
  const { currentStep } = useWorkflow();

  return (
    <Layout>
      {currentStep.id === 'customer' && <CustomerView />}
      {currentStep.id === 'sales' && <SalesView />}
      {currentStep.id === 'planning' && <PlanningView />}
      {currentStep.id === 'production' && <ProductionView />}
      {currentStep.id === 'quality' && <QualityView />}
      {currentStep.id === 'warehouse' && <WarehouseView />}
      {currentStep.id === 'shipping' && <ShippingView />}
      {currentStep.id === 'billing' && <BillingView />}
      {currentStep.id === 'vendor' && <VendorView />}
    </Layout>
  );
}

function App() {
  return (
    <WorkflowProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </WorkflowProvider>
  );
}

export default App;
