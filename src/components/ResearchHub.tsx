import { ArrowRight, BookOpen, FlaskConical, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ResearchArticle {
  title: string;
  excerpt: string;
  image: string;
  tag: string;
  tagIcon: React.ElementType;
  readTime: string;
  date: string;
}

interface ResearchHubProps {
  articles: ResearchArticle[];
}

export function ResearchHub({ articles }: ResearchHubProps) {
  return (
    <section className="py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0A2463]/10 rounded-full px-4 py-2 mb-4">
              <FlaskConical className="w-4 h-4 text-[#0A2463]" />
              <span className="text-[#0A2463] text-sm uppercase tracking-wider">
                Evidence-Based Knowledge
              </span>
            </div>
            <h2 className="text-5xl font-extrabold text-[#0A2463] mb-4">
              Sports Science & Research
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Stay informed with the latest clinical studies, nutrition facts,
              and performance insights from leading sports scientists.
            </p>
          </div>
          <Button
            variant="outline"
            className="mt-6 md:mt-0 border-[#0A2463] text-[#0A2463] hover:bg-[#0A2463] hover:text-white rounded-xl"
          >
            View All Research
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => {
            const TagIcon = article.tagIcon;
            return (
              <article
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#0A2463]/5 to-white">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Tag Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-[#0A2463] text-white hover:bg-[#0A2463] border-0 rounded-lg px-3 py-1.5">
                      <TagIcon className="w-3 h-3 mr-1.5" />
                      {article.tag}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime} read</span>
                  </div>

                  <h3 className="text-xl text-[#0A2463] mb-3 line-clamp-2 group-hover:text-[#FF6B35] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <button className="flex items-center gap-2 text-[#0A2463] hover:text-[#FF6B35] transition-colors group/btn">
                    <span>Read Full Study</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Research Stats */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#0A2463] mb-2">200+</div>
              <p className="text-gray-600">Clinical Studies</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0A2463] mb-2">50+</div>
              <p className="text-gray-600">Research Partners</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0A2463] mb-2">15yrs</div>
              <p className="text-gray-600">Research History</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0A2463] mb-2">100%</div>
              <p className="text-gray-600">Verified Claims</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
