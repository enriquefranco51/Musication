import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-gradient-to-br from-[#6a1b9a] to-[#00acc1] text-white py-12 px-4 md:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-white opacity-20 transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
            </div>
            
            <div className="container mx-auto max-w-6xl relative z-10 text-center" data-aos="fade-down">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">🎵 Make Your Own Music!</h1>
                <p className="text-xl md:text-2xl opacity-90">Learn the fundamental concepts of music creation and compose your own pieces</p>
            </div>
        </header>
    );
};

export default Header;