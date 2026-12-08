import React from "react";
import { Flame, MousePointerClick, ShoppingBag, Banknote } from "lucide-react";

const STEPS = [
    { icon: MousePointerClick, title: "Pilih menu", desc: "Atur level pedas & sambal" },
    { icon: ShoppingBag, title: "Kirim pesanan", desc: "Makan di sini / bungkus" },
    { icon: Banknote, title: "Bayar di kasir", desc: "Tunai atau QRIS kasir" },
];

export default function HeroBanner() {
    return (
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 via-red-600 to-orange-500 text-white p-5 sm:p-7 mb-2 shadow-lg shadow-red-600/20">
            {/* Ornamen */}
            <Flame
                className="absolute -right-6 -bottom-8 w-44 h-44 sm:w-56 sm:h-56 text-white/10 fill-white/10 rotate-12 pointer-events-none"
                aria-hidden="true"
            />

            <div className="relative max-w-2xl">
                <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur text-[11px] font-bold mb-3">
                    <Flame className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    Sambal Bawang • Tomat • Tempong • Matah
                </p>

                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] mb-2">
                    Pedasnya Nampol,
                    <br />
                    Nagih Puooll!
                </h2>

                <p className="text-xs sm:text-sm text-red-50/90 leading-relaxed max-w-md">
                    Level pedas dari <strong className="text-white">Play Group</strong> sampai{" "}
                    <strong className="text-white">Kuliah 🔥</strong>. Pesan langsung dari HP-mu.
                </p>
            </div>

            {/* Cara pesan */}
            <ol className="relative mt-5 grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl">
                {STEPS.map(({ icon: Icon, title, desc }, i) => (
                    <li
                        key={title}
                        className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-2.5 sm:p-3"
                    >
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="w-5 h-5 rounded-full bg-white text-red-600 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                                {i + 1}
                            </span>
                            <Icon className="w-3.5 h-3.5 opacity-80 hidden sm:block" aria-hidden="true" />
                        </div>
                        <p className="text-[11px] sm:text-xs font-bold leading-tight">{title}</p>
                        <p className="text-[10px] sm:text-[11px] text-red-50/80 leading-tight mt-0.5 hidden sm:block">
                            {desc}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
