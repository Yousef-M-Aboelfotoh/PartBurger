import MainHeading from "@/components/main-heading";
import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";

const Contact = async () => {
  return (
    <section className="section-gap" id={Routes.CONTACT}>
      <div className="container text-center">
        <MainHeading subTitle={"contact"} title={"Contact Us"} />
      </div>
    </section>
  );
};

export default Contact;
