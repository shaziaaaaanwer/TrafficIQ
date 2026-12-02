import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconClassName?: string;
}

export default function FeatureCard({ icon: Icon, title, description, iconClassName = '' }: FeatureCardProps) {
  return (
    <div className="card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${iconClassName}`}>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <h3 className="font-display text-[17px] font-bold text-navy-900">{title}</h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-navy-600">{description}</p>
    </div>
  );
}
