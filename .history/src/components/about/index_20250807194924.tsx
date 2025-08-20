import { Routes } from "@/constants/enums";
import MainHeading from "../main-heading";

async function About() {
  return (
    <section className="section-gap" id={Routes.ABOUT}>
      <div className="container text-center">
        <MainHeading subTitle="Our Story" title="About Us" />
        <div className="text-accent max-w-md mx-auto mt-4 flex flex-col gap-4">
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere
            maiores eius tempora molestiae incidunt minima, fuga deserunt.
            Necessitatibus saepe tempore hic eligendi repudiandae iure,
            accusamus recusandae nihil, neque dignissimos ratione!
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere
            maiores eius tempora molestiae incidunt minima, fuga deserunt.
            Necessitatibus saepe tempore hic eligendi repudiandae iure,
            accusamus recusandae nihil, neque dignissimos ratione!
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
