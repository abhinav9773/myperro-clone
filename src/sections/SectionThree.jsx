import collar from "../assets/collar.svg";
import base from "../assets/base.svg";
import shield from "../assets/shield.webp";
import features from "../assets/features.png";

export default function SectionThree() {
  return (
    <section className="h-screen bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 h-full relative">
        <h2 className="absolute top-12 left-1/2 -translate-x-1/2 text-5xl font-extrabold tracking-tight">
          THE <span className="text-gray-400">FUTURE</span> OF PET CARE
        </h2>

        <div className="absolute top-28 right-20 text-right max-w-xs">
          <div className="flex justify-end mb-4">
            <img src={shield} alt="Shield" className="w-14" />
          </div>

          <h3 className="font-bold text-lg mb-2">
            Stay Linked. Stay Informed.
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Elevate confidence in pet care with MyPerro Smart Collars
          </p>
        </div>

        <div className="absolute bottom-60 left-6 max-w-sm">
          <img src={features} alt="Features" className="w-36 mb-6" />

          <p className="text-gray-600 leading-relaxed">
            Our smart collars offer you peace of mind with real-time tracking
            and health insights for your pets.
          </p>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={collar}
            alt="Smart Collar"
            className="w-[520px] rotate-[-2deg] relative z-20"
          />

          <img
            src={base}
            alt="Base"
            className="absolute left-0 bottom-20 w-[780px] z-10"
          />
        </div>
      </div>
    </section>
  );
}
