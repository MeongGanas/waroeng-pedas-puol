import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import CategoryFilter from "./components/CategoryFilter";
import MenuCard from "./components/MenuCard";
import MenuCustomModal from "./components/MenuCustomModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import OrderSuccessModal from "./components/OrderSuccessModal";
import OrderHistoryModal from "./components/OrderHistoryModal";
import AdminPanel from "./components/AdminPanel";
import { CartProvider, useCart } from "./context/CartContext";
import { api } from "./services/api";
import { DUMMY_CATEGORIES, DUMMY_MENUS } from "./data/dummyData";
import { ArrowRight, Loader2, CheckCircle2, SearchX } from "lucide-react";

function AddedToast() {
    const { lastAdded } = useCart();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!lastAdded) return;
        setVisible(true);
        const t = setTimeout(() => setVisible(false), 2200);
        return () => clearTimeout(t);
    }, [lastAdded]);

    if (!visible || !lastAdded) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed top-[68px] sm:top-20 inset-x-4 z-[60] flex justify-center pointer-events-none"
        >
            <div className="animate-slide-up max-w-full flex items-center gap-2 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold pl-3 pr-4 py-2.5 rounded-full shadow-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
                <span className="truncate">
                    {lastAdded.quantity}× {lastAdded.name} masuk keranjang
                </span>
            </div>
        </div>
    );
}

