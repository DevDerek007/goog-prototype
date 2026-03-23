"use client";

import Link from "next/link";
import { UserCircleIcon, ChartBarIcon } from "@heroicons/react/24/solid";

interface MobileNavProps {
  currentRoute: string;
}

const navItems = [
  { name: "Hub", path: "/dashboard", icon: UserCircleIcon },
  { name: "Festival", path: "/report", icon: ChartBarIcon },
];

export default function MobileNav({ currentRoute }: MobileNavProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-slate-800/90 backdrop-blur-lg border-t border-slate-700 p-4 pb-8 flex items-center justify-around z-50">
      {navItems.map((item) => {
        const isActive = currentRoute === item.path;
        return (
          <Link key={item.path} href={item.path}>
            <div className={`w-12 h-12 flex items-center justify-center ${
              isActive
                ? "bg-indigo-600 rounded-2xl text-white shadow-lg"
                : "text-slate-500 hover:text-white"
            }`}>
              <item.icon className="w-6 h-6" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
