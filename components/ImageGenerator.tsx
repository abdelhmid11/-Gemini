import React, { useState, useCallback } from 'react';
import { generateImage } from '../services/geminiService';
import Spinner from './Spinner';

const aspectRatios = [
    { value: '1:1', label: 'مربع (1:1)' },
    { value: '16:9', label: 'شاشة عريضة (16:9)' },
    { value: '9:16', label: 'طولي (9:16)' },
    { value: '4:3', label: 'منظر طبيعي (4:3)' },
    { value: '3:4', label: 'طويل (3:4)' },
];

const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState('1:1');
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        try {
            const url = await generateImage(prompt, aspectRatio);
            setImageUrl(url);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'حدث خطأ غير متوقع.';
            setError(`فشل توليد الصورة. ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    }, [prompt, aspectRatio, isLoading]);

    return (
        <div className="flex flex-col lg:flex-row h-full gap-6 bg-gray-800 rounded-lg shadow-xl p-6 overflow-auto">
            <div className="lg:w-1/3 flex-shrink-0">
                <h2 className="text-2xl font-bold mb-4 text-indigo-400">توليد الصور</h2>
                <form onSubmit={handleGenerate} className="space-y-4">
                    <div>
                        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-1">نص الوصف</label>
                        <textarea
                            id="prompt"
                            rows={5}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="مثال: مدينة مستقبلية عند الغروب، أضواء نيون تنعكس على الشوارع المبتلة."
                            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white text-right"
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label htmlFor="aspectRatio" className="block text-sm font-medium text-gray-300 mb-1">نسبة العرض إلى الارتفاع</label>
                        <select
                            id="aspectRatio"
                            value={aspectRatio}
                            onChange={(e) => setAspectRatio(e.target.value)}
                            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                            disabled={isLoading}
                        >
                            {aspectRatios.map(ratio => (
                                <option key={ratio.value} value={ratio.value}>{ratio.label}</option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-indigo-600 rounded-md text-white font-semibold hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
                    >
                        {isLoading ? <><Spinner /> جاري التوليد...</> : 'توليد الصورة'}
                    </button>
                </form>
            </div>
            <div className="flex-1 flex items-center justify-center bg-gray-900/50 rounded-lg min-h-[300px] lg:min-h-0">
                {isLoading && (
                    <div className="text-center">
                        <Spinner className="w-12 h-12 mx-auto" />
                        <p className="mt-4 text-gray-400">جاري إنشاء تحفتك الفنية...</p>
                    </div>
                )}
                {error && (
                    <div className="text-center p-4">
                         <p className="text-red-400">{error}</p>
                    </div>
                )}
                {!isLoading && !error && imageUrl && (
                     <img src={imageUrl} alt={prompt} className="max-h-full max-w-full object-contain rounded-md shadow-lg"/>
                )}
                 {!isLoading && !error && !imageUrl && (
                    <div className="text-center text-gray-500 p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="mt-2">ستظهر صورتك المولدة هنا.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageGenerator;