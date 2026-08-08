import { Icon } from "@iconify/react";

type Props = {
  card: {
    title: string;
    value: string;
    subtitle?: string;
    progress?: number;
    icon: string;
    color: string;
  };
};

export default function Card({ card }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{ backgroundColor: `${card.color}20` }}
        >
          <Icon
            icon={card.icon}
            className="text-2xl"
            style={{ color: card.color }}
          />
        </div>

        <h3 className="text-sm font-medium text-gray-600">{card.title}</h3>
      </div>

      {/* Value */}
      <h2 className="mt-5 text-3xl font-bold text-gray-900">{card.value}</h2>

      {/* Subtitle */}
      {card.subtitle && (
        <p className="mt-2 text-sm text-gray-500">{card.subtitle}</p>
      )}

     
    </div>
  );
}
