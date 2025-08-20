// next image component helps img sizeing and frams
import Image from "next/image";

function Hero() {
  return (
    <section className="flex justify-between items-center">
      <div className="container grid grid-cols-1 md:grid-cols-2">
        <div className="md:py-12 ">
          <h1>{title}</h1>
        </div>
        <div className="relative hidden md:block">
          <Image
            src="/assets/images/burger-hero.png"
            alt="Burger"
            fill
            priority
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
