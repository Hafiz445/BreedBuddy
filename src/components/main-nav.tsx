"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Heart,
  Dog,
  CookingPot,
  Map,
  User,
  ShoppingBasket,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/matches", label: "Breed Matches", icon: Heart },
  { href: "/breed-identifier", label: "Breed Identifier", icon: Dog },
  { href: "/nutrition", label: "Nutrition", icon: CookingPot },
  { href: "/community", label: "Community", icon: Map },
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBasket },
  { href: "/profile", label: "Profile", icon: User },
];

export default function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();

  return (
    <nav
      className={cn("flex flex-col items-start px-2 text-sm font-medium lg:px-4", className)}
      {...props}
    >
      {navItems.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-3 text-muted-foreground transition-all hover:text-primary w-full",
            pathname.startsWith(href) && href !== '/' || pathname === href ? "bg-muted text-primary" : ""
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
