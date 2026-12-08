import Hero from "../components/Hero";
import Categories from "../components/Categories";
import About from "../components/About";
import Collection from "../components/Collection";

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <About />
      <Collection />
    </main>
  );
}