type Service = {
  title: string;
  description: string;
};

export default function ServicesSection({
  data,
}: {
  data: Service[];
}) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">

          {data.map((service) => (
            <div
              key={service.title}
              className="bg-white shadow-md rounded-xl p-8 hover:shadow-lg transition"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                    <span>Learn more</span>
                    <span className="ml-2">→</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}