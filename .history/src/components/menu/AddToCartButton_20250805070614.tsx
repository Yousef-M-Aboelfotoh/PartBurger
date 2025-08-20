"use client";

import Image from "next/image";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "../ui/label";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatCurrency } from "@/lib/formatter";

function AddToCartButton({ item }: { item: any }) {
  const sizes = [
    {
      id: crypto.randomUUID(),
      name: "small",
      price: 0,
    },
    {
      id: crypto.randomUUID(),
      name: "Medium",
      price: 4,
    },
    {
      id: crypto.randomUUID(),
      name: "Large",
      price: 8,
    },
  ];

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button
            type="button"
            size="lg"
            className="mt-4 text-white rounded-full !px-8"
          >
            <span>Add To Cart</span>
          </Button>
        </DialogTrigger>
        {/* dialog content */}
        <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
          {/*  dialog Header  */}
          <DialogHeader className="flex items-center">
            <Image src={item.image} alt={item.name} width={200} height={200} />
            <DialogTitle>{item.name}</DialogTitle>
            <DialogDescription className="text-center">
              {item.description}
            </DialogDescription>
          </DialogHeader>
          {/* ===== dialog Header ===== */}
          {/* main content */}
          <div className="space-y-10">
            <div className="space-y-4 text-center ">
              <Label className="flex justify-center" htmlFor="">
                Pick Size
              </Label>
              <PickSize sizes={sizes} item={item} />
            </div>
            <div>
              <Label>Eny Extras ?</Label>
              <Extras />
            </div>
          </div>
          {/* ===== main content ===== */}

          {/* Fooooter */}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add To Cart</Button>
          </DialogFooter>
          {/* ===== Fooooter ===== */}
        </DialogContent>
        {/* ===== dialog content ===== */}
      </form>
    </Dialog>
  );
}

export default AddToCartButton;

function PickSize({ sizes, item }: { sizes: any; item: any }) {
  return (
    <RadioGroup defaultValue="comfortable">
      {sizes.map((size) => (
        <div
          key={size.id}
          className="flex items-center space-x-2 border border-gray-100 rounded-md p-4"
        >
          <RadioGroupItem value={size.name} id={size.id} />
          <Label htmlFor={size.id}>
            {size.name} - {formatCurrency(size.price + item.basePrice)}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}


function 
function PickSize({ sizes, item }: { sizes: any; item: any }) {
  return (
    <RadioGroup defaultValue="comfortable">
      {sizes.map((size) => (
        <div
          key={size.id}
          className="flex items-center space-x-2 border border-gray-100 rounded-md p-4"
        >
          <RadioGroupItem value={size.name} id={size.id} />
          <Label htmlFor={size.id}>
            {size.name} - {formatCurrency(size.price + item.basePrice)}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}({ sizes, item }: { sizes: any; item: any }) {
  return (
    <RadioGroup defaultValue="comfortable">
      {sizes.map((size) => (
        <div
          key={size.id}
          className="flex items-center space-x-2 border border-gray-100 rounded-md p-4"
        >
          <RadioGroupItem value={size.name} id={size.id} />
          <Label htmlFor={size.id}>
            {size.name} - {formatCurrency(size.price + item.basePrice)}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
