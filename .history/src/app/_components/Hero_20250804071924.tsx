// next image component helps img sizeing and frams
import Image from "next/image";

function Hero() {
  return (
    <section className="flex justify-between items-center">
      <div className="container">
        <div className="fle">

        </div>
        <div>
          <Image
            src="/assets/images/burger-hero.png"
            alt="Burger"
            fill
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
