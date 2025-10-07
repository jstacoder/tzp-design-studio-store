import { MessageSquare, Palette, Code, Rocket } from 'lucide-react';

export function Process() {
  const steps = [
    {
      icon: MessageSquare,
      title: 'Discovery',
      description: 'We learn about your business, goals, and target audience to create the perfect strategy.',
    },
    {
      icon: Palette,
      title: 'Design',
      description: 'Our designers create beautiful, modern mockups that align with your brand identity.',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Expert developers build your site with clean code, ensuring speed and reliability.',
    },
    {
      icon: Rocket,
      title: 'Launch',
      description: 'We deploy your website and provide training and support to ensure success.',
    },
  ];

  return (
    <section id="process" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our Proven Process
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            From concept to launch, we guide you through every step
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mb-4 relative">
                  <step.icon className="w-8 h-8 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-emerald-500/30 -translate-x-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
