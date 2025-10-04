
import React from 'react';

interface HeaderProps {
    cartItemCount: number;
    onCartClick: () => void;
}

const CartIcon: React.FC<{itemCount: number; onClick: () => void}> = ({ itemCount, onClick }) => (
    <button onClick={onClick} className="relative text-slate-600 hover:text-emerald-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold">
                {itemCount}
            </span>
        )}
    </button>
);

const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick }) => {
    return (
        <header className="sticky top-0 bg-white/80 backdrop-blur-lg shadow-sm z-10">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M17.711 3.193l-3.328-1.574a1 1 0 00-1.011.085L2.289 9.382a1 1 0 00-.583.905l-.01 3.498a1 1 0 00.999 1.001l3.498-.01a1 1 0 00.905-.583l7.678-11.083a1 1 0 00.085-1.011zm-6.23 8.318a2.5 2.5 0 11-3.536-3.536 2.5 2.5 0 013.536 3.536z" />
                         <path d="M10 18a.5.5 0 00.5-.5V8.625a.5.5 0 00-1 0V17.5a.5.5 0 00.5.5zM4.5 13a.5.5 0 00.5.5H10v-1H5a.5.5 0 00-.5.5z" />
                    </svg>
                    <span className="text-2xl font-bold text-emerald-700 tracking-wider">Verdant Wellness</span>
                </div>
                <CartIcon itemCount={cartItemCount} onClick={onCartClick} />
            </div>
        </header>
    );
};

export default Header;
