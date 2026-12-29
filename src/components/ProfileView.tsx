import { useState } from 'react';
import { DELIVERY_AREAS } from '../data/menu';
import { CustomerProfile } from '../types';

interface ProfileViewProps {
  profile: CustomerProfile;
  orderCount: number;
  onSaveProfile: (profile: CustomerProfile) => void;
  onViewOrders: () => void;
}

export function ProfileView({
  profile,
  orderCount,
  onSaveProfile,
  onViewOrders,
}: ProfileViewProps) {
  const [draft, setDraft] = useState<CustomerProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="flex-1 max-w-[760px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop py-gutter-xl md:py-section-sm pb-28 md:pb-section-lg flex flex-col gap-gutter-xl">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
            Your Profile
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-secondary-text mt-gutter-xs">
            Save your delivery details for faster direct ordering.
          </p>
        </div>

        <button
          type="button"
          onClick={onViewOrders}
          className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-surface-card border border-outline-strong text-primary font-label text-label-md hover:bg-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            receipt_long
          </span>
          <span>Orders ({orderCount})</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-card border border-outline rounded-2xl p-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div>
            <label htmlFor="profile-name" className="block font-label text-label-md text-on-surface mb-1">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Your name"
              className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="profile-phone" className="block font-label text-label-md text-on-surface mb-1">
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="tel"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              placeholder="10-digit mobile number"
              className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div>
            <label htmlFor="profile-email" className="block font-label text-label-md text-on-surface mb-1">
              Email (Optional)
            </label>
            <input
              id="profile-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="profile-area" className="block font-label text-label-md text-on-surface mb-1">
              Default Delivery Area
            </label>
            <select
              id="profile-area"
              value={draft.areaId}
              onChange={(e) => setDraft({ ...draft, areaId: e.target.value })}
              className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              {DELIVERY_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}, {area.city} ({area.eta})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="profile-address" className="block font-label text-label-md text-on-surface mb-1">
            Street Address
          </label>
          <textarea
            id="profile-address"
            rows={3}
            value={draft.address}
            onChange={(e) => setDraft({ ...draft, address: e.target.value })}
            placeholder="Flat/House no., building name, landmark"
            className="w-full p-gutter-md rounded-xl bg-surface border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
          <button
            type="submit"
            className="min-h-[48px] px-gutter-2xl rounded-full bg-primary text-on-primary hover:bg-primary-20 transition-colors font-label text-label-lg cursor-pointer"
          >
            Save Details
          </button>

          {savedNotice && (
            <span className="font-label text-label-md text-success flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                check
              </span>
              Saved locally
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
