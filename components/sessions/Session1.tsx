import React, { useState, useEffect, useCallback } from 'react';
import ActivityCard from '../ActivityCard';

const Session1: React.FC = () => {
    const [tempo, setTempo] = useState(60);
    const [isMetronomeRunning, setIsMetronomeRunning] = useState(false);
    const [beatCount, setBeatCount] = useState(0);
    const [callResponseText, setCallResponseText] = useState('Press "Play Melody" to begin');
    
    useEffect(() => {
        // Fix: In browser environments, setInterval returns a number, not a NodeJS.Timeout object.
        let interval: number | undefined;
        if (isMetronomeRunning) {
            const intervalMs = (60 / tempo) * 1000;
            interval = setInterval(() => {
                setBeatCount(prev => prev + 1);
            }, intervalMs);
        }
        return () => {
            clearInterval(interval);
        };
    }, [isMetronomeRunning, tempo]);

    const startMetronome = useCallback(() => {
        setBeatCount(0);
        setIsMetronomeRunning(true);
    }, []);

    const stopMetronome = useCallback(() => {
        setIsMetronomeRunning(false);
    }, []);

    const getMetronomeDisplay = () => {
        if (!isMetronomeRunning) {
            return <div className="text-center py-4 px-6 bg-gray-100 rounded-lg font-medium">Press Start to begin</div>;
        }
        const isClap = beatCount % 2 === 0;
        const text = isClap ? "Clap!" : "Rest";
        const classes = isClap 
            ? "bg-yellow-100 text-yellow-700 pulse" 
            : "bg-purple-100 text-purple-700";
        return <div className={`text-center py-4 px-6 rounded-lg font-medium transition-colors ${classes}`}>{text}</div>;
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8" data-aos="fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-6">Session 1: The Building Blocks of Music</h2>
            <p className="text-lg mb-6">Objective: Introduce basic terminology and concepts to create a shared vocabulary.</p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div data-aos="fade-right">
                    <h3 className="text-xl font-semibold text-teal-600 mb-4">Rhythm vs. Tempo</h3>
                    <p className="mb-3"><strong>Rhythm:</strong> The pattern of sounds and silence in time. Like a heartbeat—"lub-dub, lub-dub" is a rhythm.</p>
                    <p className="mb-4"><strong>Tempo:</strong> The speed of the beat. Described with Italian terms:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Adagio:</strong> slow</li>
                        <li><strong>Allegro:</strong> fast</li>
                        <li><strong>Andante:</strong> a walking pace</li>
                    </ul>
                </div>
                
                <div data-aos="fade-left">
                    <h3 className="text-xl font-semibold text-teal-600 mb-4">Melody vs. Harmony</h3>
                    <p className="mb-3"><strong>Melody:</strong> A series of notes played one after another, creating the main tune of a song.</p>
                    <p><strong>Harmony:</strong> When two or more notes are played at the same time, creating chords that support the melody.</p>
                </div>
            </div>

            <div className="space-y-10">
                <ActivityCard iconName="clock" title="Activity: Human Metronome" description="Clap along with the beat at different tempos to understand how tempo affects the feel of music.">
                    <h5 className="text-lg font-semibold mb-4">Interactive Metronome</h5>
                    <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
                        <label className="font-medium">Tempo: <span className="text-purple-600 font-bold">{tempo}</span> BPM</label>
                        <input type="range" min="40" max="180" value={tempo} onChange={(e) => setTempo(Number(e.target.value))} className="w-full md:w-64 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"/>
                    </div>
                    <div className="flex gap-4 mb-4">
                        <button onClick={startMetronome} className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">Start</button>
                        <button onClick={stopMetronome} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors">Stop</button>
                    </div>
                    {getMetronomeDisplay()}
                </ActivityCard>

                <ActivityCard iconName="repeat" title="Activity: Call and Response" description="Listen to the melody and try to respond with a harmony note. This demonstrates how melody and harmony work together.">
                    <h5 className="text-lg font-semibold mb-4">Call and Response Exercise</h5>
                    <div className="flex gap-4 mb-6">
                        <button onClick={() => setCallResponseText("Melody playing: C - D - E - G - E - C. Now try responding!")} className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">Play Melody</button>
                        <button onClick={() => setCallResponseText("Good! The harmony note G works well. Harmony adds depth and emotion to music.")} className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">Respond with Harmony</button>
                    </div>
                    <div className="text-center py-4 px-6 bg-gray-100 rounded-lg">{callResponseText}</div>
                </ActivityCard>
            </div>
        </div>
    );
};

export default Session1;