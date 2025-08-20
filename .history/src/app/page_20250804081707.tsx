// components
import Header from "@/components/header";
import BestSellers from "./_components/BestSellers";
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <main>
      <div className="bg-[url('/images/bg-pattern.png')] bg-cover bg-no-repeat bg-center">
        <Header />
        <Hero />
      </div>
      <BestSellers />
    </main>
  );
}
