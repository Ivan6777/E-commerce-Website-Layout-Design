import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { SupplementPicker } from './components/SupplementPicker';
import { ResearchHub } from './components/ResearchHub';
import { Footer } from './components/Footer';
import { FlaskConical, BookOpen, TrendingUp } from 'lucide-react';

const products = [
  {
    name: 'Whey Protein Isolate',
    category: 'Protein',
    price: 49.99,
    bioScore: 9.8,
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwc3VwcGxlbWVudHxlbnwxfHx8fDE3Njg2ODY2NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 1234,
    tags: ['Best Seller', 'Verified'],
  },
  {
    name: 'BCAA Recovery Complex',
    category: 'Recovery',
    price: 34.99,
    bioScore: 9.2,
    image: 'https://images.unsplash.com/photo-1584448141569-69f342da535c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiY2FhJTIwc3BvcnRzJTIwc3VwcGxlbWVudHxlbnwxfHx8fDE3Njg3NjU0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 892,
    tags: ['New'],
  },
  {
    name: 'Performance Multivitamin',
    category: 'Vitamins',
    price: 29.99,
    bioScore: 8.9,
    image: 'https://images.unsplash.com/photo-1763668331599-487470fb85b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudHMlMjBib3R0bGV8ZW58MXx8fHwxNzY4NzY1NDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 654,
    tags: [],
  },
  {
    name: 'Pre-Workout Extreme',
    category: 'Energy',
    price: 39.99,
    bioScore: 9.5,
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwc3VwcGxlbWVudHxlbnwxfHx8fDE3Njg2ODY2NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 2103,
    tags: ['Popular'],
  },
  {
    name: 'Creatine Monohydrate',
    category: 'Performance',
    price: 24.99,
    bioScore: 9.7,
    image: 'https://images.unsplash.com/photo-1584448141569-69f342da535c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiY2FhJTIwc3BvcnRzJTIwc3VwcGxlbWVudHxlbnwxfHx8fDE3Njg3NjU0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 1567,
    tags: ['Best Value'],
  },
  {
    name: 'Omega-3 Fish Oil',
    category: 'Wellness',
    price: 19.99,
    bioScore: 8.6,
    image: 'https://images.unsplash.com/photo-1763668331599-487470fb85b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudHMlMjBib3R0bGV8ZW58MXx8fHwxNzY4NzY1NDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 743,
    tags: [],
  },
];

const researchArticles = [
  {
    title: 'The Science Behind Protein Timing for Muscle Growth',
    excerpt:
      'New research reveals optimal protein intake windows for maximum muscle protein synthesis and recovery.',
    image: 'https://images.unsplash.com/photo-1496055828681-8d699424c1c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzY2llbmNlJTIwcmVzZWFyY2h8ZW58MXx8fHwxNzY4NzY1NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tag: 'Clinical Study',
    tagIcon: FlaskConical,
    readTime: '8 min',
    date: 'Jan 15, 2026',
  },
  {
    title: 'BCAA Supplementation: What the Data Actually Shows',
    excerpt:
      'A comprehensive meta-analysis examining the real-world effectiveness of branched-chain amino acids.',
    image: 'https://images.unsplash.com/photo-1496055828681-8d699424c1c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzY2llbmNlJTIwcmVzZWFyY2h8ZW58MXx8fHwxNzY4NzY1NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tag: 'Nutrition Facts',
    tagIcon: BookOpen,
    readTime: '6 min',
    date: 'Jan 12, 2026',
  },
  {
    title: 'Optimizing Recovery: The Role of Sleep and Supplements',
    excerpt:
      'How combining proper sleep hygiene with targeted supplementation accelerates athletic recovery.',
    image: 'https://images.unsplash.com/photo-1496055828681-8d699424c1c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzY2llbmNlJTIwcmVzZWFyY2h8ZW58MXx8fHwxNzY4NzY1NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tag: 'Performance',
    tagIcon: TrendingUp,
    readTime: '10 min',
    date: 'Jan 10, 2026',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {/* Hero Section */}
        <HeroSection heroImage="https://images.unsplash.com/photo-1522898467493-49726bf28798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMGZpdG5lc3MlMjB3b3Jrb3V0fGVufDF8fHx8MTc2ODc2NTQyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />

        {/* Products Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#0A2463]/10 rounded-full px-4 py-2 mb-4">
                <div className="w-2 h-2 bg-[#0A2463] rounded-full" />
                <span className="text-[#0A2463] text-sm uppercase tracking-wider">
                  Bio-Score Verified Products
                </span>
              </div>
              <h2 className="text-5xl font-extrabold text-[#0A2463] mb-6">
                Premium Sports Supplements
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Every product rated with our exclusive Bio-Score system, measuring
                scientific effectiveness, bioavailability, and real-world results.
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Supplement Picker Section */}
        <SupplementPicker />

        {/* Research Hub Section */}
        <ResearchHub articles={researchArticles} />

        {/* Trust Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-gradient-to-br from-[#0A2463] to-[#051833] rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#39FF14] opacity-10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B35] opacity-10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                  Trusted by Professional Athletes
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                  Our Bio-Score system has been validated by over 50,000 athletes
                  and backed by 200+ clinical studies. Join the performance
                  revolution.
                </p>
                <div className="flex flex-wrap justify-center gap-8 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <span className="text-lg">Third-Party Tested</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <span className="text-lg">GMP Certified</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <span className="text-lg">Science-Backed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
