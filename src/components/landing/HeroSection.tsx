type Props = {
  data: {
    title: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
    image: string;
  };
};

export default function HeroSection({ data }: Props) {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
            {data.title}
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            {data.description}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
              {data.primaryButton}
            </button>

            <button className="border-2 border-slate-300 hover:border-slate-400 text-slate-700 px-8 py-3 rounded-lg font-semibold transition">
              {data.secondaryButton}
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg">
          <img src={data.image} alt="Hero" className="w-full h-auto" />
        </div>

      </div>
    </section>
  );
}