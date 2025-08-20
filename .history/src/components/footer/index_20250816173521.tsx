import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

const Footer = async () => {
  const locale = await getCurrentLocale();
  const { sections } = await getTrans(locale);
  return (
    <footer className="border-t p-8 text-center text-accent">
      <div className="container">
        <p>@ 2025 CopyWright | Yousef Mohamed ...</p>
      </div>
    </footer>
  );
};

export default Footer;
