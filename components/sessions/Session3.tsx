import React, { useState } from 'react';
import ActivityCard from '../ActivityCard';
import { CompositionIdeas } from '../../types';
import { generateCompositionIdeas } from '../../services/geminiService';

const Session3: React.FC = () => {
    const [mood, setMood] = useState('happy');
    const [ideas, setIdeas] = useState<CompositionIdeas | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateIdeas = async () => {
        setIsLoading(true);
        setError(null);
        setIdeas(null);
        try {
            const result = await generateCompositionIdeas(mood);
            setIdeas(result);
        } catch (e: any) {
            setError(e.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const moods = [
        { value: 'happy', label: 'Happy/Excited' },
        { value: 'sad', label: 'Sad/Reflective' },
        { value: 'angry', label: 'Angry/Intense' },
        { value: 'calm', label: 'Calm/Peaceful' },
        { value: 'mysterious', label: 'Mysterious/Suspenseful' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8" data-aos="fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-6">Session 3: Styles, Effects, & Composition</h2>
            <p className="text-lg mb-6">Objective: Combine the learned concepts to create a short, original piece of music.</p>
            
            <h3 className="text-xl font-semibold text-teal-600 mb-6">Exploring Styles (Genres)</h3>
            <p className="mb-8">Different music genres use unique combinations of instruments, rhythms, and vocal styles:</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
                {/* Genre Cards */}
                <div className="genre-card bg-gray-50 rounded-xl shadow-md overflow-hidden" data-aos="zoom-in">
                    <div className="bg-purple-600 text-white p-4 font-semibold">Pop</div>
                    <div className="p-5"><p className="text-gray-600">Focuses on catchy melodies, simple song structures, and broad appeal. Often features vocals, drums, bass, and synthesizers.</p></div>
                </div>
                <div className="genre-card bg-gray-50 rounded-xl shadow-md overflow-hidden" data-aos="zoom-in" data-aos-delay="100">
                    <div className="bg-purple-600 text-white p-4 font-semibold">Rock</div>
                    <div className="p-5"><p className="text-gray-600">Characterized by electric guitars, bass guitar, and drums. Often features strong backbeats and guitar solos.</p></div>
                </div>
            </div>

            <h3 className="text-xl font-semibold text-teal-600 mb-6">Audio Effects</h3>
            <p className="mb-8">Effects can dramatically change the sound of instruments or vocals:</p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                {/* Effect Cards */}
                 <div className="effect-card bg-gray-50 rounded-xl shadow-md p-5" data-aos="fade-up"><h4 className="font-semibold text-lg mb-3">Reverb</h4><p className="text-gray-600">Makes a sound echo or sound like it's in a large space.</p></div>
                 <div className="effect-card bg-gray-50 rounded-xl shadow-md p-5" data-aos="fade-up" data-aos-delay="100"><h4 className="font-semibold text-lg mb-3">Delay</h4><p className="text-gray-600">Creates a repeating echo effect, like a rhythmic echo.</p></div>
                 <div className="effect-card bg-gray-50 rounded-xl shadow-md p-5" data-aos="fade-up" data-aos-delay="200"><h4 className="font-semibold text-lg mb-3">Distortion</h4><p className="text-gray-600">Creates a fuzzy or gritty sound, often used on electric guitars.</p></div>
            </div>

            <ActivityCard iconName="music" title="Activity: Musical Storytelling" description="Create a short musical piece (30-60 seconds) that reflects a simple story or emotion using AI-powered suggestions.">
                <h5 className="text-lg font-semibold mb-4">AI Composition Planner</h5>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <select value={mood} onChange={(e) => setMood(e.target.value)} className="bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-purple-500">
                        {moods.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                    <button onClick={handleGenerateIdeas} disabled={isLoading} className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:bg-purple-300 disabled:cursor-not-allowed">
                        {isLoading ? 'Generating...' : 'Generate Ideas'}
                    </button>
                </div>
                <div className="bg-gray-100 rounded-lg p-4 min-h-[150px]">
                    {isLoading && <p className="text-center text-gray-600">🧠 The AI is thinking...</p>}
                    {error && <p className="text-center text-red-600">{error}</p>}
                    {!isLoading && !error && !ideas && <p className="text-center text-gray-600">Select a mood and click "Generate Ideas" for composition suggestions.</p>}
                    {ideas && (
                        <div className="space-y-3 text-left">
                            <h4 className="font-semibold text-lg mb-2 text-purple-800">Composition Ideas for a "{mood}" piece:</h4>
                            <p><strong className="text-purple-600">Tempo:</strong> {ideas.tempo}</p>
                            <p><strong className="text-purple-600">Instruments:</strong> {ideas.instruments}</p>
                            <p><strong className="text-purple-600">Chord Suggestions:</strong> {ideas.chords}</p>
                            <p className="mt-2"><strong className="text-purple-600">Tips:</strong> {ideas.tips}</p>
                        </div>
                    )}
                </div>
            </ActivityCard>
        </div>
    );
};

export default Session3;