import React from 'react';
import { Session } from '../types';

interface SessionNavigationProps {
    activeSession: Session;
    setActiveSession: (session: Session) => void;
}

const SessionNavigation: React.FC<SessionNavigationProps> = ({ activeSession, setActiveSession }) => {
    const sessions = [
        { id: Session.SESSION_1, title: 'Session 1: Building Blocks' },
        { id: Session.SESSION_2, title: 'Session 2: Instruments & Tools' },
        { id: Session.SESSION_3, title: 'Session 3: Styles & Composition' },
    ];

    const getButtonClasses = (sessionId: Session) => {
        const baseClasses = "px-6 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2";
        if (activeSession === sessionId) {
            return `${baseClasses} bg-purple-600 text-white border-2 border-purple-600`;
        }
        return `${baseClasses} bg-white border-2 border-purple-600 text-purple-600`;
    };

    return (
        <div className="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up">
            {sessions.map(session => (
                <button
                    key={session.id}
                    className={getButtonClasses(session.id)}
                    onClick={() => setActiveSession(session.id)}
                >
                    {session.title}
                </button>
            ))}
        </div>
    );
};

export default SessionNavigation;