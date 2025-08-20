"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/formatter";
import { useAppSelector } from "@/redux/hooks";
import React from "react";
import { selectCartItems } from "@/redux/features/cart/cartSlice";
import { getTotalAmount } from "@/lib/Cart";

function CheckoutForm() {
  const cart = useAppSelector(selectCartItems);
  const totalAmount = getTotalAmount(cart);
  return cart && cart.length > 0 ? (
    <div className="grid gap-6 bg-gray-100 rounded-md p-4">
      <h2 className="text-2xl text-black font-semibold">Checkout</h2>
      <form>
        <div className="grid gap-4">
          <div className="grid gap-1">
            <Label className="text-accent" htmlFor="name">
              Name
            </Label>
            <Input
              id="name"
              placeholder="name@example.com"
              type="text"
              autoCapitalize="none"
              autoCorrect="off"
            />
          </div>
          <div className="grid gap-1">
            <Label className="text-accent" htmlFor="email">
              Email
            </Label>
            <Input
              id="email"
              placeholder="name@example.com"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
            />
          </div>
          <div className="grid gap-1">
            <Label className="text-accent" htmlFor="phone">
              phone
            </Label>
            <Input
              id="phone"
              placeholder="+966 5* **** *** "
              type="phone"
              autoCapitalize="none"
              autoComplete="phone"
              autoCorrect="off"
              max={10}
            />
          </div>
          <div className="grid gap-1">
            <Label className="text-accent" htmlFor="adress">
              street Adress
            </Label>
            <Textarea
              id="adress"
              placeholder="Adrees"
              autoCapitalize="none"
              autoCorrect="off"
            />
          </div>
          <Button>Pay {formatCurrency(totalAmount)}</Button>
        </div>
      </form>
    </div>
  ) : (
    <div>hi</div>
  );
}

export default CheckoutForm;
