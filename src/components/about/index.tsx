import { Routes } from "@/constants/enums";
import MainHeading from "../main-heading";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";

import { Button } from "../ui/button";

async function About() {
  const locale = await getCurrentLocale();
  const {} = await getTrans(locale);
  const branchs = [
    {
      name: "delimaya",
      localtion: "",
      Phone: "+966507117633",
      id: crypto.randomUUID(),
      image:
        "https://img.freepik.com/free-vector/blackboard-background-with-burger_23-2148907814.jpg",
      maps: "https://maps.app.goo.gl/7XAaxPqxtm3uheGZ8",
    },
    {
      name: "delimaya",
      localtion: "",
      Phone: "+966507117633",
      id: crypto.randomUUID(),
      image:
        "https://img.freepik.com/free-vector/blackboard-background-with-burger_23-2148907814.jpg",
      maps: "https://maps.app.goo.gl/7XAaxPqxtm3uheGZ8",
    },
    {
      name: "delimaya",
      localtion: "",
      Phone: "+966507117633",
      id: crypto.randomUUID(),
      image:
        "https://img.freepik.com/free-vector/blackboard-background-with-burger_23-2148907814.jpg",
      maps: "https://maps.app.goo.gl/7XAaxPqxtm3uheGZ8",
    },
  ];
  return (
    <section className="section-gap" id={Routes.ABOUT}>
      <div className="container text-center">
        <MainHeading subTitle="Our Story" title="About Us" />
        <div className="flex flex-wrap justify-around items-center gap-3 mt-5 ">
          {branchs.map((branch) => (
            <div
              key={branch.id}
              className="flex flex-col border border-gray-300 rounded-lg p-4 shadow"
            >
              <div className="relative w-48 h-48 mx-auto">
                {/* image */}
                <Image
                  src={branch.image}
                  alt={branch.name}
                  fill
                  priority
                  className="object-contain"
                />
              </div>
              <div>
                <h2>{branch.name}</h2>
                <p>{branch.localtion}</p>
              </div>
              <div className="mt-3">
                <a href={`https://wa.me/${branch.Phone}`}>
                  <Button variant="outline">
                    <MessageCircle className="w-5 h-5" />
                    whats App
                  </Button>
                </a>
                <a href={`${branch.maps}`}>
                  <Button variant="outline">
                    <MapPin className="w-5 h-5" />
                    google Map
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
