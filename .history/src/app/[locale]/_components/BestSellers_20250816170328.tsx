import MainHeading from "@/components/main-heading";
import Menu from "@/components/menu";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { getBestSellers } from "@/server/db/products";

async function BestSellers() {
  const bestSellers = await getBestSellers(3);
  const locale = await getCurrentLocale();
  const { sections } = await getTrans(locale);
  return (
    <section className="section-gap">
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading
            title={sections.bestSellers}
            subTitle={sections.checkout}
          />
        </div>
        <Menu items={bestSellers} />
      </div>
    </section>
  );
}

export default BestSellers;
