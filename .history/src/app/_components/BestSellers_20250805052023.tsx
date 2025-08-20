import MainHeading from "@/components/main-heading";
import React from "react";

function BestSellers() {
  const bestSellers = [
    {
      id:crypto.randomUUID() ,
      name : "chicken Burger" ,
      description : "Chee"
    }
  ]
  return (
    <section>
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading title="Our Best Sellers" subTitle="Check Out" />
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
