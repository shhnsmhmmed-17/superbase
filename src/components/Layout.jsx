import React from 'react';

export function Layout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex justify-center">
            <div className="w-full max-w-md bg-white min-h-screen shadow-lg sm:my-8 sm:min-h-0 sm:rounded-2xl sm:h-[90vh] sm:overflow-hidden relative flex flex-col">
                {children}
            </div>
        </div>
    );
}
