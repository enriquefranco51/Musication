import React, { useState } from 'react';
import ActivityCard from '../ActivityCard';

const availableSounds = [
    "Tapping on desk",
    "Keyboard clicking",
    "Page turning",
    "Pen tapping",
    "Chair squeak"
];

const Session2: React.FC = () => {
    const [recordedSounds, setRecordedSounds] = useState<string[]>([]);
    const [message, setMessage] = useState<string>("No sounds recorded yet. Click 'Record Sound' to add some!");

    const handleRecordSound = () => {
        if (recordedSounds.length < availableSounds.length) {
            const newSound = availableSounds[recordedSounds.length];
            setRecordedSounds(prev => [...prev, newSound]);
            setMessage(`Recorded "${newSound}"!`);
        } else {
            setMessage("You've recorded all available sounds! Try using these in a composition.");
        }
    };

    const handlePlaySounds = () => {
        if (recordedSounds.length > 0) {
            setMessage("Playing your collected sounds... Try combining these sounds to create a rhythm pattern!");
        } else {
            setMessage("Record some sounds first!");
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8" data-aos="fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-6">Session 2: The Instruments & Tools</h2>
            <p className="text-lg mb-6">Objective: Explore the different ways to create sound, from traditional instruments to digital tools.</p>
            
            <h3 className="text-xl font-semibold text-teal-600 mb-6">Acoustic Instruments</h3>
            <p className="mb-8">Traditional instruments are categorized into families based on how they produce sound:</p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="instrument-card bg-gray-50 rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1" data-aos="flip-left">
                    <div className="h-32 bg-gray-200 flex items-center justify-center text-5xl">🎸</div>
                    <div className="p-5">
                        <h4 className="font-semibold text-lg mb-2">String Instruments</h4>
                        <p className="text-gray-600">Guitar, violin, cello. They make sound by vibrating strings.</p>
                    </div>
                </div>
                <div className="instrument-card bg-gray-50 rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1" data-aos="flip-left" data-aos-delay="100">
                    <div className="h-32 bg-gray-200 flex items-center justify-center text-5xl">🎷</div>
                    <div className="p-5">
                        <h4 className="font-semibold text-lg mb-2">Wind Instruments</h4>
                        <p className="text-gray-600">Flute, trumpet, saxophone. They make sound by using air vibrations.</p>
                    </div>
                </div>
                <div className="instrument-card bg-gray-50 rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1" data-aos="flip-left" data-aos-delay="200">
                    <div className="h-32 bg-gray-200 flex items-center justify-center text-5xl">🥁</div>
                    <div className="p-5">
                        <h4 className="font-semibold text-lg mb-2">Percussion Instruments</h4>
                        <p className="text-gray-600">Drums, cymbals, xylophone. They make sound by being hit, shaken, or scraped.</p>
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-semibold text-teal-600 mb-4">Digital Tools</h3>
            <p className="mb-4"><strong>Digital Audio Workstation (DAW):</strong> Software used to produce music on a computer (e.g., Ableton Live, Logic Pro).</p>
            <p className="mb-6">A DAW allows you to:</p>
            <ul className="list-disc pl-5 space-y-2 mb-10">
                <li>Record audio using a microphone</li>
                <li>Program beats and melodies with a MIDI controller</li>
                <li>Arrange and mix different sounds to create a full song</li>
            </ul>

            <ActivityCard iconName="mic" title="Activity: Found Sound" description="Use your phone or a recording device to capture unique sounds from your environment. These can be used later in your compositions. (This is a simulation)">
                <h5 className="text-lg font-semibold mb-4">Virtual Found Sound Collection</h5>
                <div className="flex gap-4 mb-6">
                    <button onClick={handleRecordSound} className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">Record Sound</button>
                    <button onClick={handlePlaySounds} className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">Play Collected Sounds</button>
                </div>
                <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-center text-gray-700 mb-3">{message}</p>
                    {recordedSounds.length > 0 && (
                         <ul className="list-disc pl-6 text-gray-800">
                            {recordedSounds.map((sound, index) => <li key={index}>{sound}</li>)}
                        </ul>
                    )}
                </div>
            </ActivityCard>
        </div>
    );
};

export default Session2;