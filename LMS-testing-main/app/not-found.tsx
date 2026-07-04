"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export default function Custom404() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6 bg-gray-100/50 backdrop-blur-sm">
      <div className="max-w-lg bg-white/90 backdrop-blur-md shadow-xl border rounded-2xl p-8">
        {/* ICON */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center shadow-md">
            <span className="text-yellow-600 text-5xl">⚠️</span>
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-4xl font-extrabold text-yellow-600 mb-3">
          404 - Page Not Found
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-600 mb-5 text-base leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>

        {/* BUTTON */}
        <Button
          onClick={() => (window.location.href = "/")}
          className="mt-2 px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Go Back to Home
        </Button>
      </div>
    </section>
  );
}
