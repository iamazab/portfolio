import { Header } from "@/components/ui/Actions";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/features/work/Work";
import { Skills, About } from "@/features/profile/Background";
import { Contact } from "@/features/contact/Contact";
export default function Home() {
  return (
    <div className="portfolio" id="top">
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Skills />
        <About />
      </main>
      <Contact />
    </div>
  );
}
