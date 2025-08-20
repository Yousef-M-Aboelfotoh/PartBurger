import MainHeading from "@/components/main-heading";
import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";

const Contact = async () => {
  const locale = await getCurrentLocale();
  const {} = await getTrans(locale);
  const branchs = [
    {
      name: "delimaya",
      localtion: "",
      Phone: "",
      id: "1",
    },
  ];
  return (
    <section className="section-gap" id={Routes.CONTACT}>
      <div className="container text-center">
        <MainHeading subTitle={"contact"} title={"Contact Us"} />
        <div className="mt-8 flex">
          {branchs.map(() => (
            <div className=" border border-gray-300 rounded-lg p-4 shadow ">
              <div className="w-full">
                <Image
                  src="`/public/assets/images/store.png"
                  alt="Branch Name"
                  fill
                />
              </div>
              <div>
                <h2></h2>
                <p></p>
                <div>
                  <div className="flex gap-4">
                    {/* Google Maps Button */}
                    <a
                      href="https://www.google.com/maps?q=24.7136,46.6753"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow-md hover:bg-blue-700 transition"
                    >
                      <MapPin className="w-5 h-5" />
                      Google Maps
                    </a>

                    {/* WhatsApp Button */}
                    <a
                      href="https://wa.me/966500000000"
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
