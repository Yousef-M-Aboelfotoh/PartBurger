import MainHeading from "@/components/main-heading";
import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import Image from "next/image";
import { getuid } from "process";

const Contact = async () => {
  const locale = await getCurrentLocale();
  const {} = await getTrans(locale);
  const branchs = [
    {
      name: "Kabra",
      localtion: "",
      Phone: "",
      id: process.getuid(),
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
            <div></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
