import { GoBackButton } from "@/go-back-button";
import { ButtonIcon } from "@/components/ButtonIcon";
import type { Metadata } from "next";
import Link from "next/link";
import BodyClass from "@/components/BodyClass";

export const metadata: Metadata = {
  title: { absolute: "Page not found – Prodeveloper_2" },
};

export default function NotFound() {
  return (
    <>
    {/* Page-scoped tweaks instead of body:has()/#main:has(), which make
        Chrome re-check the whole page's styles on every DOM change. */}
    <BodyClass className="pd-header-hero-bg" />
    <style>{"#main{min-height:0}"}</style>
    <div className="not-found-page bg-white min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-2xl w-full text-center">
        <div className="relative inline-block mb-8">
          <h1 className="text-[120px] md:text-[180px] font-black text-gray-100 leading-none select-none">
            404
          </h1>
          <h2 className="absolute inset-0 flex items-center justify-center text-3xl md:text-5xl font-bold text-gray-800 mt-8">
            Oops!
          </h2>
        </div>

        <div className="space-y-4 mb-10">
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-700">
            Page Not Found
          </h3>
          <p className="text-gray-500 text-lg max-w-md mx-auto">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="pd-btn">
            <span>Back to Homepage</span>
            <ButtonIcon />
          </Link>
          <GoBackButton />
        </div>
      </div>
    </div>
    </>
  );
}
