"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/store/use-cart";
import { Menu, ShoppingCart, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCart();
  const { data: session } = useSession();

  const cartItemCount = items.reduce((acc: number, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-zinc-800 dark:bg-zinc-950/95 dark:supports-[backdrop-filter]:bg-zinc-950/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold">Ayush Shop</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium transition-colors hover:text-zinc-900 dark:text-zinc-50 dark:hover:text-zinc-50">
            Home
          </Link>
          <Link href="/cart" className="text-sm font-medium transition-colors hover:text-zinc-900 dark:text-zinc-50 dark:hover:text-zinc-50">
            Cart
          </Link>
          {session?.user ? (
            <>
              <Link href="/account" className="text-sm font-medium transition-colors hover:text-zinc-900 dark:text-zinc-50 dark:hover:text-zinc-50">
                Account
              </Link>
              {session.user.role === "ADMIN" && (
                <Link href="/admin" className="text-sm font-medium transition-colors hover:text-zinc-900 dark:text-zinc-50 dark:hover:text-zinc-50">
                  Admin
                </Link>
              )}
              <Button variant="ghost" size="sm" onClick={() => signOut()}>
                Sign Out
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button size="sm">Sign In</Button>
            </Link>
          )}
        </nav>

        {/* Cart Icon */}
        <div className="flex items-center space-x-4">
          <Link href="/cart" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-xs text-white dark:bg-zinc-50 dark:text-zinc-900">
                {cartItemCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800">
          <nav className="flex flex-col space-y-4 p-4">
            <Link href="/" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link href="/cart" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
              Cart
            </Link>
            {session?.user ? (
              <>
                <Link href="/account" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                  Account
                </Link>
                {session.user.role === "ADMIN" && (
                  <Link href="/admin" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                    Admin
                  </Link>
                )}
                <Button variant="ghost" onClick={() => signOut()}>
                  Sign Out
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button className="w-full">Sign In</Button>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
