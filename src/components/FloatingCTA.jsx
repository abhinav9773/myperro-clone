import { useEffect, useState } from "react";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.9) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]">
      <button className="bg-orange-500 text-white px-10 py-5 rounded-full text-sm font-bold flex items-center gap-4 shadow-xl hover:bg-orange-600 transition">
        JOIN OUR WAITLIST
        <span className="bg-black w-8 h-8 rounded-full flex items-center justify-center">
          ↗
        </span>
      </button>
    </div>
  );
}
