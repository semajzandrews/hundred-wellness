import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Story from "./components/Story";
import Offer from "./components/Offer";
import Ritual from "./components/Ritual";
import Reviews from "./components/Reviews";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import CallFab from "./components/CallFab";

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <Offer />
      <Ritual />
      <Reviews />
      <Visit />
      <Footer />
      <CallFab />
    </main>
  );
}
