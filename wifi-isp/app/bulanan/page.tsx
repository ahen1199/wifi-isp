"use client";

import { useEffect, useState } from "react";

export default function BulananPage() {

  const [data, setData] = useState<any[]>([]);
  const [pembayaran, setPembayaran] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const API_URL =
    "https://script.google.com/macros/s/AKfycbymKKWgHKlIGC2OtBRQ8k0tLTPeDaOjZsZI5GuuZgdTcqLm51LuDyEqCgOLASFYxs8/exec";

  useEffect(() => {
    ambilData();
  }, []);

  async function ambilData() {

    try {

      const [resKonsumen, resPembayaran] = await Promise.all([

        fetch(`${API_URL}?sheet=KONSUMEN`, {
          cache: "no-store",
        }),

        fetch(`${API_URL}?sheet=PEMBAYARAN`, {
          cache: "no-store",
        }),

      ]);

      const jsonKonsumen = await resKonsumen.json();
      const jsonPembayaran = await resPembayaran.json();

      setData(jsonKonsumen);
      setPembayaran(jsonPembayaran);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }
  }

  const pelangganBulanan = data.filter(
    (item: any) =>
      String(item["PAKETAN"] || "")
        .toUpperCase()
        .includes("BULANAN")
  );

  const filtered = pelangganBulanan.filter((item: any) => {

    const text = `
      ${item["NAMA WIFI"]}
      ${item["NAMA KTP"]}
      ${item["ALAMAT"]}
      ${item["NO ROUTER"]}
      ${item["MAC ROUTER 1"]}
    `.toLowerCase();

    return text.includes(search.toLowerCase());

  });

  const totalLunas = pembayaran.filter(
    (item: any) =>
      String(item["STATUS"] || "")
        .toUpperCase()
        .trim() === "LUNAS"
  ).length;

  const totalNunggak = pembayaran.filter(
    (item: any) =>
      String(item["STATUS"] || "")
        .toUpperCase()
        .trim() !== "LUNAS"
  ).length;

  const penghasilan = pembayaran
    .filter((item: any) => {

      const status = String(item["STATUS"] || "")
        .toUpperCase()
        .trim();

      return status === "LUNAS";

    })
    .reduce((total: number, item: any) => {

      const nominal =
        item["PENGHASILAN"] ||
        item["Penghasilan"] ||
        item["penghasilan"] ||
        0;

      return total + Number(nominal);

    }, 0);

  async function tandaiLunas(namaWifi: string) {

    try {

      const res = await fetch(API_URL, {

        method: "POST",

        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },

        body: JSON.stringify({
          namaWifi,
        }),

      });

      const hasil = await res.json();

      if (!hasil.success) {

        alert("Gagal update pembayaran");
        return;

      }

      const pembayaranBaru = pembayaran.map((item: any) => {

        if (
          String(item["NAMA WIFI"]).trim() ===
          String(namaWifi).trim()
        ) {

          return {
            ...item,
            STATUS: "LUNAS",
          };

        }

        return item;

      });

      setPembayaran(pembayaranBaru);

      alert("Pembayaran berhasil diupdate");

    } catch (err) {

      console.log(err);
      alert("Gagal update pembayaran");

    }
  }

  if (loading) {

    return (

      <main className="min-h-screen bg-black flex items-center justify-center text-white">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-red-900 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h1 className="mt-4 text-sm font-semibold">
            Memuat Data...
          </h1>

        </div>

      </main>

    );
  }

  return (

    <main className="min-h-screen bg-black text-white p-4">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-3xl md:text-4xl font-black tracking-wide text-white">
            ZTANET
          </h1>

          <p className="text-zinc-400 text-sm mt-2">
            Monitoring pembayaran pelanggan realtime
          </p>

        </div>

        {/* CARD */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

            <p className="text-zinc-400 text-xs uppercase tracking-widest">
              Pelanggan
            </p>

            <h2 className="text-3xl font-black mt-3 text-white">
              {pelangganBulanan.length}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

            <p className="text-zinc-400 text-xs uppercase tracking-widest">
              Lunas
            </p>

            <h2 className="text-3xl font-black mt-3 text-white">
              {totalLunas}
            </h2>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

            <p className="text-zinc-400 text-xs uppercase tracking-widest">
              Belum Bayar
            </p>

            <h2 className="text-3xl font-black mt-3 text-red-500">
              {totalNunggak}
            </h2>

          </div>

        </div>

        {/* SEARCH */}

        <div className="mb-6">

          <input
            type="text"
            placeholder="Cari pelanggan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-red-900"
          />

        </div>

        {/* TABLE */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">

          <div className="overflow-auto">

            <table className="w-full min-w-[1400px]">

              <thead className="bg-black">

                <tr className="text-sm text-zinc-300">

                  <th className="text-left p-4">Nama WiFi</th>
                  <th className="text-left p-4">Nama KTP</th>
                  <th className="text-left p-4">Alamat</th>
                  <th className="text-left p-4">Router</th>
                  <th className="text-left p-4">MAC Router</th>
                  <th className="text-left p-4">Speed</th>
                  <th className="text-left p-4">Jatuh Tempo</th>
                  <th className="text-left p-4">Pembayaran</th>

                </tr>

              </thead>

              <tbody>

                {filtered.map((item: any, index: number) => {

                  const bayar = pembayaran.find(
                    (p: any) =>
                      String(p["NAMA WIFI"]).trim() ===
                      String(item["NAMA WIFI"]).trim()
                  );

                  return (

                    <tr
                      key={index}
                      className="border-t border-zinc-800 hover:bg-zinc-800/40 transition-all text-sm"
                    >

                      <td className="p-4 whitespace-nowrap font-semibold text-white">
                        {item["NAMA WIFI"]}
                      </td>

                      <td className="p-4 whitespace-nowrap text-white">
                        {item["NAMA KTP"]}
                      </td>

                      <td className="p-4 min-w-[260px] text-zinc-300">
                        {item["ALAMAT"]}
                      </td>

                      <td className="p-4 whitespace-nowrap text-white">
                        {item["NO ROUTER"]}
                      </td>

                      <td className="p-4 whitespace-nowrap text-zinc-300">
                        {item["MAC ROUTER 1"]}
                      </td>

                      <td className="p-4 whitespace-nowrap text-white">
                        {item["KECEPATAN"]}
                      </td>

                      <td className="p-4 whitespace-nowrap text-red-400 font-medium">
                        {bayar?.["JATUH TEMPO"] || "-"}
                      </td>

                      <td className="p-4">

                        <div className="flex items-center gap-2">

                          <span
                            className={`
                              px-3 py-1 rounded-full text-xs font-bold border
                              ${
                                bayar?.["STATUS"] === "LUNAS"
                                  ? "bg-red-900/30 border-red-900 text-white"
                                  : "bg-zinc-800 border-zinc-700 text-white"
                              }
                            `}
                          >
                            {bayar?.["STATUS"] || "BELUM BAYAR"}
                          </span>

                          {bayar?.["STATUS"] !== "LUNAS" && (

                            <button
                              onClick={() =>
                                tandaiLunas(item["NAMA WIFI"])
                              }
                              className="bg-red-900 hover:bg-red-800 px-3 py-1 rounded-lg text-xs font-bold text-white transition-all"
                            >
                              LUNAS
                            </button>

                          )}

                        </div>

                      </td>

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </main>

  );
}