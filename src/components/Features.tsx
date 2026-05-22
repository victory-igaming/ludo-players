import {
  Trophy,
  ShieldCheck,
  Users,
  Smartphone,
} from "lucide-react";
import MotionSection from "./MotionSection";

const features = [
  {
    icon: Trophy,
    title: "1 Million+ Downloads",
    desc: "Join a massive global community of Ludo enthusiasts enjoying exciting multiplayer matches every single day.",
    urls:"https://indno1.com/?popup=promotions"
  },
  {
    icon: Users,
    title: "Play With Friends",
    desc: "Create private rooms, share room codes, and challenge your friends or family anytime without limits.",
    urls:"https://indno1.com/?popup=promotions"
  },
  {
    icon: ShieldCheck,
    title: "Safe & Fair Gameplay",
    desc: "Enjoy smooth, secure, and fair multiplayer matches designed for uninterrupted entertainment and competitive fun.",
    urls:"https://indno1.com/?popup=promotions"
  },
  {
    icon: Smartphone,
    title: "Play On Any Device",
    desc: "Access Ludo Players seamlessly on smartphones, tablets, and laptops wherever you go.",
    urls:"https://indno1.com/?popup=promotions"
  },
];

export default function Features() {
  return (
    <MotionSection
      id="features"
      className="py-28 bg-[#090909] relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[-120px] w-[350px] h-[350px] bg-yellow-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-[-120px] w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div id="features" className="text-center mb-20">
          <span className="text-yellow-400 uppercase tracking-[4px] text-sm">
            Why Players Love Ludo Players
          </span>

          <h2 className="text-5xl font-black mt-4 leading-tight">
            Experience The Best Free Online Ludo Game
            <span className="text-yellow-400"> Ludo Players</span>
          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 mt-6 leading-8">
            Whether you want to relive childhood memories or compete with players worldwide, Ludo Players delivers a fast, fun, and secure multiplayer experience across all devices.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-gradient-to-b from-zinc-900 to-black border border-white/5 hover:border-yellow-500/30 transition-all duration-300 hover:-translate-y-2"
            >
              <a href={feature.urls}  title={feature.title} target="_blank"  rel="noopener noreferrer" className="w-full max-w-xs block" >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 flex items-center justify-center blue-icon-glow mb-6 group-hover:scale-110 transition">
                <feature.icon className="text-cyan-400" size={30} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-7 text-sm">
                {feature.desc}
              </p>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Info Section */}
        <div className="mt-24 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div id="leaderboard">
            <span className="text-yellow-400 uppercase tracking-[3px] text-sm">
              About Ludo Players
            </span>

            <h3 className="text-4xl font-black mt-4 leading-tight">
              Rediscover The Classic Board Game In A Modern Digital Experience
              <span className="text-yellow-400"> Now Online</span>
            </h3>

            <p className="text-gray-400 mt-6 leading-8">
              Ludo is one of the world’s most beloved traditional board games, bringing families and friends together for generations. What once required a physical board and dice can now be enjoyed instantly online from anywhere in the world.
            </p>

            <p className="text-gray-400 mt-4 leading-8">
              Ludo Players transforms the classic experience into an exciting multiplayer adventure. Play with random opponents globally or create private rooms for your own game nights. With smooth gameplay, quick matchmaking, and zero hidden charges, the fun never stops.
            </p>
          </div>

          {/* Right Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            {[
              {
                number: "1M+",
                label: "App Downloads",
              },
              {
                number: "1L+",
                label: "Active Players",
              },
              {
                number: "24/7",
                label: "Online Matches",
              },
              {
                number: "100%",
                label: "Free To Play",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-yellow-500/20 bg-gradient-to-b from-zinc-900 to-black p-8 text-center"
              >
                <h4 className="text-4xl font-black text-yellow-400">
                  {item.number}
                </h4>

                <p className="text-gray-400 mt-3">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}