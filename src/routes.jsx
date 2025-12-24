// This file is kept for reference as per the plan, 
// though we are using a simplified conditional rendering approach in App.jsx 
// to keep the state management tighter for this specific demo flow.

export const routes = [
    { path: '/', component: 'CustomerView' },
    { path: '/sales', component: 'SalesView' },
    { path: '/planning', component: 'PlanningView' },
    { path: '/production', component: 'ProductionView' },
    { path: '/quality', component: 'QualityView' },
    { path: '/warehouse', component: 'WarehouseView' },
    { path: '/shipping', component: 'ShippingView' },
    { path: '/billing', component: 'BillingView' },
    { path: '/vendor', component: 'VendorView' },
];
