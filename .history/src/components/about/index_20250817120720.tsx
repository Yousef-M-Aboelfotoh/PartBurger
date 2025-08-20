import { Routes } from "@/constants/enums";
import MainHeading from "../main-heading";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import storeImg from "`/public/assets/images/store.png";
import { Button } from "../ui/button";

async function About() {
  const locale = await getCurrentLocale();
  const {} = await getTrans(locale);
  const branchs = [
    {
      name: "delimaya",
      localtion: "",
      Phone: "",
      id: crypto.randomUUID(),
      maps: "https://maps.app.goo.gl/7XAaxPqxtm3uheGZ8",
    },
  ];
  return (
    <section className="section-gap" id={Routes.ABOUT}>
      <div className="container text-center">
        <MainHeading subTitle="Our Story" title="About Us" />
        {branchs.map((branch) => (
          <div
            key={branch.id}
            className="flex flex-col border border-amber-50 shadow-2xl"
          >
            <div>
              <h2>{branch.name}</h2>
              <p>{branch.localtion}</p>
            </div>
            <div>
              <a href={`https://wa.me/${branch.Phone}`}>
                <Button variant="outline">
                  <MessageCircle className="w-5 h-5" />
                  whats App
                </Button>
              </a>
              <a href={`https://wa.me/${branch.Phone}`}>
                <Button variant="outline">
                  <MessageCircle className="w-5 h-5" />
                  whats App
                </Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
