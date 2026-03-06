"use client";

import { useTranslations } from "next-intl";
import { useSearchStore } from "@/store/useSearchStore";

export default function Hero() {
  const t = useTranslations("Hero");
  const { searchTerm, setSearchTerm } = useSearchStore();

  return (
    <section id="home" className="relative w-full overflow-hidden bg-white dark:bg-brand-background pt-16 pb-24">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-brand-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text and Search */}
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-brand-text-body leading-tight mb-6">
              {t("title") || "Classified Ads category"}
            </h1>
            <p className="text-lg text-brand-text mb-10">
              {t("subtitle") || "Search and connect to your classified ads by new categories here."}
            </p>

            {/* Search Bar */}
            <div className="flex bg-white dark:bg-gray-800 rounded-full shadow-lg p-2 mb-8 max-w-lg border border-gray-100 dark:border-gray-700">
              <input
                type="text"
                placeholder={t("searchPlaceholder") || "Search any category"}
                className="flex-grow bg-transparent border-none outline-none px-6 text-brand-text-body placeholder-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="bg-brand-primary hover:bg-brand-primary/90 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* Badges / Quick Links */}
            <div className="flex flex-wrap gap-3">
              <span className="px-6 py-2 rounded-full bg-brand-primary text-white font-medium text-sm shadow-sm cursor-pointer hover:opacity-90 transition-opacity">
                {t("badge1") || "Home"}
              </span>
              <span className="px-6 py-2 rounded-full bg-white dark:bg-gray-800 text-brand-text border border-gray-200 dark:border-gray-700 font-medium text-sm shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                {t("badge2") || "New"}
              </span>
              <span className="px-6 py-2 rounded-full bg-white dark:bg-gray-800 text-brand-text border border-gray-200 dark:border-gray-700 font-medium text-sm shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                {t("badge3") || "Post"}
              </span>
            </div>
          </div>

          {/* Right Mockups Image Placeholder */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Phone 1 (Back) */}
            <div className="absolute top-10 left-10 w-64 h-[400px] bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border-8 border-gray-100 dark:border-gray-700 overflow-hidden transform -rotate-6">
              <div className="w-full h-full bg-gray-50 dark:bg-gray-900 p-4">
                <div className="w-full h-32 bg-gray-200 dark:bg-gray-800 rounded-xl mb-4"></div>
                <div className="w-full h-8 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
                <div className="w-2/3 h-8 bg-gray-200 dark:bg-gray-800 rounded mb-4"></div>
                <div className="w-full h-24 bg-brand-accent/20 rounded-xl"></div>
              </div>
            </div>
            
            {/* Phone 2 (Front) */}
            <div className="absolute top-0 right-10 w-64 h-[450px] bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border-8 border-gray-100 dark:border-gray-700 overflow-hidden transform rotate-3 z-10">
              <div className="w-full h-full bg-gray-50 dark:bg-gray-900 p-4 relative">
                <div className="w-3/4 mx-auto h-4 bg-gray-200 dark:bg-gray-800 rounded-b-xl absolute top-0 left-1/2 -translate-x-1/2"></div>
                <div className="w-full h-40 bg-gray-200 dark:bg-gray-800 rounded-xl mt-6 mb-4 overflow-hidden flex items-center justify-center">
                   <div className="text-gray-400">Image</div>
                </div>
                <div className="w-full h-4 bg-gray-200 dark:bg-gray-800 rounded mb-2 w-3/4"></div>
                <div className="w-full h-4 bg-gray-200 dark:bg-gray-800 rounded mb-6 w-1/2"></div>
                <div className="w-full h-12 bg-brand-primary rounded-xl flex items-center justify-center text-white/50 text-sm">Action</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
