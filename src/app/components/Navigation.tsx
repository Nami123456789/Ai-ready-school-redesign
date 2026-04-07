import { Menu } from 'lucide-react';

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0A1628]/90 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-lg flex items-center justify-center">
              <span className="text-white">AI</span>
            </div>
            <span className="text-white text-xl">AI Ready School</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-white/80 hover:text-white transition-colors">Products</a>
            <a href="#solutions" className="text-white/80 hover:text-white transition-colors">Solutions</a>
            <a href="#resources" className="text-white/80 hover:text-white transition-colors">Resources</a>
            <a href="#pricing" className="text-white/80 hover:text-white transition-colors">Pricing</a>
            <button className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-6 py-2 rounded-lg transition-colors">
              Get Started
            </button>
          </div>

          <button className="md:hidden text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
