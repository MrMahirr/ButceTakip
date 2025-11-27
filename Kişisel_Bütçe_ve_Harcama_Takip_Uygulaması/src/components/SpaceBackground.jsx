import {useMemo} from "react";

export const SpaceBackground = () => {
    const stars = useMemo(() => {
        return Array.from({length: 50}).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            delay: `${Math.random() * 5}s`,
            size: Math.random() > 0.8 ? 'h-1.5 w-1.5' : 'h-1 w-1'
        }));
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div
                className="absolute top-0 -left-4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob opacity-40 mix-blend-screen"></div>
            <div
                className="absolute top-0 -right-4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-blob opacity-40 mix-blend-screen animation-delay-2000"></div>
            <div
                className="absolute -bottom-32 left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-blob opacity-40 mix-blend-screen animation-delay-4000"></div>
            {stars.map((star) => (
                <div
                    key={star.id}
                    className={`absolute bg-white rounded-full animate-twinkle ${star.size}`}
                    style={{
                        left: star.left,
                        top: star.top,
                        animationDelay: star.delay
                    }}
                />
            ))}

            <div
                className="absolute top-10 right-10 w-[2px] h-[100px] bg-gradient-to-b from-transparent via-white to-transparent opacity-0 animate-meteor shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
            <div
                className="absolute top-1/4 right-0 w-[2px] h-[80px] bg-gradient-to-b from-transparent via-blue-200 to-transparent opacity-0 animate-meteor shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                style={{animationDelay: '5s', animationDuration: '10s'}}></div>
        </div>
    );
};
