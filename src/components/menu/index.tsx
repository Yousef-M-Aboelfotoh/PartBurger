import { getCurrentLocale } from "@/lib/getCurrentLocale";
import MenuItem from "./MenuItem";
import { ProductWithRelations } from "@/types/Product";
import getTrans from "@/lib/translation";

async function Menu({ items }: { items: ProductWithRelations[] }) {
  const locale = await getCurrentLocale();
  const { sections } = await getTrans(locale);
  return items.length > 0 ? (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </ul>
  ) : (
    <p className="text-accent text-center"> {sections.noProducts}</p>
  );
}

export default Menu;
