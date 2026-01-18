import { ShoppingCart, Star } from 'lucide-react';
import { BioScore } from './BioScore';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProductCardProps {
  name: string;
  category: string;
  price: number;
  bioScore: number;
  image: string;
  rating: number;
  reviews: number;
  tags?: string[];
}

export function ProductCard({
  name,
  category,
  price,
  bioScore,
  image,
  rating,
  reviews,
  tags = [],
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#F8F9FA] to-white">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Bio-Score Badge - Positioned on image */}
        <div className="absolute top-4 right-4 bg-white rounded-xl p-2 shadow-lg">
          <BioScore score={bioScore} size="sm" />
        </div>
        {tags.length > 0 && (
          <div className="absolute bottom-4 left-4 flex gap-2">
            {tags.map((tag, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-white/90 backdrop-blur-sm"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="mb-3">
          <p className="text-sm text-[#FF6B35] uppercase tracking-wide mb-1">
            {category}
          </p>
          <h3 className="text-xl text-[#0A2463] mb-2">{name}</h3>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? 'fill-[#FF6B35] text-[#FF6B35]'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({reviews})</span>
        </div>

        {/* Bio-Score Label */}
        <div className="mb-4 p-3 bg-[#F8F9FA] rounded-lg border-l-4 border-[#39FF14]">
          <p className="text-sm">
            <span className="font-semibold text-[#0A2463]">Bio-Score:</span>{' '}
            <span className="text-gray-700">
              Scientifically rated for effectiveness
            </span>
          </p>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl text-[#0A2463]">${price}</span>
            <span className="text-sm text-gray-500 ml-1">/month</span>
          </div>
          <Button className="bg-[#0A2463] hover:bg-[#051833] text-white rounded-xl px-6">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
