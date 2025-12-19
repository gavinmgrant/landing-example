import Link from "next/link";
import Logo from "@/components/primitives/logo";
import { NavLink } from "@/types";

interface NavbarProps {
  links: NavLink[];
}

export default function Navbar({ links }: NavbarProps) {
  return (
    <nav className="font-space-grotesk fixed top-4 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 items-center justify-between rounded-full bg-neutral-200/40 p-1.5 text-sm uppercase backdrop-blur-sm">
      <Logo />

      <div className="hidden items-center gap-4 font-medium lg:flex">
        {links.map((link) => (
          <Link key={link.label} href={link.href}>
            <p>{link.label}</p>
          </Link>
        ))}
      </div>

      <button className="rounded-full bg-black px-4 py-2 font-medium text-white uppercase">
        Subscribe
      </button>
    </nav>
  );
}
