import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const pokerImages = [
  {
    id: 1,
    src: '/images/1.jpg',
    alt: 'Poker table setup',
    title: 'Welcome to the Table',
    description: 'Take your seat and prepare for the ultimate poker experience'
  },
  {
    id: 2,
    src: '/images/2.png',
    alt: 'Poker chips and cards',
    title: 'High Stakes Action',
    description: 'Where fortunes are won and legends are born'
  },
  {
    id: 3,
    src: '/images/3.png',
    alt: 'Professional poker scene',
    title: 'Professional Play',
    description: 'Compete against the best players in the world'
  },
  {
    id: 4,
    src: '/images/4.jpg',
    alt: 'Poker tournament atmosphere',
    title: 'Tournament Glory',
    description: 'Join epic tournaments and claim your victory'
  },
  {
    id: 5,
    src: '/images/5.jpg',
    alt: 'Poker strategy and skill',
    title: 'Master Your Game',
    description: 'Develop your skills and become a poker master'
  },
  {
    id: 6,
    src: '/images/6.jpg',
    alt: 'Poker community',
    title: 'Join the Community',
    description: 'Connect with fellow players and share your passion'
  },
  {
    id: 7,
    src: '/images/7.jpg',
    alt: 'Poker excitement',
    title: 'Pure Excitement',
    description: 'Experience the thrill of every hand and every bet'
  },
  {
    id: 8,
    src: '/images/8.jpg',
    alt: 'Poker success',
    title: 'Chase Your Dreams',
    description: 'Your path to poker greatness starts here'
  }
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pokerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % pokerImages.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + pokerImages.length) % pokerImages.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed inset-0 w-full h-screen overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Main Image */}
      <div className="relative w-full h-full">
        {pokerImages.map((image, index) => (
          <div
            key={image.id}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-in-out",
              index === currentIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = '/placeholder.svg';
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-20">
              <h3 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up text-center">
                {image.title}
              </h3>
              <p className="text-lg md:text-xl text-gray-200 animate-fade-in-up animation-delay-200 text-center max-w-2xl mx-auto">
                {image.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-8 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white border border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-125 z-30 group h-16 w-16"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-8 w-8 group-hover:animate-slide-in-left" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-8 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white border border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-125 z-30 group h-16 w-16"
        onClick={goToNext}
      >
        <ChevronRight className="h-8 w-8 group-hover:animate-slide-in-right" />
      </Button>

      {/* Play/Pause Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-8 right-8 bg-black/40 hover:bg-black/60 text-white border border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-110 z-30 h-12 w-12"
        onClick={togglePlayPause}
      >
        {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
        {pokerImages.map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-4 h-4 rounded-full transition-all duration-300 hover:scale-125",
              index === currentIndex
                ? "bg-white scale-150 shadow-2xl"
                : "bg-white/50 hover:bg-white/80 hover:scale-110"
            )}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-8 left-8 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-full text-base font-semibold border border-white/30 z-30 shadow-2xl">
        {currentIndex + 1} / {pokerImages.length}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/30 z-30">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary/80 to-primary/60 transition-all duration-300 ease-linear shadow-lg"
          style={{
            width: `${((currentIndex + 1) / pokerImages.length) * 100}%`
          }}
        />
      </div>

      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-30 z-5">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>
    </div>
  );
};

export default ImageSlider;
