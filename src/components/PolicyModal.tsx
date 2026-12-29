export type PolicyType = 'privacy' | 'terms' | 'refund' | 'delivery';

interface PolicyModalProps {
  policy: PolicyType | null;
  onClose: () => void;
}

const POLICY_CONTENT: Record<PolicyType, { title: string; body: string[] }> = {
  delivery: {
    title: 'Direct Delivery Information',
    body: [
      'Every order is cooked fresh after you confirm and delivered directly by our in-house kitchen team with no third-party aggregators.',
      'Orders above ₹299 qualify for free direct delivery across all serviceable neighbourhoods.',
      'Typical delivery time is 15 to 35 minutes depending on distance and kitchen load.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Your saved profile details, delivery address, and order history are stored locally in your browser so you can reorder quickly.',
      'We only use your name, phone number, and address to prepare and deliver your meals directly.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Menu availability may vary depending on fresh ingredient stock during peak hours.',
      'Custom-priced items such as Chicken Subs are confirmed directly by our kitchen before dispatch.',
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    body: [
      'Orders may be cancelled before our kitchen begins preparation.',
      'If something arrives damaged or incorrect, contact us immediately on WhatsApp and we will replace or refund the affected item.',
    ],
  },
};

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;
  const content = POLICY_CONTENT[policy];

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-gutter-lg">
      <div
        className="absolute inset-0 bg-on-surface/45 animate-pb-fade"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={content.title}
        className="relative z-10 w-full max-w-md bg-surface-card rounded-t-2xl md:rounded-2xl p-gutter-xl shadow-xl animate-pb-modal flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-gutter-md">
          <h2 className="font-display text-headline-sm text-on-surface">{content.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {content.body.map((paragraph, idx) => (
            <p key={idx} className="font-body text-body-md text-secondary-text">
              {paragraph}
            </p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-gutter-sm min-h-[44px] rounded-full bg-primary text-on-primary font-label text-label-lg cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
