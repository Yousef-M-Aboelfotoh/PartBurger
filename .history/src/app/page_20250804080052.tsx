// components
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <main>
      <div className="cover">
        <Hero />
        <BestSellers />
      </div>
    </main>
  );
}
