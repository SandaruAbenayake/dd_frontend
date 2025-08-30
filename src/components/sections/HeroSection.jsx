// src/components/sections/HeroSection.jsx
import { PlayCircleIcon } from "lucide-react";
import DDLogo from "../DDLogo"; // Adjust path if needed

const Button = ({ variant, children }) => {
  const base =
    "rounded-full py-2 px-6 text-base font-semibold transition duration-200";
  const styles =
    variant === "primary"
      ? "bg-black text-white hover:bg-gray-800"
      : "bg-white border border-black text-black hover:bg-gray-100";
  return <button className={`${base} ${styles}`}>{children}</button>;
};

const HeroSection = () => {
  return (
    <section className="relative bg-gray-100 pt-32 pb-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading and CTA */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            STYLE THAT MOVES WITH YOU
            <br />
            COMFORT MEETS CONFIDENCE
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Explore everyday essentials, effortless fits, and timeless looks
            made for wherever life takes you.
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <Button variant="primary">SHOP CASUALS</Button>
            <Button variant="secondary">LOOKBOOK</Button>
          </div>
        </div>

        {/* Grid layout: Left - Center - Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left - Testimonials */}
          <div className="md:col-span-3 space-y-6">
            <div className="flex -space-x-2 mb-4">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="User 1"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                alt="User 2"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="User 3"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
            </div>
            <p className="text-sm text-gray-700">
              “These pieces feel as good as they look. From work-from-home to
              weekend getaways, I'm obsessed.”
            </p>
          </div>

          {/* Center - 3D Logo */}
          <div className="md:col-span-6 flex justify-center items-center min-h-[300px]">
            <div className="text-188xl md:text-188xl lg:text-189xl">
              <DDLogo />
            </div>
          </div>

          {/* Right - Video play icon */}
          <div className="md:col-span-3">
            <div className="relative bg-gray-800 rounded-lg overflow-hidden aspect-video shadow-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play video"
                  className="text-white hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-full"
                >
                  <PlayCircleIcon size={56} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
