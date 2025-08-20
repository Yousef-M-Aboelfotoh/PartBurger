// next image component helps img sizeing and frams
import Link from "@/components/link";
import { buttonVariants } from "@/components/ui/button";
import { Routes, Languages } from "@/constants/enums";
import { ArrowRightCircle } from "lucide-react";
import img from "/public/assets/images/burger-cover.jpg";
import Image from "next/image";

function Hero() {
  return (
    <section className={`section-gap`}>
      <div className="container grid grid-cols-1 md:grid-cols-2 ">
        <div className="md:py-12 ">
          {/* <h1 className="text-4xl font-semibold text-primary h-15"> */}
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 text-transparent bg-clip-text">
            Part Burger
          </h1>
          {/* <p className="text-accent my-4 h-90  leading-relaxed"> */}
          <p className="text-white leading-relaxed drop-shadow-md h-90  leading-relaxed">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
            maiores corporis dicta magnam quia assumenda perferendis quae
            architecto nihil velit molestiae explicabo culpa cupiditate nemo
            odio, eos unde sed, et quis dolores dolorum optio tempore ipsa? Illo
            accusantium repudiandae, mollitia iste veritatis facilis vel
            distinctio! Veniam laborum, ea, maiores sed sint explicabo dolores
            veritatis dicta dolor, quidem quasi perferendis magnam!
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
        {/* <div className="relative hidden md:block">
          <Image
            src="/assets/images/burger-hero.png"
            alt="Burger"
            fill
            priority
            loading="eager"
            className="object-contain"
          />
        </div> */}
      </div>
    </section>
  );
}

export default Hero;
