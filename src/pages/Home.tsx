import About from "../components/About";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import Skill from "../components/Skill";
import ExpTimeline from "../components/ExpTimeline";
import Contact from "@/components/Contact";
import Portfolio from "@/components/Portfolio";

function Home() {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <About />
            <Skill />
            <Portfolio />
            <ExpTimeline />
            <Contact />
        </div>
    );
}

export default Home;
