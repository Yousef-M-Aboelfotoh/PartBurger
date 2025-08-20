"use client";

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
} from "@/components/ui/dialog"


function AddToCartButton() {
  return (

    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button
    //   type="button"
    //   size="lg"
    //   className="mt-4 text-white rounded-full !px-8"
    // >
    //   <span>Add To Cart</span>
    // </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
             test
            </div>
           
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
    // <Button
    //   type="button"
    //   size="lg"
    //   className="mt-4 text-white rounded-full !px-8"
    // >
    //   <span>Add To Cart</span>
    // </Button>
  );
}

export default AddToCartButton;


