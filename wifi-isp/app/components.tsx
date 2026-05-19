"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menus = [
    {
      nama: "Dashboard",
      href: "/",
    },
    {
      nama: "Pelanggan",
      href: "/pelanggan",
    },
    {
      nama: "Bulanan",
      href: "/bulanan",
    },
  ];

  return (
    <aside className="w-64 bg-black text-white min-h-screen p-5">

      <h1 className="text-2xl font-bold mb-8">
        ZTANET
      </h1>

      <div className="space-y-2">

        {menus.map((menu, index) => (
          <Link
            key={index}
            href={menu.href}
            className={`block p-3 rounded-xl transition ${
              pathname === menu.href
                ? "bg-blue-500"
                : "hover:bg-gray-800"
            }`}
          >
            {menu.nama}
          </Link>
        ))}

      </div>

    </aside>
  );
}