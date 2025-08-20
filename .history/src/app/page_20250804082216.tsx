// components
import Header from "@/components/header";
import BestSellers from "./_components/BestSellers";
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <main>
      <div className="bg-[url('/assets/images/burger-cover.jpg')] bg-cover bg-no-repeat bg-center h-[100vh]">
        <Header />
        <Hero />
      </div>
      <BestSellers />
    </main>
  );
}
