"use client";
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

interface LayoutSwitcherProps {
  currentLayout: "sidebar" | "grid";
  basePath: string;
}

const LayoutSwitcher: React.FC<LayoutSwitcherProps> = ({ currentLayout, basePath }) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleLayoutChange = (layout: "sidebar" | "grid") => {
    if (layout === "sidebar") {
      router.push(basePath);
    } else {
      router.push(`${basePath}-grid`);
    }
  };

  return (
    <div className="flex items-center gap-2 mb-6">
      <span className="text-custom-sm font-medium text-dark mr-2">Layout:</span>
      <div className="flex bg-gray-1 rounded-md p-1">
        <button
          onClick={() => handleLayoutChange("sidebar")}
          className={`flex items-center justify-center w-8 h-8 rounded-md ease-out duration-200 ${
            currentLayout === "sidebar"
              ? "bg-blue text-white"
              : "text-dark hover:bg-gray-2"
          }`}
          title="Sidebar Layout"
        >
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        <button
          onClick={() => handleLayoutChange("grid")}
          className={`flex items-center justify-center w-8 h-8 rounded-md ease-out duration-200 ${
            currentLayout === "grid"
              ? "bg-blue text-white"
              : "text-dark hover:bg-gray-2"
          }`}
          title="Grid Layout"
        >
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default LayoutSwitcher;
