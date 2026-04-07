import { Brain, MessageSquare, Shield, Zap, Network } from 'lucide-react';

const products = [
  {
    id: 'cypher',
    name: 'Cypher',
    description: 'Advanced data encryption and secure student information management',
    icon: Shield,
    color: 'from-[#0EA5E9] to-[#0284C7]',
    features: ['End-to-end encryption', 'FERPA compliant', 'Secure data storage']
  },
  {
    id: 'morpheus',
    name: 'Morpheus',
    description: 'Adaptive learning pathways that transform how students engage with content',
    icon: Brain,
    color: 'from-[#06B6D4] to-[#0891B2]',
    features: ['Personalized learning', 'Real-time adaptation', 'Progress tracking']
  },
  {
    id: 'zion',
    name: 'Zion',
    description: 'Collaborative classroom environment with intelligent group formation',
    icon: Network,
    color: 'from-[#0EA5E9] to-[#0369A1]',
    features: ['Smart grouping', 'Team analytics', 'Peer learning']
  },
  {
    id: 'neo',
    name: 'NEO',
    description: 'Next-generation AI tutor providing instant, personalized assistance',
    icon: Zap,
    color: 'from-[#38BDF8] to-[#0EA5E9]',
    features: ['24/7 availability', 'Multi-subject support', 'Natural language']
  },
  {
    id: 'matrix',
    name: 'Matrix',
    description: 'Comprehensive analytics dashboard connecting all learning data points',
    icon: MessageSquare,
    color: 'from-[#0284C7] to-[#0369A1]',
    features: ['Unified dashboard', 'Predictive insights', 'Custom reports']
  }
];

export function BentoGrid() {
  const CypherIcon = products[0].icon;
  const MorpheusIcon = products[1].icon;
  const ZionIcon = products[2].icon;
  const NeoIcon = products[3].icon;
  const MatrixIcon = products[4].icon;

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 pb-32">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl text-white mb-4">
          Our AI-Powered Solutions
        </h2>
        <p className="text-xl text-white/70">
          Five integrated tools designed to revolutionize your classroom
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Cypher - Large card */}
        <div className="lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-[#0F2847] to-[#0A1628] rounded-2xl p-8 border border-white/10 hover:border-[#0EA5E9]/50 transition-all group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${products[0].color} flex items-center justify-center mb-6 shadow-lg`}>
              <CypherIcon size={32} className="text-white" />
            </div>
            <h3 className="text-3xl text-white mb-4">{products[0].name}</h3>
            <p className="text-white/70 text-lg mb-6">{products[0].description}</p>
            <div className="space-y-3">
              {products[0].features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-white/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <button className="mt-8 text-[#0EA5E9] hover:text-[#38BDF8] transition-colors flex items-center gap-2">
              Learn More
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Morpheus */}
        <div className="lg:row-span-1 bg-gradient-to-br from-[#0F2847] to-[#0A1628] rounded-2xl p-8 border border-white/10 hover:border-[#0EA5E9]/50 transition-all group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${products[1].color} flex items-center justify-center mb-4 shadow-lg`}>
              <MorpheusIcon size={28} className="text-white" />
            </div>
            <h3 className="text-2xl text-white mb-3">{products[1].name}</h3>
            <p className="text-white/70 mb-4">{products[1].description}</p>
            <div className="space-y-2">
              {products[1].features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-white/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Zion */}
        <div className="lg:row-span-1 bg-gradient-to-br from-[#0F2847] to-[#0A1628] rounded-2xl p-8 border border-white/10 hover:border-[#0EA5E9]/50 transition-all group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${products[2].color} flex items-center justify-center mb-4 shadow-lg`}>
              <ZionIcon size={28} className="text-white" />
            </div>
            <h3 className="text-2xl text-white mb-3">{products[2].name}</h3>
            <p className="text-white/70 mb-4">{products[2].description}</p>
            <div className="space-y-2">
              {products[2].features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-white/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* NEO */}
        <div className="lg:col-span-1 bg-gradient-to-br from-[#0F2847] to-[#0A1628] rounded-2xl p-8 border border-white/10 hover:border-[#0EA5E9]/50 transition-all group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${products[3].color} flex items-center justify-center mb-4 shadow-lg`}>
              <NeoIcon size={28} className="text-white" />
            </div>
            <h3 className="text-2xl text-white mb-3">{products[3].name}</h3>
            <p className="text-white/70 mb-4">{products[3].description}</p>
            <div className="space-y-2">
              {products[3].features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-white/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Matrix */}
        <div className="lg:col-span-2 bg-gradient-to-br from-[#0F2847] to-[#0A1628] rounded-2xl p-8 border border-white/10 hover:border-[#0EA5E9]/50 transition-all group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${products[4].color} flex items-center justify-center mb-4 shadow-lg`}>
                <MatrixIcon size={28} className="text-white" />
              </div>
              <h3 className="text-2xl text-white mb-3">{products[4].name}</h3>
              <p className="text-white/70 mb-4">{products[4].description}</p>
              <div className="flex flex-wrap gap-4">
                {products[4].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="px-6 py-3 bg-[#0EA5E9] hover:bg-[#0284C7] text-white rounded-lg transition-colors shadow-lg whitespace-nowrap">
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
