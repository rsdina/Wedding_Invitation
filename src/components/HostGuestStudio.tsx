import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Plus, Trash2, Users } from 'lucide-react';
import { WeddingData } from '../types/wedding';
import { BengaliAlponaDivider } from './RoyalOrnaments';

interface HostGuestStudioProps {
  data: WeddingData;
  onExitHostMode?: () => void;
  onPreviewGuest?: (guestName: string) => void;
}

interface GuestEntry {
  id: string;
  name: string;
}

const HOST_GUESTS_STORAGE_KEY = 'atika_nadim_host_guest_list_v1';

const SAMPLE_GUESTS: GuestEntry[] = [
  { id: '1', name: 'Mr. & Mrs. Rahman & Family' },
  { id: '2', name: 'Dr. Tariqul Islam & Family' },
  { id: '3', name: 'Ms. Farhana Karim' },
];

function loadHostGuests(): GuestEntry[] {
  try {
    const raw = window.localStorage.getItem(HOST_GUESTS_STORAGE_KEY);
    if (!raw) return SAMPLE_GUESTS;
    const parsed = JSON.parse(raw) as GuestEntry[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_GUESTS;
  } catch {
    return SAMPLE_GUESTS;
  }
}

export function HostGuestStudio({
  data,
  onExitHostMode,
  onPreviewGuest,
}: HostGuestStudioProps) {
  const [guests, setGuests] = useState<GuestEntry[]>(loadHostGuests);
  const [baseUrl, setBaseUrl] = useState<string>(
    () => `${window.location.origin}${window.location.pathname}`
  );
  const [singleName, setSingleName] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(HOST_GUESTS_STORAGE_KEY, JSON.stringify(guests));
    } catch {
      // Ignore storage errors
    }
  }, [guests]);

  const buildGuestUrl = (guestName: string) => {
    try {
      const url = new URL(baseUrl.trim() || window.location.origin);
      url.search = '';
      url.hash = '';
      url.searchParams.set('guest', guestName.trim());
      return url.toString();
    } catch {
      const url = new URL(window.location.href);
      url.search = '';
      url.hash = '';
      url.searchParams.set('guest', guestName.trim());
      return url.toString();
    }
  };

  const handleAddSingle = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = singleName.trim();
    if (!trimmed) return;
    setGuests((prev) => [{ id: `${Date.now()}-${Math.random()}`, name: trimmed }, ...prev]);
    setSingleName('');
  };

  const handleBulkAdd = (e: FormEvent) => {
    e.preventDefault();
    const lines = bulkInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    const newEntries: GuestEntry[] = lines.map((name, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random()}`,
      name,
    }));
    setGuests((prev) => [...newEntries, ...prev]);
    setBulkInput('');
  };

  const handleCopy = async (entry: GuestEntry) => {
    const link = buildGuestUrl(entry.name);
    let copied = false;
    try {
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = link;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }
    if (copied) {
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === entry.id ? null : cur)), 2000);
    }
  };

  const handleDelete = (id: string) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  const brideFirst = data.brideName.split(' ')[0];
  const groomShort = data.groomName.split(' ')[1] || data.groomName.split(' ')[0];

  return (
    <div className="min-h-screen bg-[#FBF6EE] px-4 py-12 text-[#2B0910] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border-2 border-[#C99B35] bg-gradient-to-b from-[#FFFDF9] to-[#F3E9D8] p-6 shadow-xl sm:p-10">
          <div className="text-center">
            <p className="font-cinzel text-xs font-semibold tracking-[0.22em] text-[#0B3B2E] uppercase">
              Private Host Link Generator
            </p>
            <h1 className="font-cinzel mt-2 text-2xl font-semibold text-[#4A0815] uppercase sm:text-3xl">
              {brideFirst} &amp; {groomShort} — Personalized Guest Invitations
            </h1>
            <BengaliAlponaDivider className="my-4" />
            <p className="font-cormorant mx-auto max-w-2xl text-lg text-[#4E1C26]">
              Create unique invitation links for every guest. When a guest opens their personalized
              link, their name appears inside the royal envelope and invitation card with no edit
              buttons visible.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-[#C99B35]/50 bg-white/80 p-4 sm:p-5">
            <label className="block">
              <span className="font-cinzel text-xs font-semibold tracking-wider text-[#4A0815] uppercase">
                Published Wedding Website URL
              </span>
              <input
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="Paste your published live URL here after publishing"
                className="font-cormorant mt-1.5 w-full rounded-lg border border-[#C99B35]/60 bg-white px-3.5 py-2 text-base text-[#2B0910] focus:border-[#5C0A1B] focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Add Single Guest */}
            <form
              onSubmit={handleAddSingle}
              className="rounded-2xl border border-[#C99B35]/50 bg-white/80 p-5"
            >
              <label className="block">
                <span className="font-cinzel text-xs font-semibold tracking-wider text-[#4A0815] uppercase">
                  Add One Guest or Family
                </span>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={singleName}
                    onChange={(e) => setSingleName(e.target.value)}
                    placeholder="e.g. Dr. Nusrat Jahan & Family"
                    className="font-cormorant min-w-0 flex-1 rounded-lg border border-[#C99B35]/60 bg-white px-3.5 py-2 text-lg text-[#2B0910] focus:border-[#5C0A1B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="font-cinzel inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#5C0A1B] px-4 py-2 text-xs font-semibold tracking-wider text-[#FFF3CA] uppercase transition-colors hover:bg-[#7A162B] whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </label>
            </form>

            {/* Paste Multiple Guests */}
            <form
              onSubmit={handleBulkAdd}
              className="rounded-2xl border border-[#C99B35]/50 bg-white/80 p-5"
            >
              <label className="block">
                <span className="font-cinzel text-xs font-semibold tracking-wider text-[#0B3B2E] uppercase">
                  Bulk Add Guests (One Name Per Line)
                </span>
                <textarea
                  rows={2}
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  placeholder={'Mr. Mahmudul Hasan\nMrs. Salma Begum & Family'}
                  className="font-cormorant mt-2 w-full rounded-lg border border-[#C99B35]/60 bg-white px-3.5 py-2 text-base text-[#2B0910] focus:border-[#0B3B2E] focus:outline-none"
                />
              </label>
              <div className="mt-2 flex justify-end">
                <button
                  type="submit"
                  className="font-cinzel inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B3B2E] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FFF8E6] uppercase transition-colors hover:bg-[#135442] whitespace-nowrap shrink-0"
                >
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add All Lines</span>
                </button>
              </div>
            </form>
          </div>

          {/* Generated Guest Links List */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-cinzel text-sm font-semibold tracking-wider text-[#4A0815] uppercase">
                Guest Invite Links ({guests.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  if (onExitHostMode) {
                    onExitHostMode();
                  } else {
                    window.location.href = window.location.pathname;
                  }
                }}
                className="font-cinzel text-xs font-medium tracking-wider text-[#0B3B2E] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#5C0A1B]"
              >
                Open Standard Guest Card
              </button>
            </div>

            {guests.length === 0 ? (
              <p className="font-cormorant rounded-xl border border-dashed border-[#C99B35]/60 py-8 text-center text-lg italic text-[#6E1226]/75">
                No guests added yet. Enter a guest name above to generate their royal invite link.
              </p>
            ) : (
              <ul className="divide-y divide-[#D4AF37]/30 overflow-hidden rounded-2xl border border-[#C99B35]/50 bg-white/90">
                {guests.map((guest) => {
                  const link = buildGuestUrl(guest.name);
                  const isCopied = copiedId === guest.id;
                  return (
                    <li
                      key={guest.id}
                      className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="font-cormorant text-xl font-semibold text-[#4A0815]">
                          {guest.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#6E1226]/70">{link}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(guest)}
                          className="font-cinzel inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#5C0A1B] px-4 py-1.5 text-[11px] font-medium tracking-wider text-[#FFF3CA] uppercase transition-colors hover:bg-[#7A162B] whitespace-nowrap shrink-0"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (onPreviewGuest) {
                              onPreviewGuest(guest.name);
                            } else {
                              window.open(link, '_blank', 'noopener,noreferrer');
                            }
                          }}
                          className="font-cinzel inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#0B3B2E]/40 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-[#0B3B2E] uppercase transition-colors hover:bg-[#EBF4F0] whitespace-nowrap shrink-0"
                        >
                          <span>Preview</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(guest.id)}
                          aria-label={`Remove ${guest.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6E1226]/20 text-[#6E1226]/70 transition-colors hover:bg-[#F5D5D8]/40 hover:text-[#5C0A1B]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
