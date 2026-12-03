import { mainNav, secondaryNav } from "@/data/nav";
import { HeaderClient } from "./HeaderClient";

/** Server wrapper: only the nav labels and links reach the client bundle. */
export function Header() {
  return <HeaderClient mainNav={mainNav} secondaryNav={secondaryNav} />;
}
