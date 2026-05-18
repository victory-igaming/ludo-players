import {
  CreditCard,
  Landmark,
  Wallet,
  BadgeDollarSign,
} from "lucide-react";


export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black border-t border-yellow-500/10 pt-20 pb-10">
      <div className="absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div>
            <h4 className="text-xl font-bold mb-5 text-white">About Us</h4>

            <p className="text-gray-400 leading-7 text-sm">
              Ludo Players by Allinone Techlabs Private Limited is built to bring people together through the timeless excitement of multiplayer Ludo gaming. Our mission is to provide a fun, smooth, and completely free online board game experience for players worldwide.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-2xl" />

              <div className="relative w-32 h-32 rounded-full border border-yellow-500/40 bg-gradient-to-b from-zinc-900 to-black flex items-center justify-center text-yellow-400 text-3xl font-black glow-gold">
                LP
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-5 text-white">Navigation</h4>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {["Home", "Features", "How To Play", "Download App"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-3 text-gray-400 hover:border-yellow-500/30 hover:text-yellow-400 transition"
                  >
                    {item}
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-white/10 bg-zinc-950/70 p-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h4 className="text-lg font-bold text-white">
                Play Online Ludo Anytime
              </h4>

              <p className="text-gray-500 text-sm mt-2">
                Join random players or create a room and invite your friends.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[CreditCard, Wallet, Landmark, BadgeDollarSign].map((Icon, index) => (
                <div
                    key={index}
                    className="h-14 min-w-[130px] rounded-2xl border border-yellow-500/20 bg-zinc-900 flex items-center justify-center gap-2 text-sm font-semibold text-yellow-400"
                >
                    <Icon className="text-yellow-400" size={30} />
                </div>
                ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-8 text-center text-gray-500 text-sm">
          © 2026 Ludo Players. All rights reserved. Built for online multiplayer
          Ludo gaming.
        </div>
      </div>
    </footer>
  );
}
