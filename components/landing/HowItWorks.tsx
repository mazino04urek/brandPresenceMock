import { Bell, Eye, Sparkles, Zap } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: Eye,
      title: 'Detect',
      description:
        'Our visual AI scans social media platforms to identify your brand in images and videos, even without tags.',
    },
    {
      icon: Sparkles,
      title: 'Enrich',
      description:
        'Automatically extract context, sentiment, and user information from every detected mention.',
    },
    {
      icon: Bell,
      title: 'Alert',
      description:
        'Get real-time notifications when high-value mentions are detected. Never miss an opportunity.',
    },
    {
      icon: Zap,
      title: 'Act',
      description:
        'Engage directly, track influencers, or convert mentions into leads with one-click workflows.',
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Four simple steps to unlock hidden brand value
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    {step.description}
                  </p>
                  {index < steps.length - 1 && (
                    <div className="absolute -right-4 top-8 hidden h-0.5 w-8 bg-blue-200 lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
