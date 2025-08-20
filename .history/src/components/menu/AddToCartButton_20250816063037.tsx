"use client";

import Image from "next/image";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "../ui/label";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatCurrency } from "@/lib/formatter";
import { Checkbox } from "../ui/checkbox";
import { Extra, Size } from "@prisma/client";
import { ProductWithRelations } from "@/types/Product";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addCartItem,
  CartItem,
  removeCartItem,
  removeItemFromCart,
  selectCartItems,
} from "@/redux/features/cart/cartSlice";
import { useState } from "react";
import { getItemQuantity } from "@/lib/Cart";

function AddToCartButton({ item }: { item: ProductWithRelations }) {
  // handle state from store
  const cart = useAppSelector(selectCartItems);
  const dispatch = useAppDispatch();

  // get item quantity
  const quantity = getItemQuantity(item.id, cart);

  // getting default size & Extra
  const defaultSize =
    cart.find((element) => element.id === item.id)?.sizes ||
    item.sizes.find((size) => size.name === "SMALL" || "MEDIUM" || "LARGE");

  const defaultExtras =
    cart.find((element) => element.id === item.id)?.extras || [];

  const [selectedSize, setSelectedSize] = useState<Size>(defaultSize!);
  const [selectedExtra, setSelectedExtra] = useState<Extra[]>(defaultExtras!);

  let totalPrice = item.basePrice;
  if (selectedSize) {
    totalPrice += selectedSize.price;
  }

  if (selectedExtra.length > 0) {
    for (const extra of selectedExtra) {
      totalPrice += extra.price;
    }
  }

  function handleAddToCart() {
    dispatch(
      addCartItem({
        name: item.name,
        id: item.id,
        image: item.image,
        basePrice: item.basePrice,
        sizes: selectedSize,
        extras: selectedExtra,
      })
    );
  }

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
            <Image src={item.image} alt={item.name} width={400} height={200} />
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
              <PickSize
                sizes={item.sizes}
                item={item}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
              />
            </div>
            <div>
              <Label className="flex justify-center">Eny Extras ?</Label>
              <Extras
                extras={item.extras}
                item={item}
                selectedExtra={selectedExtra}
                setSelectedExtra={setSelectedExtra}
              />
            </div>
          </div>
          {/* ===== main content ===== */}

          {/* Fooooter */}
          <DialogFooter>
            {quantity === 0 ? (
              <Button
                type="submit"
                className="w-full h-10"
                onClick={() => handleAddToCart()}
              >
                Add To Cart {formatCurrency(totalPrice)}
              </Button>
            ) : (
              <ChooseQuantity
                item={item}
                quantity={quantity}
                selectedSize={selectedSize}
                selectedExtra={selectedExtra}
              />
            )}
          </DialogFooter>
          {/* ===== Fooooter ===== */}
        </DialogContent>
        {/* ===== dialog content ===== */}
      </form>
    </Dialog>
  );
}

export default AddToCartButton;

function PickSize({
  sizes,
  item,
  selectedSize,
  setSelectedSize,
}: {
  sizes: Size[];
  item: ProductWithRelations;
  selectedSize: Size;
  setSelectedSize: React.Dispatch<React.SetStateAction<Size>>;
}) {
  const safeSizes = sizes ?? [];
  return (
    <RadioGroup defaultValue="comfortable">
      {safeSizes.map((size) => (
        <div
          key={size.id}
          className="flex items-center space-x-2 border border-gray-100 rounded-md p-4"
        >
          <RadioGroupItem
            value={selectedSize.name}
            checked={selectedSize.id === size.id}
            onClick={() => {
              setSelectedSize(size);
            }}
            id={size.id}
          />
          <Label htmlFor={size.id}>
            {size.name} - {formatCurrency(size.price + item.basePrice)}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}

function Extras({
  extras,
  item,
  selectedExtra,
  setSelectedExtra,
}: {
  extras: Extra[];
  item: ProductWithRelations;
  selectedExtra: Extra[];
  setSelectedExtra: React.Dispatch<React.SetStateAction<Extra[]>>;
}) {
  // functions
  function handleExtra(extra: Extra) {
    if (selectedExtra.find((e) => e.id === extra.id)) {
      const fillterdExtra = selectedExtra.filter((e) => e.id !== extra.id);
      setSelectedExtra(fillterdExtra);
    } else {
      setSelectedExtra((prev) => [...prev, extra]);
    }
  }

  return extras.map((extra) => (
    <div
      key={extra.id}
      className="flex items-center space-x-2 border border-gray-100 rounded-md p-4"
    >
      <Checkbox
        id={extra.id}
        checked={Boolean(selectedExtra.find((e) => e.id === extra.id))}
        onClick={() => handleExtra(extra)}
      />
      <Label
        htmlFor={extra.id}
        className="text-sm text-accent font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        {extra.name} {formatCurrency(extra.price)}
      </Label>
    </div>
  ));
}

function ChooseQuantity({
  quantity,
  item,
  selectedSize,
  selectedExtra,
}: {
  quantity: number;
  item: ProductWithRelations;
  selectedSize: Size;
  selectedExtra: Extra[];
}) {
  const dispatch = useAppDispatch();
  return (
    <div className="flex items-center justify-around gap-2 mt-4 w-full">
      <div className="flex items-center justify-center  gap-2 ">
        <Button
          variant="outline"
          onClick={() => {
            dispatch(removeCartItem({ id: item.id }));
          }}
        >
          -
        </Button>
        <div>
          <span className="text-black">{quantity} in cart</span>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            dispatch(
              addCartItem({
                name: item.name,
                id: item.id,
                image: item.image,
                basePrice: item.basePrice,
                sizes: selectedSize,
                extras: selectedExtra,
              })
            );
          }}
        >
          +
        </Button>
      </div>
      <Button
        size="sm"
        onClick={() => {
          dispatch(addCartItem(removeItemFromCart({ id: item.id })));
        }}
      >
        Remove
      </Button>
    </div>
  );
}
