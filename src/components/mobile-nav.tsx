
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  PawPrint,
  LayoutGrid,
  Heart,
  Dog,
  CookingPot,
  Map,
  User,
  ShoppingBasket,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/matches", label: "Breed Matches", icon: Heart },
  { href: "/breed-identifier", label: "Breed Identifier", icon: Dog },
  { href: "/nutrition", label: "Nutrition", icon: CookingPot },
  { href: "/community", label: "Community", icon: Map },
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBasket },
  { href: "/profile", label: "Profile", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="shrink-0 md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col">
        <nav className="grid gap-2 text-lg font-medium">
          <Link
            href="#"
            className="flex items-center gap-2 text-lg font-semibold font-headline"
          >
            <PawPrint className="h-6 w-6 text-primary" />
            <span>BreedBuddy</span>
          </Link>
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground",
                pathname.startsWith(href) && href !== '/' || pathname === href ? "bg-muted text-foreground" : ""
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
