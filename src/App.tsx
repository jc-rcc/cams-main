import { useState, useEffect } from 'react';
import { Heart, Play, Pause } from 'lucide-react';

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isBirthday, setIsBirthday] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(() => new Audio());

  useEffect(() => {
    const targetDate = new Date('2026-01-14T00:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setIsBirthday(true);
        if (!showConfetti) {
          setShowConfetti(true);
        }
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [showConfetti]);

  useEffect(() => {
    audio.src = '/ed_sheeran_-_perfect_(official_music_video).mp3';
    audio.loop = true;
  }, [audio]);

  const toggleMusic = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-rose-200 via-pink-100 to-amber-100 animate-gradient" />

      <FloatingHearts />

      {showConfetti && <Confetti />}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
        <div className="max-w-4xl w-full text-center space-y-8 md:space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-rose-600 drop-shadow-lg animate-fadeIn">
              {isBirthday ? '🎂 Happy Birthday, My Love! 🎂' : 'Counting Down to Your Special Day'}
            </h1>

            {!isBirthday && (
              <p className="text-lg md:text-xl text-rose-500 font-light">
                January 14th
              </p>
            )}
          </div>

          {!isBirthday && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
              <TimeCard value={timeLeft.days} label="Days" />
              <TimeCard value={timeLeft.hours} label="Hours" />
              <TimeCard value={timeLeft.minutes} label="Minutes" />
              <TimeCard value={timeLeft.seconds} label="Seconds" />
            </div>
          )}

          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse" />
              <div className="relative bg-white p-2 rounded-full shadow-2xl">
                <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-rose-300">
                  <img
                    src="/camss.jpg"
                    alt="Beautiful moment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-10 shadow-2xl max-w-2xl mx-auto border border-rose-200">
            <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed font-light italic">
              "To the one who makes every moment magical – Happy Birthday, my love!
               Here's to celebrating the most beautiful soul I know. I love you more than words can say."
            </p>
            <div className="flex justify-center mt-4 gap-1">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-heartbeat" />
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-heartbeat delay-100" />
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-heartbeat delay-200" />
            </div>
          </div>

          <button
            onClick={toggleMusic}
            className="bg-white/90 hover:bg-white text-rose-600 rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </button>

          <p className="text-sm text-rose-400">
            {isPlaying ? 'Now Playing: "Perfect" by Ed Sheeran' : 'Click to play music'}
          </p>
        </div>
      </div>
    </div>
  );
}

function TimeCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-xl border border-rose-200 transform hover:scale-105 transition-transform duration-300">
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-rose-600 font-serif">
        {value.toString().padStart(2, '0')}
      </div>
      <div className="text-sm md:text-base text-rose-400 font-light mt-2">
        {label}
      </div>
    </div>
  );
}

function FloatingHearts() {
  const hearts = Array.from({ length: 200 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {hearts.map((i) => (
        <Heart
          key={i}
          className="absolute text-rose-300 opacity-30 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 20 + 10}px`,
            height: `${Math.random() * 20 + 10}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 10 + 10}s`,
          }}
          fill="currentColor"
        />
      ))}
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 100 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map((i) => (
        <div
          key={i}
          className="absolute w-3 h-3 animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            backgroundColor: ['#fda4af', '#fb923c', '#fbbf24', '#f472b6', '#e879f9'][Math.floor(Math.random() * 5)],
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 3 + 2}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export default App;
