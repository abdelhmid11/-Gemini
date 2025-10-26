import React, { useState, useEffect } from 'react';
import Chatbot from './components/Chatbot';
import ImageGenerator from './components/ImageGenerator';
import { createChatSession } from './services/geminiService';
import type { Chat } from '@google/genai';

type Tab = 'chat' | 'image';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('chat');
    const [chatSession, setChatSession] = useState<Chat | null>(null);
    const [isInitializing, setIsInitializing] = useState(true);

    useEffect(() => {
        try {
            const session = createChatSession();
            setChatSession(session);
        } catch (error) {
            console.error("Failed to initialize chat session:", error);
        } finally {
            setIsInitializing(false);
        }
    }, []);

    const TabButton: React.FC<{ tabName: Tab; label: string }> = ({ tabName, label }) => (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 ${
                activeTab === tabName ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="h-screen w-screen flex flex-col p-4 md:p-6 lg:p-8 font-sans">
            <header className="flex-shrink-0 text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
                    مجموعة الإبداع بالذكاء الاصطناعي
                </h1>
                <p className="text-gray-400 mt-1">دردشة وتوليد صور مدعومة بواسطة Gemini</p>
            </header>

            <nav className="flex-shrink-0 flex justify-center mb-4">
                <div className="flex space-x-2 bg-gray-800 p-1 rounded-lg shadow-md">
                    <TabButton tabName="chat" label="روبوت الدردشة" />
                    <TabButton tabName="image" label="مولد الصور" />
                </div>
            </nav>

            <main className="flex-1 min-h-0">
                {isInitializing ? (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        جاري تهيئة الجلسة...
                    </div>
                ) : (
                    <>
                        <div className={`${activeTab === 'chat' ? 'block' : 'hidden'} h-full`}>
                            <Chatbot chatSession={chatSession} />
                        </div>
                        <div className={`${activeTab === 'image' ? 'block' : 'hidden'} h-full`}>
                            <ImageGenerator />
                        </div>
                    </>
                )}
            </main>
             <footer className="text-center text-gray-500 text-sm mt-4">
                <p>تطوير المهندس: عبدالحميد ابراهيم</p>
            </footer>
        </div>
    );
};

export default App;