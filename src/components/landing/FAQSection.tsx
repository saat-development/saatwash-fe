export default function FAQSection({
    data,
}: {
    data: any[];
}) {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-9xl font-bold text-center text-slate-900 sm:text-[10rem]">
                    Frequently Asked Questions
                </h2>
                <div className="max-w-3xl mx-auto mt-20">
                    {data.map((faq) => (
                        <div 
                        key={faq.question}
                        className="border-b border-slate-200 py-12"
                        >
                            <h3 className="font-semibold text-4xl lg:text-5xl text-slate-900 flex items-center justify-between cursor-pointer group">
                                <span>{faq.question}</span>
                                <span className="text-blue-600 group-hover:text-blue-700 text-4xl lg:text-5xl">+</span>
                            </h3>
                            <p className="text-2xl lg:text-3xl text-slate-600 mt-6 leading-10">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    );
}