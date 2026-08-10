import { Sparkles, Truck, ShieldCheck, Headphones } from "lucide-react";

const TRUST_ITEMS = [
    { icon: Truck, label: "Fast Delivery" },
    { icon: ShieldCheck, label: "1-Year Warranty" },
    { icon: Headphones, label: "24/7 Support" },
];

export default function MarketplaceHeader() {
    return (
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(135deg,#08152a_0%,#123e75_44%,#1f6ed4_74%,#2fc3c9_100%)] px-6 py-10 shadow-[0_22px_54px_rgba(8,21,42,0.28)] sm:px-8 sm:py-12 lg:px-10">
            {/* Decorative layers */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-300/18 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(3,10,23,0.2))]" />

            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center">
                
                <div className="max-w-2xl flex-1">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/14 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
                        <Sparkles className="h-4 w-4" />
                        Premium products & parts
                    </span>

                    <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                        SAAT Wash Products
                    </h1>

                    <p className="mt-3 max-w-xl text-base text-blue-50/90 sm:text-lg">
                        Discover reliable washing machines and replacement parts designed for
                        modern homes and businesses.
                    </p>

                    
                    <div className="mt-8 flex flex-wrap gap-4">
                        {TRUST_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm font-medium text-white backdrop-blur"
                                >
                                    <Icon className="h-4 w-4 text-cyan-100" />
                                    {item.label}
                                </div>
                            );
                        })}
                    </div>
                </div>

                
                <div className="hidden shrink-0 lg:block">
                    <div className="relative">
                        <div className="absolute inset-0 -rotate-6 rounded-[2rem] border border-white/20 bg-white/12 backdrop-blur" />
                        <img
                            src="/images/hero-header-machine.png"
                            alt="SAAT Wash washing machine"
                            className="relative h-64 w-72 rotate-3 rounded-[2rem] object-cover shadow-2xl shadow-blue-950/24 transition-transform duration-500 hover:rotate-0"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}