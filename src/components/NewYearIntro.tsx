import { useEffect, useState } from "react";

export default function NewYearIntro() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75">
            <div className="bg-[#021f3e] p-8 rounded-lg shadow-lg text-center">
                <h1 className="text-3xl font-bold mb-4 text-[#F8FAFC]">Happy New Year!</h1>
                <h2 className="mt-4 text-6xl font-bold text-[#F5D76E]">2027</h2>
                <p className="text-lg text-[#F8FAFC]">Wishing you a year filled with joy, success, growth, and endless possibilities.</p>

                <button onClick={() => setVisible(false)} className="mt-10 rounded-full bg-[#F5D76E] hover:bg-yellow-300 text-[#021f3e] font-semibold py-3 px-8">
                    Explore Website
                </button>
            </div>
        </div>
    );
}