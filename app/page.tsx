import Faq from "./components/Faq";
import Hero from "./components/Hero";



export default function Home() {
  return (
    <div className="max-w-full h-full">
      <Hero />
      <Faq />
    </div>
  );
}
