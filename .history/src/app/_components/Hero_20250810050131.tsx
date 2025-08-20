// next image component helps img sizeing and frams
import Link from "@/components/link";
import { buttonVariants } from "@/components/ui/button";
import { Routes, Languages } from "@/constants/enums";
import { ArrowRightCircle } from "lucide-react";

import Image from "next/image";

function Hero() {
  return (
    <section className={`section-gap bg-[ur]`}>
      <div className="container grid grid-cols-1 md:grid-cols-2">
        <div className="md:py-12 ">
          {/* <h1 className="text-4xl font-semibold text-secondary">Part Burger</h1> */}
          <h1 className="text-5xl font-extrabold text-primary drop-shadow-xl">
            Part Burger
          </h1>
          <p className="text-accent my-4">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Consequatur aperiam ea, quam modi alias vel cumque consectetur ullam
            sed culpa impedit accusamus repellat itaque, dolor similique?
            Consectetur consequatur vel velit ipsa recusandae a quis facilis
            animi, aliquid unde culpa corrupti eaque debitis mollitia voluptas
            quaerat, minima sunt sint hic at fugiat rerum laboriosam rem iusto?
            Eos labore quas vitae autem perspiciatis distinctio saepe voluptates
            quasi assumenda quam, nam dolores esse consequatur accusamus
            mollitia? Voluptas sapiente laudantium iure beatae dolorum aperiam
            dolorem saepe ratione ex dolor impedit, vero similique tempore
            praesentium, blanditiis quam neque id totam eaque deleniti amet at
            perspiciatis.
          </p>
          {/* hero button */}
          <div className="flex items-center gap-5">
            <Link
              href={`/${Routes.MENU}`}
              className={`${buttonVariants({
                size: "lg",
              })} space-x-2 !px-4 !rounded-full uppercase`}
            >
              order now...
              <ArrowRightCircle className={`!w-5 !h-5 rotate-180 }`} />
            </Link>
            <Link
              href={`/${Routes.ABOUT}`}
              className="flex gap-2 items-center text-black hover:text-primary duration-200 transition-colors font-semibold"
            >
              learn more !
              <ArrowRightCircle className={`!w-5 !h-5rotate-180`} />
            </Link>
          </div>
          {/* ========= hero button ========= */}
        </div>
        <div className="relative hidden md:block">
          <Image
            src="/assets/images/burger-hero.png"
            alt="Burger"
            fill
            priority
            loading="eager"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
