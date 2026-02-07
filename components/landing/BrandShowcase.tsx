export function BrandShowcase() {
  const brands = [
    { name: 'StrideWear', logo: '👟', color: 'bg-blue-100 text-blue-600' },
    { name: 'PureBean Coffee', logo: '☕', color: 'bg-purple-100 text-purple-600' },
    { name: 'UrbanFit Apparel', logo: '👕', color: 'bg-green-100 text-green-600' },
    { name: 'TechPack', logo: '🎒', color: 'bg-amber-100 text-amber-600' },
    { name: 'FreshBrew', logo: '🥤', color: 'bg-cyan-100 text-cyan-600' },
    { name: 'StyleVault', logo: '👔', color: 'bg-rose-100 text-rose-600' },
  ];

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Leading Brands
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Brands of all sizes use BrandPresence to maximize their social
            impact
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center rounded-xl border border-gray-200 p-6 transition-all hover:border-blue-300 hover:shadow-lg"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl ${brand.color}`}
              >
                {brand.logo}
              </div>
              <p className="mt-3 text-xs font-medium text-gray-600">
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
