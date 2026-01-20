import dogImage from "../assets/dog.webp";
import infoImage from "../assets/info-card.webp";

export default function SectionOne() {
  return (
    <section className="h-screen bg-[#f3f2ed] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 h-full relative">
        {/* BIG HEADLINE */}
        <h1
          className="
            absolute
            left-6
            top-12
            text-[120px]
            font-extrabold
            text-[#1f1f1f]
            tracking-tight
            whitespace-nowrap
            z-10
          "
        >
          SMART <span className="ml-6">COLLARS</span>
        </h1>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 pt-[220px] h-full">
          <div className="relative z-30">
            <div className="flex items-center gap-4 mb-6 ">
              <span className="italic text-4xl text-gray-600">for</span>
              <span className="bg-[#e9a15b] text-white px-8 py-3 rounded-lg text-4xl font-semibold tracking-wide">
                HAPPIER PETS
              </span>
            </div>

            <div className="mt-16 bg-[#2b2b2b] text-white rounded-2xl p-7 w-[380px] flex gap-6 items-center">
              <p className="text-sm leading-relaxed">
                REDEFINING THE FUTURE OF PET CARE WITH OUR
                <span className="text-[#f59e0b] font-semibold"> NEXT-GEN </span>
                SMART COLLARS
              </p>

              <img
                src={infoImage}
                alt="Dogs running"
                className="w-36 h-20 rounded-lg object-cover shrink-0"
              />
            </div>

            {/* BUTTON */}
            <button className="mt-10 bg-orange-500 text-white px-14 py-5 rounded-full text-sm font-bold flex items-center gap-4 hover:bg-orange-600 transition">
              JOIN OUR WAITLIST
              <span className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center">
                ↗
              </span>
            </button>
          </div>
        </div>

        {/* DOG IMAGE */}
        <img
          src={dogImage}
          alt="Dog wearing smart collar"
          className="
            absolute
            right-0
            bottom-0
            max-h-[90%]
            translate-x-24
            z-20
            object-contain
          "
        />
      </div>
    </section>
  );
}
