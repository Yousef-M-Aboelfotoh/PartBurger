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

function AddToCartButton({ item }: { item: any }) {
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
          <div>
            <div>
                Edit
            </div>
            <div>
                Extra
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
