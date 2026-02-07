import { AlertCircle, TrendingDown, Users } from 'lucide-react';

export function Problem() {
  const stats = [
    {
      icon: AlertCircle,
      value: '85%',
      label: 'of brand images are never tagged',
    },
    {
      icon: TrendingDown,
      value: '$2.4M',
      label: 'average annual lost engagement value',
    },
    {
      icon: Users,
      value: '10K+',
      label: 'potential influencer connections missed',
    },
  ];

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The Hidden Cost of Dark Mentions
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Millions of brand mentions happen daily without tags, hashtags, or
            direct attribution. You're missing valuable opportunities.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center transition-all hover:border-blue-300 hover:shadow-lg"
              >
                <div className="rounded-full bg-blue-100 p-3">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <p className="mt-4 text-4xl font-bold text-gray-900">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
