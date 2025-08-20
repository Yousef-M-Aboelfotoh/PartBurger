import MainHeading from "@/components/main-heading";
import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

const Contact = async () => {
  const locale = await getCurrentLocale();
  const {} = await getTrans(locale);
  const branchs = [
    {
      name : "Kabra",
      localtion : "",
      Phone : "",

    }
  ]
  return (
    <section className="section-gap" id={Routes.CONTACT}>
      <div className="container text-center">
        <MainHeading subTitle={"contact"} title={"Contact Us"} />
        <div className="mt-8 flex">
          <div className=" border border-gray-300 rounded-lg p-4 shadow ">
<div class="card">
                                    <img class="card-img-top img-fluid" src="assets/images/small/img-1.jpg" alt="Card image cap">
                                    <div class="card-body">
                                        <h4 class="card-title">Card title</h4>
                                        <p class="card-text">Some quick example text to build on the card title and make
                                            up the bulk of the card's content.</p>
                                        <a href="#" class="btn btn-primary waves-effect waves-light">Button</a>
                                    </div>
                                </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
