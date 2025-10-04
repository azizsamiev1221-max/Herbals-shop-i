
import React, { useState, useCallback, useMemo } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import PaymentModal from './components/PaymentModal';
import Pagination from './components/Pagination';

const App: React.FC = () => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;

    const handleAddToCart = useCallback((product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    }, []);

    const handleUpdateQuantity = useCallback((productId: number, quantity: number) => {
        setCart(prevCart => {
            if (quantity <= 0) {
                return prevCart.filter(item => item.id !== productId);
            }
            return prevCart.map(item =>
                item.id === productId ? { ...item, quantity } : item
            );
        });
    }, []);

    const handleRemoveFromCart = useCallback((productId: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    }, []);

    const handleProceedToCheckout = () => {
        setIsCartOpen(false);
        if (cart.length > 0) {
            setIsPaymentOpen(true);
        }
    };
    
    const handlePaymentSuccess = () => {
        setCart([]);
        setIsPaymentOpen(false);
    }

    const cartItemCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.pricePerGram * item.quantity, 0), [cart]);

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = useMemo(() => PRODUCTS.slice(indexOfFirstProduct, indexOfLastProduct), [indexOfFirstProduct, indexOfLastProduct]);
    const totalPages = Math.ceil(PRODUCTS.length / productsPerPage);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-emerald-50/50 font-sans text-slate-800">
            <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
            <main className="container mx-auto px-4 py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-2 tracking-tight">Откройте лучшее от природы</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">Тщательно подобранный выбор премиальных трав для здоровья и жизненной силы.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {currentProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                    ))}
                </div>
                {totalPages > 1 && (
                    <div className="mt-16 flex justify-center">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </div>
                )}
            </main>
            <footer className="text-center py-8 mt-12 border-t border-slate-200">
                <p className="text-slate-500">По вопросам и специальным заказам обращайтесь в Telegram: <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-700">@anonymous_01</a>. Доставка по городу Самарканд.</p>
            </footer>

            {isCartOpen && (
                <CartModal
                    cartItems={cart}
                    onClose={() => setIsCartOpen(false)}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveFromCart}
                    onCheckout={handleProceedToCheckout}
                    total={cartTotal}
                />
            )}
            
            {isPaymentOpen && (
                <PaymentModal
                    total={cartTotal}
                    onClose={() => setIsPaymentOpen(false)}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            )}
        </div>
    );
};

export default App;
