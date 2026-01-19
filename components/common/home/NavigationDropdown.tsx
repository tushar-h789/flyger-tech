"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface DropdownItem {
  label: string;
  href: string;
  hasSubmenu?: boolean;
}

interface NavigationDropdownProps {
  items: DropdownItem[];
  isOpen: boolean;
}

export default function NavigationDropdown({
  items,
  isOpen,
}: NavigationDropdownProps) {
  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 mt-1 w-64 shadow-xl z-50 py-2 rounded-md border border-white/10 bg-gradient-primary">
      {items.map((item, index) => (
        <Link
          key={index}
          href={item.href}
          className="flex items-center justify-between px-6 py-3 text-white/90 hover:bg-white/10 transition-colors group"
        >
          <span className="text-sm font-medium">{item.label}</span>
          {/* {item.hasSubmenu && (
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          )} */}
        </Link>
      ))}
    </div>
  );
}
