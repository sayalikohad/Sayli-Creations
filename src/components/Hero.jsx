import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "./Header";
import heroBanner from "../assets/images/hero-banner.webp";

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[650px] lg:min-h-[700px] 2xl:min-h-[780px] bg-cover bg-center flex items-center justify-center py-8 md:py-10 lg:py-[42px]"
      style={{
        backgroundImage: `url(${heroBanner})`,
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/25"></div>

      {/* Glass Container */}
      <div className="relative z-10 w-[92%] max-w-[1800px] min-h-[570px] lg:min-h-[600px] 2xl:min-h-[640px] rounded-[24px] bg-white/10 border border-white/10 backdrop-blur-[2px] shadow-2xl flex flex-col">

        <Header />

        {/* Main Heading */}
        <div className="text-center px-4 pt-8 md:pt-12">

          <p className="text-white text-sm md:text-xl lg:text-2xl font-medium flex items-center justify-center gap-2">

            <span className="text-yellow-300">-◆</span>

            Corporate Gifts, Kits & Merch

            <span className="text-yellow-300">◆-</span>

          </p>

          <h1 className="font-heading text-white text-[36px] sm:text-[46px] lg:text-[60px] 2xl:text-[68px] font-semibold leading-[1.08] mt-5 max-w-[900px] mx-auto">
            Turn moments into
            <br className="hidden md:block" />
            {" "}memories with Giftative.!!
          </h1>

        </div>

        {/* Bottom Content */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 px-6 md:px-12 lg:px-14 mt-auto pt-12 pb-12 lg:pb-24">

          <p className="text-white/95 text-sm md:text-base lg:text-[17px] leading-relaxed max-w-[430px]">

            From festive drops to employee milestones, we
            craft branded gifts and seasonal kits that
            celebrate people, not just events. Premium
            quality, beautifully packaged, delivered worldwide.

          </p>

          <Link
            to="/home-decor"
            className="group flex items-center gap-4 bg-brand-cream text-black rounded-full pl-5 pr-2 py-2 shadow-lg hover:bg-white transition-all"
          >

            <span className="font-heading text-lg lg:text-[22px] font-bold">
              Explore Our Product
            </span>

            <span className="w-11 h-11 lg:w-12 lg:h-12 bg-brand-green text-white rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">

              <ArrowUpRight size={30} strokeWidth={2.5} />

            </span>

          </Link>

        </div>
      </div>
    </section>
  );
}