import Link from 'next/link';
import { ArrowRight, Terminal, Cpu, Shield, Globe, Zap } from 'lucide-react';
import NavBar from '@/components/NavBar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-blue-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <NavBar />

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center">
          <div className="mb-6 px-3 py-1 bg-white/5 border border-white/10 rounded-full flex items-center gap-2 backdrop-blur-sm animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-medium text-gray-300">OpenClaw v2.0 Now Available</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent">
            Deploy Autonomous Agents <br className="hidden md:block" />
            in <span className="text-blue-500">Seconds</span>.
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
            Provision dedicated VPS infrastructure for your OpenClaw bots instantly.
            Secure, scalable, and fully managed through a beautiful dashboard.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] group"
            >
              Start Deploying <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://github.com/Start-Antigravity/OpenClaw"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all backdrop-blur-sm"
            >
              <Terminal className="w-5 h-5 text-gray-400" /> View Documentation
            </a>
          </div>

          {/* Hero Visual */}
          <div className="mt-20 w-full max-w-5xl relative">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl -z-10 rounded-full" />
            <div className="rounded-2xl border border-white/10 bg-[#121214]/80 backdrop-blur-xl p-2 shadow-2xl">
              <div className="rounded-xl bg-[#0A0A0B] border border-white/5 p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {/* Visual Mockups */}
                <div className="col-span-1 space-y-4">
                  <div className="h-2 w-20 bg-gray-800 rounded-full" />
                  <div className="space-y-2">
                    <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                          <Cpu size={16} />
                        </div>
                        <div className="text-xs text-gray-400">Instance: s-1vcpu-1gb</div>
                      </div>
                      <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-blue-500" />
                      </div>
                    </div>
                    <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                          <Zap size={16} />
                        </div>
                        <div className="text-xs text-gray-400">Tokens: 45K / 100K</div>
                      </div>
                      <div className="text-lg font-bold">45.2%</div>
                    </div>
                  </div>
                </div>
                <div className="col-span-2 bg-[#0F0F11] rounded-lg border border-white/5 p-4 font-mono text-sm text-gray-400 overflow-hidden">
                  <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-xs text-gray-600">terminal — -zsh</span>
                  </div>
                  <div className="space-y-1">
                    <p><span className="text-green-500">➜</span> <span className="text-blue-400">~</span> antigravity deploy --model=gpt-4</p>
                    <p className="text-gray-500">Initializing environment...</p>
                    <p className="text-gray-500">[+] Validating credits... <span className="text-green-500">OK</span></p>
                    <p className="text-gray-500">[+] Provisioning DigitalOcean Droplet... <span className="text-green-500">OK</span></p>
                    <p className="text-gray-500">[+] Injecting User Data... <span className="text-green-500">OK</span></p>
                    <p><span className="text-green-500">✔</span> Agent deployed successfully at <span className="text-blue-400 underline">164.20.1.15</span></p>
                    <p className="animate-pulse">_</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything needed for production agents.</h2>
            <p className="text-gray-400">Built for developers who demand control and performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Globe className="w-6 h-6 text-blue-400" />,
                title: "Global Distribution",
                desc: "Deploy your agents in any DigitalOcean region with a single click. Low latency, high availability."
              },
              {
                icon: <Shield className="w-6 h-6 text-purple-400" />,
                title: "Sandboxed Security",
                desc: "Each agent runs in its own isolated VPS. Your API keys never leave the secure billing proxy."
              },
              {
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                title: "managed Scaling",
                desc: "Upgrade resources on the fly. From 1 vCPU prototypes to 32-core production beasts."
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-black/50 flex items-center justify-center mb-4 border border-white/5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 bg-black/20">
          <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-500">Antigravity</span>
              <span className="text-gray-700">© 2024</span>
            </div>
            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
