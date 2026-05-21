import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Header() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0.03)", "rgba(0, 0, 0, 0.6)"]
  );

  return (
    <motion.header
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-[100] backdrop-blur-xl border-b border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
          <span className="font-bold tracking-widest text-xs uppercase text-white">
            Ambient D
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {["System", "Operations", "Intelligence", "Contact"].map((item, idx) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="text-xs font-semibold tracking-widest uppercase text-white/50 hover:text-white transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <Button
          variant="outline"
          className="border-white/20 bg-transparent hover:border-[#00ff41]/60 hover:bg-[#00ff41]/10 hover:text-[#00ff41] text-white transition-all text-xs tracking-widest uppercase font-semibold h-9 px-6 rounded-none"
        >
          Book a Call
        </Button>
      </div>
    </motion.header>
  );
}
