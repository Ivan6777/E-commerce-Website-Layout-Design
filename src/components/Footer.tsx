import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0A2463] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#39FF14] to-[#FF6B35] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-extrabold">PeakPerformance</span>
            </div>
            <p className="text-gray-300 mb-6">
              Premium sports nutrition backed by science. Elevate your
              performance with Bio-Score verified supplements.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#39FF14] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#39FF14] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#39FF14] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#39FF14] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Protein Supplements
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  BCAA & Recovery
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Vitamins & Minerals
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Pre-Workout
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  All Products
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Research Hub
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Supplement Quiz
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Training Guides
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Nutrition Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Our Science
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#39FF14] transition-colors">
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 PeakPerformance. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
