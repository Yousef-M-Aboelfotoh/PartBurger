import { Product } from "@prisma/client";
import MenuItem from "./MenuItem";
import { ProductWithRelations } from "@/types/Product";

function Menu({ items }: { items: ProductWithRelations[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </ul>
  );
}

export default Menu;
