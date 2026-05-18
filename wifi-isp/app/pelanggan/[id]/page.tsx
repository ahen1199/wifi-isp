interface Props {
  params: Promise<{
    id: string;
  }>;
}

async function getData() {

  const res = await fetch(
    "https://script.google.com/macros/s/AKfycbwlSZUDNOJfEGDsLZDghl0VEdwHNpJIPwO0hoIZXZdvSbtuN8DzYU1lju2xdWgGtdPB/exec?sheet=KONSUMEN",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function DetailPelanggan({
  params,
}: Props) {

  const { id } = await params;

  const data = await getData();

  const pelanggan = data.find(
  (item: any) =>
    String(item["NAMA WIFI"]).trim() ===
    decodeURIComponent(id).trim()
);

  if (!pelanggan) {

    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">

        <h1 className="text-4xl font-bold text-red-400">
          Pelanggan Tidak Ditemukan
        </h1>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">

      <div className="max-w-5xl mx-auto">

        <div className="mb-10 flex items-center justify-between flex-wrap gap-5">

          <div>

            <h1 className="text-5xl font-bold text-green-400">
              {pelanggan["NAMA WIFI"]}
            </h1>

            <p className="text-zinc-500 mt-3">
              Detail pelanggan internet realtime
            </p>

          </div>

          <a
            href={`https://wa.me/${String(
              pelanggan["NO HP"]
            ).replace(/\D/g, "")}`}
            target="_blank"
            className="bg-green-500 hover:bg-green-400 transition text-black px-6 py-3 rounded-2xl font-bold"
          >
            WhatsApp
          </a>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Informasi Pelanggan
            </h2>

            <div className="space-y-5">

              <div>
                <p className="text-zinc-500">
                  Nama KTP
                </p>

                <h3 className="text-xl font-semibold mt-1">
                  {pelanggan["NAMA KTP"]}
                </h3>
              </div>

              <div>
                <p className="text-zinc-500">
                  Nomor HP
                </p>

                <h3 className="text-xl font-semibold mt-1">
                  {pelanggan["NO HP"]}
                </h3>
              </div>

              <div>
                <p className="text-zinc-500">
                  Alamat
                </p>

                <h3 className="text-xl font-semibold mt-1">
                  {pelanggan["ALAMAT"]}
                </h3>
              </div>

            </div>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Informasi Router
            </h2>

            <div className="space-y-5">

              <div>
                <p className="text-zinc-500">
                  Paket
                </p>

                <h3 className="text-xl font-semibold mt-1 text-green-400">
                  {pelanggan["PAKETAN"]}
                </h3>
              </div>

              <div>
                <p className="text-zinc-500">
                  No Router
                </p>

                <h3 className="text-xl font-semibold mt-1 text-yellow-400">
                  {pelanggan["NO ROUTER"]}
                </h3>
              </div>

              <div>
                <p className="text-zinc-500">
                  MAC Router
                </p>

                <h3 className="text-xl font-semibold mt-1 text-blue-400 break-all">
                  {pelanggan["MAC ROUTER 1"]}
                </h3>
              </div>

              <div>
                <p className="text-zinc-500">
                  Status
                </p>

                <div className="mt-2">

                  <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full">
                    {pelanggan["STATUS"]}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}