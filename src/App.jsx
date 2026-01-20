import Navbar from "./components/Navbar";
import FloatingCTA from "./components/FloatingCTA";
import SectionOne from "./sections/SectionOne";
import SectionTwo from "./sections/SectionTwo";
import SectionThree from "./sections/SectionThree";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <SectionOne />
        <SectionTwo />
        <SectionThree />
        <FloatingCTA />
      </main>
    </>
  );
}
