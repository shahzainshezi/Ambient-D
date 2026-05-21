import { SiX, SiGithub } from "react-icons/si";
import { Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/[0.04] pt-24 pb-0 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
              <span className="text-xl font-bold tracking-widest uppercase text-white">
                Ambient D
              </span>
            </div>
            <p className="text-sm text-white/40 mb-6">Respectfully Rebellious Tech.</p>
          </div>

          <div className="col-span-1">
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-white/50 mb-6">
              System
            </h4>
            <ul className="flex flex-col gap-4">
              {["Autonomous Operator", "Infrastructure Insurgent", "Intelligence Layer"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-white/50 mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-4">
              {["About", "Careers", "Press"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-white/50 mb-6">
              Connect
            </h4>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/50 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full" data-testid="link-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
                <SiX className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
                <SiGithub className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-mono tracking-wider">Ambient D 2026© All rights reserved. Powered by AI</p>
          <p className="text-xs text-white/40 font-mono tracking-wider">Design & Develop by Ambient D</p>
        </div>
      </div>

      {/* Monumental Brand Anchor Text */}
      <div className="w-full mt-10 overflow-hidden select-none pointer-events-none text-center">
        <h2 className="text-[15.5vw] font-black leading-[0.75] tracking-[-0.05em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#00ff41]/35 via-white/[0.04] to-transparent">
          Ambient D
        </h2>
      </div>
    </footer>
  );
}
