import { Dumbbell, Target, Zap, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const goals = [
  {
    icon: Dumbbell,
    title: 'Build Muscle',
    description: 'Strength & mass gains',
    color: '#FF6B35',
  },
  {
    icon: Zap,
    title: 'Boost Energy',
    description: 'Enhanced performance',
    color: '#39FF14',
  },
  {
    icon: Target,
    title: 'Improve Recovery',
    description: 'Faster muscle repair',
    color: '#0A2463',
  },
];

export function SupplementPicker() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0A2463] to-[#051833] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#39FF14] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#39FF14]/20 border border-[#39FF14] rounded-full px-4 py-2 mb-4">
            <span className="text-[#39FF14] text-sm uppercase tracking-wider">
              Personalized Nutrition
            </span>
          </div>
          <h2 className="text-5xl font-extrabold text-white mb-6">
            Find Your Perfect Stack
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Take our science-based quiz to get personalized supplement
            recommendations matched to your fitness goals and Bio-Score ratings.
          </p>
        </div>

        {/* Goal Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group cursor-pointer"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${goal.color}20` }}
                >
                  <Icon className="w-8 h-8" style={{ color: goal.color }} />
                </div>
                <h3 className="text-2xl text-white mb-2">{goal.title}</h3>
                <p className="text-gray-400">{goal.description}</p>
              </div>
            );
          })}
        </div>

        {/* Quiz CTA */}
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl text-[#0A2463] mb-4">
              Ready to Optimize Your Nutrition?
            </h3>
            <p className="text-gray-600 mb-8 text-lg">
              Our intelligent quiz analyzes your fitness level, goals, and
              dietary preferences to create a customized supplement plan with
              Bio-Score verified products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-[#0A2463] hover:bg-[#051833] text-white rounded-xl px-10 py-6 text-lg"
              >
                Take the 2-Minute Quiz
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <p className="text-sm text-gray-500">
                ✓ Free • ✓ Science-based • ✓ Instant results
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
