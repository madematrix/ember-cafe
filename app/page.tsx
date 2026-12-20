import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import MenuPreview from "@/components/sections/MenuPreview";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import NightNow from "@/components/sections/NightNow";
import Reservation from "@/components/sections/Reservation";
import Location from "@/components/sections/Location";

/** One café day, in chapters: doors open, morning, lunch, golden hour, evening, right now, tomorrow. */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <Gallery />
      <Reviews />
      <NightNow />
      <Reservation />
      <Location />
    </>
  );
}
