export default function CTASection({
    data,
}: {
    data: any;
}) {
    return (
        <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-r from-blue-700 to-blue-900 px-4 py-16 text-center shadow-xl sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-6 text-center">
                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        {data.title}
                    </h2>
                    <p className="mt-6 w-full max-w-2xl text-xl leading-9 text-slate-100 sm:text-2xl">
                        {data.description}
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                        <button className="rounded-lg bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-slate-100">
                            {data.button1}
                        </button>
                        <button className="rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:bg-opacity-10">
                            {data.button2}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}