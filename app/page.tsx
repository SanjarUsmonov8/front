import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  return(
    <div className="px-42">
      <Navbar/>
      <Hero/>
    </div>
  )
}