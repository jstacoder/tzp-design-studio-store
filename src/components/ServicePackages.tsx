import { useEffect, useState } from 'react';
import { Check, Zap } from 'lucide-react';
import { supabase, ServicePackage } from '../lib/supabase';

interface ServicePackagesProps {
  onSelectPackage: (packageId: string) => void;
}

export function ServicePackages({ onSelectPackage }: ServicePackagesProps) {
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPackages() {
      const { data, error } = await supabase
        .from('service_packages')
        .select('*')
        .order('price', { ascending: true });

      if (error) {
        console.error('Error fetching packages:', error);
      } else {
        setPackages(data || []);
      }
      setLoading(false);
    }

    fetchPackages();
  }, []);

  if (loading) {
    return (
      <section id="packages" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading packages...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="packages" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Choose Your Package
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Flexible options designed to fit businesses of all sizes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative bg-white rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl ${
                pkg.is_popular ? 'ring-2 ring-emerald-500 scale-105' : ''
              }`}
            >
              {pkg.is_popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <p className="text-slate-600 mb-6">{pkg.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">${pkg.price.toLocaleString()}</span>
                  <span className="text-slate-600 ml-2">one-time</span>
                </div>

                <div className="mb-6 pb-6 border-b border-slate-200">
                  <div className="text-sm text-slate-600">
                    Delivery: <span className="font-semibold text-slate-900">{pkg.turnaround_days} days</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    pkg.is_popular
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
