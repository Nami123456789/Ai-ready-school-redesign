import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
      <div className="text-center max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 text-[#0EA5E9] mb-4">
          <Sparkles size={16} />
          <span className="text-sm">Transforming Education with AI</span>
        </div>

        <h1 className="text-5xl md:text-7xl text-white leading-tight">
          Prepare Your School for the
          <span className="bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent"> AI Future</span>
        </h1>

        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          Empower educators and students with cutting-edge AI tools designed for the classroom.
          Build critical thinking skills for tomorrow's world.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <button className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-8 py-4 rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-[#0EA5E9]/20 hover:shadow-[#0EA5E9]/40">
            Start Free Trial
            <ArrowRight size={20} />
          </button>
          <button className="border border-white/20 text-white px-8 py-4 rounded-lg hover:bg-white/5 transition-all">
            Watch Demo
          </button>
        </div>

        <div className="flex items-center justify-center gap-8 pt-8 text-sm text-white/50">
          <div className="flex items-center gap-2">
            <span className="text-white/80">✓</span>
            No Credit Card Required
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/80">✓</span>
            Free for 30 Days
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/80">✓</span>
            Cancel Anytime
          </div>
        </div>
      </div>
    </section>
  );
}
