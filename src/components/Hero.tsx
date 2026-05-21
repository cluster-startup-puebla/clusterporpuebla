"use client";

import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section id="home" className="relative w-full overflow-hidden bg-brand-background pt-16 pb-24">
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
