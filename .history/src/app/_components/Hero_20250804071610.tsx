// next image component helps img sizeing and frams
import Image from "next/image";

function Hero() {
  return (
    <section>
      <div className="container">
        <div></div>
        <div>
            <Image src='assets\images\burger-hero.png/' alt="Burger" fill loader="eager">
        </div>
      </div>
    </section>
  );
}

export default Hero;
