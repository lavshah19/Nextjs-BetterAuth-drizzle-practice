"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import UserMenu from "../auth/user-menu";
import ThemeToggle from "../theme/theme-toggle";

function Header() {
  const { data: sessions, isPending } = useSession();
  const router = useRouter();
  const navItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "create post",
      href: "/post/create",
    },
    {
      label: "profile",
      href: "/profile",
    },
  ];
  return (
    <header className="boredr-b bg-background sticky top-0 z-10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/">
            <h1 className="text-xl font-bold">Blog project</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-6 justify-center">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:block">{/* for search */}</div>
          <ThemeToggle />
          <div className="flex items-center gap-2 ">
            {isPending
              ? null
              : sessions?.user ? <UserMenu user={sessions.user} /> :(
               
                  <Link href="/auth">
                    <Button variant={"outline"}>Login</Button>
                  </Link>
                
               
              )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
