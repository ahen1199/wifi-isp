"use client";

import { useEffect, useState } from "react";

export default function WifiISPWebsite() {

  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const API_URL =
    "https://script.google.com/macros/s/AKfycbymKKWgHKlIGC2OtBRQ8k0tLTPeDaOjZsZI5GuuZgdTcqLm51LuDyEqCgOLASFYxs8/exec";

  useEffect(() => {

    async function ambilData() {

      try {

        const res = await fetch(
          `${API_URL}?sheet=KONSUMEN`,
          {
            cache: "no-store",
          }
        );

        const json = await res.json();

        // CEGAH ERROR data.filter is not a function
        if (Array.isArray(json)) {

          setData(json);

        } else {

          setData([]);

        }

      } catch (err) {

        console.log(err);
        setData([]);

      } finally {

        setLoading(false);

      }
    }

    ambilData();

  }, []);

  const filtered = data.filter((item: any) => {

    const text = `
      ${item["NAMA WIFI"] || ""}
      ${item["ALAMAT"] || ""}
      ${item["NO ROUTER"] || ""}
      ${item["MAC ROUTER 1"] || ""}
      ${item["STATUS"] || ""}
      ${item["PAKETAN"] || ""}
    `.toLowerCase();

    return text.includes(search.toLowerCase());

  });

  const totalBulanan = data.filter(
    (item: any) =>
      String(item["PAKETAN"] || "")
        .toUpperCase()
        .includes("BULANAN")
  ).length;

  const totalVoucheran = data.filter(
    (item: any) =>
      String(item["PAKETAN"] || "")
        .toUpperCase()
        .includes("VOUCHERAN")
  ).length;

  // LOADING SCREEN
  if (loading) {

    return (

      <main className="min-h-screen bg-black flex items-center justify-center">

        <div className="text-center">

          <div className="relative w-20 h-20 mx-auto">

            <div className="absolute inset-0 rounded-full border-4 border-zinc-800"></div>

            <div className="absolute inset-0 rounded-full border-4 border-red-900 border-t-transparent animate-spin"></div>

          </div>

          <h1 className="mt-6 text-2xl font-black tracking-wide text-white">
            ZTANET
          </h1>

          <p className="text-zinc-500 mt-2 text-sm">
            Memuat dashboard pelanggan...
          </p>

        </div>

      </main>

    );
  }

  return (

    <main className="min-h-screen bg-black text-white">

      <div className="max-w-7xl mx-auto px-4 py-6">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-3xl md:text-5xl font-black tracking-wider text-white">
            ZTANET
          </h1>

          <p className="text-zinc-400 mt-2 text-sm">
            Dashboard Monitoring Pelanggan Internet
          </p>

          {/* MENU */}

          <div className="flex flex-wrap gap-3 mt-6">

            <a
              href="/bulanan"
              className="bg-red-900 hover:bg-red-800 transition-all px-5 py-3 rounded-2xl text-sm font-bold border border-zinc-800"
            >
              Dashboard Bulanan
            </a>

            <a
              href="/voucheran"
              className="bg-red-900 hover:bg-red-800 transition-all px-5 py-3 rounded-2xl text-sm font-bold border border-zinc-800"
            >
              Dashboard Voucheran
            </a>

          </div>

        </div>

        {/* CARD */}

        <div className="grid grid-cols-2 gap-4 mb-6">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">

            <p className="text-zinc-400 text-[10px] uppercase tracking-[3px]">
              PELANGGAN BULANAN
            </p>

            <h2 className="text-4xl font-black mt-3 text-white">
              {totalBulanan}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">

            <p className="text-zinc-400 text-[10px] uppercase tracking-[3px]">
              PELANGGAN VOUCHERAN
            </p>

            <h2 className="text-4xl font-black mt-3 text-white">
              {totalVoucheran}
            </h2>

          </div>

        </div>

        {/* SEARCH */}

        <div className="mb-6">

          <input
            type="text"
            placeholder="Cari nama wifi, router, MAC, alamat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-red-900 transition-all"
          />

        </div>

        {/* TABLE */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">

          <div className="overflow-auto">

            <table className="w-full min-w-[1200px] text-xs">

              <thead className="bg-black">

                <tr>

                  <th className="text-left p-4 text-white">
                    Nama WiFi
                  </th>

                  <th className="text-left p-4 text-white">
                    Paket
                  </th>

                  <th className="text-left p-4 text-white">
                    Alamat
                  </th>

                  <th className="text-left p-4 text-white">
                    Router
                  </th>

                  <th className="text-left p-4 text-white">
                    MAC Router
                  </th>

                  <th className="text-left p-4 text-white">
                    Status
                  </th>

                  <th className="text-left p-4 text-white">
                    Detail
                  </th>

                </tr>

              </thead>

              <tbody>

                {filtered.map((item: any, index: number) => (

                  <tr
                    key={index}
                    className="border-t border-zinc-800 hover:bg-zinc-800/40 transition-all"
                  >

                    <td className="p-4 text-white whitespace-nowrap">
                      {item["NAMA WIFI"]}
                    </td>

                    <td className="p-4 text-white whitespace-nowrap">
                      {item["PAKETAN"]}
                    </td>

                    <td className="p-4 text-white min-w-[250px]">
                      {item["ALAMAT"]}
                    </td>

                    <td className="p-4 text-white whitespace-nowrap">
                      {item["NO ROUTER"]}
                    </td>

                    <td className="p-4 text-white whitespace-nowrap">
                      {item["MAC ROUTER 1"]}
                    </td>

                    <td className="p-4">

                      <span className="bg-red-900/30 border border-red-900 text-white px-3 py-1 rounded-full text-[10px] font-bold">
                        {item["STATUS"] || "-"}
                      </span>

                    </td>

                    <td className="p-4">

                      <a
                        href={`/pelanggan/${encodeURIComponent(item["NAMA WIFI"])}`}
                        className="inline-block bg-red-900 hover:bg-red-800 transition-all text-white px-4 py-2 rounded-xl text-[10px] font-bold"
                      >
                        DETAIL
                      </a>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </main>

  );

}