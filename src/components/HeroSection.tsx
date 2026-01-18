import { ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from './ui/button';

interface HeroSectionProps {
  heroImage: string;
}

export function HeroSection({ heroImage }: HeroSectionProps) {
  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Athletic lifestyle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/95 via-[#0A2463]/80 to-[#0A2463]/60" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#39FF14]/20 border border-[#39FF14] rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
            <span className="text-[#39FF14] text-sm uppercase tracking-wider">
              Science-Backed Nutrition
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl font-extrabold text-white mb-6 leading-tight">
            Fuel Your{' '}
            <span className="text-[#39FF14] inline-block">Performance</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Premium sports nutrition backed by clinical research. Elevate your
            training with supplements rated by our exclusive Bio-Score system.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-[#39FF14] hover:bg-[#2DD10F] text-black rounded-xl px-8 py-6 text-lg shadow-lg shadow-[#39FF14]/30 hover:shadow-[#39FF14]/50 transition-all"
            >
              Find Your Perfect Supplement
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 rounded-xl px-8 py-6 text-lg"
            >
              <PlayCircle className="mr-2 w-5 h-5" />
              Watch How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-[#39FF14]">50K+</div>
              <div className="text-sm text-gray-300 mt-1">Active Athletes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#39FF14]">98%</div>
              <div className="text-sm text-gray-300 mt-1">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#39FF14]">200+</div>
              <div className="text-sm text-gray-300 mt-1">Clinical Studies</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
