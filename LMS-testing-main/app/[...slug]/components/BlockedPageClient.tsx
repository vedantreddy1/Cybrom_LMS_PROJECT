"use client";

import React from "react";

export default function BlockedPageClient() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gray-50">
      <div className="max-w-lg bg-white shadow-xl border rounded-2xl p-8">
        {/* ICON */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center shadow-md">
            <span className="text-red-600 text-5xl">🚫</span>
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-red-600 mb-3">
          Access Blocked
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-600 mb-5 text-base leading-relaxed">
          You are trying to open a protected API route directly in the browser.
          <br />
          API routes can only be accessed through applications or authorized requests.
        </p>

        {/* INFO BOX */}
        <div className="bg-gray-100 text-gray-700 text-sm p-4 rounded-xl mb-5 border">
          <p className="font-semibold mb-1">🔐 Why is this blocked?</p>
          <p>
            To ensure security and prevent unauthorized access, direct browsing of
            backend API endpoints is restricted.
          </p>
        </div>

        {/* BUTTON */}
        <button
          onClick={() => (window.location.href = "/")}
          className="mt-2 px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Go Back to Home
        </button>
      </div>
    </section>
  );
}
