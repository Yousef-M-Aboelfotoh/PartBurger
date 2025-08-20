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
              <PickSize sizes={sizes} />
            </div>
            <div>
              <Label>Extra Ingredian</Label>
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

function PickSize({ sizes }: { sizes: any }) {
  return (
    <RadioGroup defaultValue="comfortable">
        {sizes.map(size =>(
            <div className="flex items-center gap-3">
        <RadioGroupItem value={size.name} id="r1" />
        <Label htmlFor="r1">{size.name}</Label>
      </div>
        ))}
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  );
}
