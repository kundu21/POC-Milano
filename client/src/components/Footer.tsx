import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="bg-gray-100">
      <div className="mt-16 items-center gap-8 md:flex-row md:items-start md:justify-between p-4 pt-12 pb-6 mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 pb-10">
          <div className="flex flex-col gap-4 items-center md:items-start">
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" width={167} height={50} alt="Logo" className="w-20 md:w-42" />
            </Link>
            <p className="text-sm text-gray-400">This is the space to introduce visitors to the business or brand. Briefly explain who's behind it, what it does and what makes it unique.</p>
            <div className="gap-4 flex">
              <Link href="#"><Facebook className="w-4 h-4 text-gray-600" /></Link>
              <Link href="#"><Instagram className="w-4 h-4 text-gray-600" /></Link>
              <Link href="#"><Twitter className="w-4 h-4 text-gray-600" /></Link>
              <Link href="#"><Youtube className="w-4 h-4 text-gray-600" /></Link>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm text-gray-400 items-center md:items-start">
            <p className="text-gray-800 text-2xl font-semibold">Quick link</p>
            <Link href="/">Home</Link>
            <Link href="/">Product</Link>
            <Link href="/">Contact Us</Link>
            <Link href="/">About us</Link>
          </div>
          <div className="flex flex-col gap-2 text-sm text-gray-400 items-center md:items-start">
            <p className="text-gray-800 text-2xl font-semibold">Information</p>
            <Link href="/">Term & condition</Link>
            <Link href="/">Privacy policy</Link>
            <Link href="/">Delivery information</Link>
          </div>
          <div className="flex flex-col gap-2 text-sm text-gray-400 items-center md:items-start">
            <p className="text-gray-800 text-2xl font-semibold">Contact Us</p>
            <p>1234 Innovation drive, suite 100, tech city, CA 94043</p>
            <p>Tel: (123) 456-7890</p>
            <p>Email: example@gmail.com</p>
          </div>
        </div>
        <div className="border-t border-gray-600 w-full pt-6">
          <p className="text-gray-400 text-center">© 2025 Milan. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer;