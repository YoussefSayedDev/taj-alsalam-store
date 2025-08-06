"use client";

import { Button } from "@/components/ui/button";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = usePathname();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* شريط المعلومات العلوي */}
      <div className="bg-green-700 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              00966592147544
            </span>
            <span>taj@tajalsalem.com</span>
          </div>
          <div>
            <span>شحن مجاني للطلبات أكثر من 500 ريال</span>
          </div>
        </div>
      </div>

      {/* الهيدر الرئيسي */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* اللوجو */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="ماكس السالم"
              width={180}
              height={180}
              className="rounded-md object-cover"
            />
          </Link>

          {/* التنقل للشاشات الكبيرة */}
          <nav className="hidden md:flex items-center gap-3">
            <Link
              href="/"
              className="text-gray-700 hover:text-green-700 font-medium"
            >
              <Button
                className="cursor-pointer"
                variant={pathname == "/" ? "default" : "outline"}
              >
                الرئيسية
              </Button>
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-green-700 font-medium"
            >
              <Button
                className="cursor-pointer"
                variant={pathname == "/products" ? "default" : "outline"}
              >
                المنتجات
              </Button>
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-green-700 font-medium"
            >
              <Button
                className="cursor-pointer"
                variant={pathname == "/about" ? "default" : "outline"}
              >
                من نحن
              </Button>
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-green-700 font-medium"
            >
              <Button
                className="cursor-pointer"
                variant={pathname == "/contact" ? "default" : "outline"}
              >
                اتصل بنا
              </Button>
            </Link>
          </nav>

          {/* أيقونة السلة وزر القائمة */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-700 hover:text-green-700">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-green-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>

            {/* زر القائمة للجوال */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* القائمة المنسدلة للجوال */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-green-700 font-medium"
              >
                الرئيسية
              </Link>
              <Link
                href="/products"
                className="text-gray-700 hover:text-green-700 font-medium"
              >
                المنتجات
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-green-700 font-medium"
              >
                من نحن
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-green-700 font-medium"
              >
                اتصل بنا
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
