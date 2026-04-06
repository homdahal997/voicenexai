const trustItems = [
  "SOC 2 Compliant",
  "HIPAA Compliant",
  "TCPA Compliant",
  "GDPR Compliant",
];

type TrustBadgesProps = {
  className?: string;
  inverse?: boolean;
};

export default function TrustBadges({
  className = "",
  inverse = false,
}: TrustBadgesProps) {
  const pillClasses = inverse
    ? "border-white/20 bg-white/10 text-white"
    : "border-white/10 bg-white/[0.04] text-gray-200";

  const dotClasses = inverse ? "border-white/40" : "border-purple-400/40";
  const centerClasses = inverse ? "bg-white" : "bg-purple-400";

  return (
    <div className={className}>
      <p className={`mb-4 text-sm ${inverse ? "text-purple-100" : "text-gray-300"}`}>
        Trusted by <span className={inverse ? "text-white" : "text-purple-200"}>100+ agencies worldwide</span>
      </p>
      <div className="flex flex-wrap gap-3">
        {trustItems.map((item) => (
          <div
            key={item}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${pillClasses}`}
          >
            <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${dotClasses}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${centerClasses}`} />
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}