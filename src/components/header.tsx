import Link from "next/link";
import { PawPrint } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { UserNav } from "@/components/user-nav";
import { MobileNav } from "@/components/mobile-nav";

export default function Header() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      <MobileNav />
      <div className="w-full flex-1">
        {/* Can be used for search or breadcrumbs */}
      </div>
      <UserNav />
    </header>
  );
}
