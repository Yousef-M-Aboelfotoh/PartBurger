import { Routes } from "@/constants/enums";
import MainHeading from "../main-heading";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import storeImg from "`/public/assets/images/store.png";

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
        <div className="mt-8 flex justify-between ">
          {branchs.map((branc) => (
            <section key={branc.id}>
              <div className=" border border-gray-300 rounded-lg p-4 shadow lg:w-[30%]">
                <div className="w-full">
                  <Image
                    src="https://img.freepik.com/free-vector/blackboard-background-with-burger_23-2148907814.jpg"
                    alt="Branch Name"
                    fill
                    priority
                    className="object-contain w-[100%] h-[50px]"
                  />
                </div>
                <div>
                  <h2>{branc.name}</h2>
                  <p>{branc.localtion}</p>
                  <div>
                    <div className="flex gap-4">
                      {/* Google Maps Button */}
                      <a
                        href={`${branc.maps}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow-md hover:bg-blue-700 transition"
                      >
                        <MapPin className="w-5 h-5" />
                        Google Maps
                      </a>

                      {/* WhatsApp Button */}
                      <a
                        href={`https://wa.me/${branc.Phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl shadow-md hover:bg-green-600 transition"
                      >
                        <MessageCircle className="w-5 h-5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
