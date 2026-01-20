import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastScrollY.current + 10) {
        setVisible(false);
      } else if (currentY < lastScrollY.current - 10) {
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        w-full
        bg-[#f3f2ed]
        z-50
        transition-transform
        duration-300
        ${visible ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 h-[80px] flex items-center justify-between shadow-sm">
        <img src={logo} alt="MyPerro" className="h-18" />

        <div className="flex items-center gap-12 text-lg font-medium">
          <span className="text-orange-500">PRODUCT</span>
          <span>ABOUT US</span>
          <span>BLOGS</span>
        </div>

        <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-3">
          JOIN OUR WAITLIST
          <span className="bg-black w-7 h-7 rounded-full flex items-center justify-center">
            ↗
          </span>
        </button>
      </div>
    </nav>
  );
}
