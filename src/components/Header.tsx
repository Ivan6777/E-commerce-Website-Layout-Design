import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0A2463] to-[#39FF14] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-2xl font-extrabold text-[#0A2463]">
              PeakPerformance
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-[#0A2463] transition-colors">
              Products
            </a>
            <a href="#" className="text-gray-700 hover:text-[#0A2463] transition-colors">
              Research
            </a>
            <a href="#" className="text-gray-700 hover:text-[#0A2463] transition-colors">
              Quiz
            </a>
            <a href="#" className="text-gray-700 hover:text-[#0A2463] transition-colors">
              About
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <Search className="w-5 h-5 text-gray-600" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-xl relative">
              <ShoppingCart className="w-5 h-5 text-gray-600" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF6B35] text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-xl hidden md:flex">
              <User className="w-5 h-5 text-gray-600" />
            </Button>
            <Button
              size="sm"
              className="bg-[#0A2463] hover:bg-[#051833] text-white rounded-xl px-4 hidden md:inline-flex"
            >
              Sign In
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden rounded-xl">
              <Menu className="w-5 h-5 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
