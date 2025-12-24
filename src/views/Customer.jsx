import React from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { Card, Button, Badge } from '../components/ui';
import { ShoppingBag, CreditCard, Apple } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: 'Premium Widget A', price: 99.99, image: '📦' },
    { id: 2, name: 'Super Gadget B', price: 149.50, image: '📱' },
    { id: 3, name: 'Deluxe Tool C', price: 299.00, image: '🛠️' },
];

export default function CustomerView() {
    const { updateOrder, advanceStep } = useWorkflow();
    const [cart, setCart] = React.useState([]);
    const [isPaid, setIsPaid] = React.useState(false);

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const handlePayment = () => {
        setIsPaid(true);
        updateOrder({
            id: `ORD-${Math.floor(Math.random() * 10000)}`,
            items: cart,
            total,
            date: new Date().toISOString()
        });
        // Simulate payment processing delay
        setTimeout(() => {
            advanceStep();
        }, 1500);
    };

    if (isPaid) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center text-success mb-4">
                    <CreditCard className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Payment Successful!</h2>
                <p className="text-slate-500">Your order is being processed. Redirecting...</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-700">Catalog</h3>
                    <div className="grid gap-4">
                        {PRODUCTS.map(product => (
                            <Card key={product.id} className="flex items-center justify-between hover:border-primary/50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                        {product.image}
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800">{product.name}</h4>
                                        <p className="text-sm text-slate-500">${product.price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <Button variant="secondary" onClick={() => addToCart(product)} size="sm">
                                    Add
                                </Button>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-700">Your Cart</h3>
                    <Card className="h-[400px] flex flex-col">
                        <div className="flex-1 overflow-y-auto space-y-3">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                                    <ShoppingBag className="w-12 h-12 mb-2 opacity-50" />
                                    <p>Cart is empty</p>
                                </div>
                            ) : (
                                cart.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                                        <span className="text-slate-700">{item.name}</span>
                                        <span className="font-medium">${item.price.toFixed(2)}</span>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="pt-4 border-t border-slate-100 mt-4 space-y-4">
                            <div className="flex justify-between items-center text-lg font-bold text-slate-800">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <Button
                                className="w-full py-4 text-lg"
                                disabled={cart.length === 0}
                                onClick={handlePayment}
                                icon={CreditCard}
                            >
                                Pay Now
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
