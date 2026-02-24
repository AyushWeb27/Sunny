import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ayush Shop</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Your one-stop shop for quality products. Shop with confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Ayush Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
