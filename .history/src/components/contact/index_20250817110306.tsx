import MainHeading from "@/components/main-heading";
import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

const Contact = async () => {
  const locale = await getCurrentLocale();
  const {} = await getTrans(locale);

  return (
    <section className="section-gap" id={Routes.CONTACT}>
      <div className="container text-center">
        <MainHeading subTitle={"contact"} title={"Contact Us"} />
        <div className="mt-8">
          <div className="grid border border-gray-300 rounded-lg p-4 shadow "></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
