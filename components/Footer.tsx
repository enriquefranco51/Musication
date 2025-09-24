import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white py-8 text-center">
            <div className="container mx-auto">
                <p className="text-lg">🎵 Make Your Own Music! Lesson Plan</p>
                <p className="text-sm text-gray-400 mt-4">AI-powered suggestions generated with Google Gemini.</p>
                <p className="text-xs text-gray-500 mt-2">&copy; 2025 CashtroFamRecords. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;