function MainApp() {
    const { totalItemsCount, totalAmount } = useCart();

    // Inisialisasi awal langsung dengan data dummy agar UI tidak kosong saat server belum siap
    const [categories, setCategories] = useState(DUMMY_CATEGORIES);
    const [menus, setMenus] = useState(DUMMY_MENUS);
    const [loading, setLoading] = useState(false);
    const [activeCategory, setActiveCategory] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    // UI state modals
    const [selectedMenu, setSelectedMenu] = useState(null);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [orderSuccessData, setOrderSuccessData] = useState(null);
    const [isAdminView, setIsAdminView] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            return params.has("admin") || params.has("kasir");
        } catch {
            return false;
        }
    });

    // Sinkronisasi tema otomatis dengan preferensi tema device (Light / Dark mode)
    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const updateTheme = (e) => {
            if (e.matches) {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        };

        updateTheme(mediaQuery);
        mediaQuery.addEventListener("change", updateTheme);
        return () => mediaQuery.removeEventListener("change", updateTheme);
    }, []);

    // Load Categories & Menus sekali saja (sync dari server jika tersedia).
    // Filter kategori & pencarian dilakukan di sisi klien agar instan.
    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [catRes, menuRes] = await Promise.all([
                    api.getCategories(),
                    api.getMenus(),
                ]);
                if (cancelled) return;
                if (catRes?.data && catRes.data.length > 0) {
                    setCategories(catRes.data);
                }
                if (menuRes?.data && menuRes.data.length > 0) {
                    setMenus(menuRes.data);
                }
            } catch (err) {
                console.warn(
                    "Gagal sinkronisasi data server, tetap memakai data dummy:",
                    err,
                );
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    // Filter di sisi klien
    const query = searchQuery.trim().toLowerCase();
    const visibleMenus = menus.filter((m) => {
        if (activeCategory && m.category?.slug !== activeCategory) {
            return false;
        }
        if (!query) return true;
        return (
            m.name?.toLowerCase().includes(query) ||
            m.description?.toLowerCase().includes(query)
        );
    });

    const resetFilters = () => {
        setActiveCategory("");
        setSearchQuery("");
    };
    const isFiltering = activeCategory !== "" || searchQuery.trim() !== "";

    return (
        <div className="min-h-screen bg-stone-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 flex flex-col pb-24 sm:pb-12 transition-colors duration-200">
            {/* Top Navbar */}
            <Navbar 
                onOpenCart={() => setIsCartOpen(true)} 
                onOpenHistory={() => setIsHistoryOpen(true)} 
            />

            <main className="max-w-6xl mx-auto px-4 py-6 w-full flex-1">
                {isAdminView ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 px-4 py-2 rounded-2xl text-xs shadow-sm">
                            <span className="text-amber-500 dark:text-amber-400 font-semibold">
                                👨‍🍳 Mode Monitor Kasir & Dapur Aktif
                            </span>
                            <button
                                onClick={() => setIsAdminView(false)}
                                className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white underline font-medium"
                            >
                                ← Kembali ke Menu Pelanggan
                            </button>
                        </div>
                        <AdminPanel />
                    </div>
                ) : (
                    <>
                        {!isFiltering && <HeroBanner />}

                        {/* Category and Search Filter */}
                        <CategoryFilter
                            categories={categories}
                            activeCategory={activeCategory}
                            onSelectCategory={setActiveCategory}
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                        />

                        {/* Menu Catalog Section */}
                        <div className="mb-8">
                            <div className="flex items-baseline justify-between gap-3 mb-3 sm:mb-4">
                                <h3 className="font-extrabold text-lg sm:text-xl text-neutral-900 dark:text-white truncate">
                                    {searchQuery.trim()
                                        ? `Hasil untuk “${searchQuery.trim()}”`
                                        : activeCategory
                                          ? categories.find(
                                                (c) => c.slug === activeCategory,
                                            )?.name || "Daftar Menu"
                                          : "Semua Menu"}
                                </h3>
                                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-semibold shrink-0 tabular-nums">
                                    {visibleMenus.length} menu
                                </span>
                            </div>

                            {loading ? (
                                <div className="py-20 flex flex-col items-center justify-center text-neutral-400">
                                    <Loader2 className="w-8 h-8 animate-spin text-red-500 mb-2" />
                                    <p className="text-xs">
                                        Menyiapkan hidangan pedas lezat...
                                    </p>
                                </div>
                            ) : visibleMenus.length === 0 ? (
                                <div className="py-14 text-center bg-white dark:bg-neutral-900/40 border border-dashed border-neutral-300 dark:border-neutral-800 rounded-3xl p-6">
                                    <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                                        <SearchX className="w-6 h-6 text-neutral-400" />
                                    </div>
                                    <p className="font-bold text-neutral-800 dark:text-neutral-200 text-sm">
                                        Menu tidak ditemukan
                                    </p>
                                    <p className="text-xs text-neutral-500 mt-1 mb-4">
                                        Coba kata kunci lain atau lihat semua menu.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="text-xs font-bold px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white transition-colors"
                                    >
                                        Lihat Semua Menu
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
                                    {visibleMenus.map((menu, i) => (
                                        <div
                                            key={menu.id}
                                            className="animate-slide-up flex [&>*]:flex-1"
                                            style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}
                                        >
                                            <MenuCard
                                                menu={menu}
                                                onSelect={(m) => setSelectedMenu(m)}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </main>

            {/* Floating Mobile Sticky Cart Bar */}
            {!isAdminView &&
                totalItemsCount > 0 &&
                !isCartOpen &&
                !isCheckoutOpen && (
                    <div className="fixed bottom-0 inset-x-0 z-40 px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden bg-gradient-to-t from-stone-50 via-stone-50/80 dark:from-neutral-950 dark:via-neutral-950/80 to-transparent pointer-events-none animate-slide-up">
                        <button
                            type="button"
                            onClick={() => setIsCartOpen(true)}
                            className="pointer-events-auto w-full max-w-md mx-auto bg-red-600 active:bg-red-700 rounded-2xl p-3 flex items-center justify-between shadow-2xl shadow-red-700/30 text-white text-left"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-black/30 backdrop-blur-md flex items-center justify-center font-extrabold text-sm">
                                    {totalItemsCount}
                                </div>
                                <div>
                                    <p className="text-[11px] text-red-100 font-medium">
                                        Total Pesanan
                                    </p>
                                    <p className="font-extrabold text-sm">
                                        Rp {totalAmount.toLocaleString("id-ID")}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1 font-bold text-xs bg-black/20 hover:bg-black/30 px-3 py-2 rounded-xl transition-colors">
                                <span>Lihat Keranjang</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                        </button>
                    </div>
                )}

            <AddedToast />

            {/* Modals & Drawers */}
            {selectedMenu && (
                <MenuCustomModal
                    key={selectedMenu.id}
                    menu={selectedMenu}
                    onClose={() => setSelectedMenu(null)}
                />
            )}

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onOpenCheckout={() => setIsCheckoutOpen(true)}
            />

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                onOrderSuccess={(orderData) => setOrderSuccessData(orderData)}
            />

            <OrderSuccessModal
                orderData={orderSuccessData}
                onClose={() => setOrderSuccessData(null)}
                onOpenHistory={() => setIsHistoryOpen(true)}
            />

            <OrderHistoryModal
                isOpen={isHistoryOpen}
                onClose={() => setIsHistoryOpen(false)}
            />

            {/* Footer */}
            <footer className="mt-auto border-t border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-950 py-6 text-center text-xs text-neutral-500 transition-colors duration-200">
                <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-left">
                        <p className="font-bold text-neutral-800 dark:text-neutral-300">
                            Waroeng Pedes Puooll
                        </p>
                        <p className="text-[11px] text-neutral-500">
                            WA: 0852-3069-7857 • IG: @waroengpedespuooll •
                            TikTok: @pedes_pooll
                        </p>
                    </div>
                    <div className="flex items-center flex-wrap gap-3 sm:gap-4 text-neutral-600 dark:text-neutral-400 font-medium text-[11px]">
                        <button
                            onClick={() => setIsHistoryOpen(true)}
                            className="text-neutral-800 dark:text-neutral-300 hover:text-red-600 dark:hover:text-white transition-colors underline"
                        >
                            Riwayat Pesanan
                        </button>
                        <span>•</span>
                        <span>Buka: 10:00 - 22:00 WIB</span>
                        <button
                            onClick={() => setIsAdminView(!isAdminView)}
                            className="text-neutral-400 hover:text-neutral-600 dark:text-neutral-600 dark:hover:text-neutral-400 transition-colors"
                        >
                            {isAdminView ? "Lihat Menu" : "Akses Kasir"}
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default function App() {
    return (
        <CartProvider>
            <MainApp />
        </CartProvider>
    );
}
