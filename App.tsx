import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SessionNavigation from './components/SessionNavigation';
import Session1 from './components/sessions/Session1';
import Session2 from './components/sessions/Session2';
import Session3 from './components/sessions/Session3';
import { Session } from './types';

declare global {
    interface Window {
        AOS: any;
        feather: any;
    }
}

const App: React.FC = () => {
    const [activeSession, setActiveSession] = useState<Session>(Session.SESSION_1);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true
            });
        }
    }, []);

    useEffect(() => {
        if (window.feather) {
            window.feather.replace();
        }
    }, [activeSession]);

    const renderSession = () => {
        switch (activeSession) {
            case Session.SESSION_1:
                return <Session1 />;
            case Session.SESSION_2:
                return <Session2 />;
            case Session.SESSION_3:
                return <Session3 />;
            default:
                return <Session1 />;
        }
    };

    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen">
            <Header />
            <main className="container mx-auto max-w-6xl px-4 py-8">
                <SessionNavigation activeSession={activeSession} setActiveSession={setActiveSession} />
                {renderSession()}
            </main>
            <Footer />
        </div>
    );
};

export default App;