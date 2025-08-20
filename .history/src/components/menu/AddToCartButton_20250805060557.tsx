"use client";

import { Button } from "../ui/button";

function AddToCartButton() {
  return (
    <Button
      type="button"
      size="lg"
      className="mt-4 text-white rounded-full !px-8"
    >
        <span>{translations.addTo}</span>
    </Button>
  );
}

export default AddToCartButton;
