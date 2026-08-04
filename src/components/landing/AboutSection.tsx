type Props = {
    data: any;
};

export default function AboutSection({ data }: Props) {
    return (
        <section className="bg-slate-50 py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid items-center gap-16 lg:grid-cols-2">
                    <div className="relative overflow-hidden rounded-[2rem] min-h-[520px] shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
                        <img
                            src={data.image}
                            alt={data.title}
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08)_0%,rgba(15,23,42,0.18)_55%,rgba(15,23,42,0.58)_100%)]" />

                        <div className="absolute inset-x-6 bottom-6 rounded-[1.6rem] border border-white/25 bg-white/15 p-6 text-white backdrop-blur-md">
                            <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                                About Us
                            </span>
                            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                                {data.title}
                            </h2>
                            <p className="mt-3 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                                {data.description}
                            </p>
                        </div>
                    </div>

                    <div>
                        <span className="uppercase tracking-[4px] text-blue-600 font-semibold">
                            About Us
                        </span>

                        <h2 className="mt-4 text-5xl font-bold">
                            {data.title}
                        </h2>

                        <p className="mt-6 text-lg leading-9 text-slate-600">
                            {data.description}
                        </p>

                        <div className="mt-10 grid grid-cols-2 gap-5">
                            {data.features.map((item: any) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border bg-white p-6 shadow-md"
                                >
                                    <h3 className="text-xl font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-slate-500">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}