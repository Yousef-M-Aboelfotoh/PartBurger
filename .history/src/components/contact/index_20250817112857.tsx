import MainHeading from "@/components/main-heading";
import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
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
          <div className=" border border-gray-300 rounded-lg p-4 shadow ">
            <div className="">
              <Image src="`/public/assets/images/store.png" alt="Branch Name" />
            </div>
            <div>
              <h2></h2>
              <p></p>
              <div>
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
      </div>
    </section>
  );
};

export default Contact;
