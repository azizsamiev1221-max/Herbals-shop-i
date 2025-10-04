
import React, { useState } from 'react';

interface PaymentModalProps {
    total: number;
    onClose: () => void;
    onPaymentSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ total, onClose, onPaymentSuccess }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [isPaid, setIsPaid] = useState(false);
    
    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setIsPaid(true);
            setTimeout(() => {
                onPaymentSuccess();
            }, 2000); // Close modal after 2s
        }, 1500); // Simulate payment processing
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md relative overflow-hidden">
                <button onClick={onClose} className="absolute top-3 right-3 text-slate-400 hover:text-slate-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                
                {isPaid ? (
                    <div className="text-center p-8">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <h3 className="text-2xl font-bold text-slate-800">Payment Successful!</h3>
                        <p className="text-slate-500 mt-2">Your order has been confirmed.</p>
                    </div>
                ) : (
                    <form onSubmit={handlePayment}>
                        <div className="p-8">
                            <h3 className="text-2xl font-bold text-slate-800 text-center mb-2">Checkout</h3>
                            <p className="text-center text-slate-500 mb-6">Total Amount: <span className="font-bold text-emerald-600">${total.toFixed(2)}</span></p>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="card-number" className="block text-sm font-medium text-slate-700">Card Number</label>
                                    <input type="text" id="card-number" placeholder="**** **** **** ****" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" required />
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label htmlFor="expiry" className="block text-sm font-medium text-slate-700">Expiry</label>
                                        <input type="text" id="expiry" placeholder="MM/YY" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" required/>
                                    </div>
                                    <div className="flex-1">
                                        <label htmlFor="cvc" className="block text-sm font-medium text-slate-700">CVC</label>
                                        <input type="text" id="cvc" placeholder="***" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" required />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">Cardholder Name</label>
                                    <input type="text" id="name" placeholder="Full Name" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" required />
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-5">
                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50 transition-colors duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isProcessing && (
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default PaymentModal;
