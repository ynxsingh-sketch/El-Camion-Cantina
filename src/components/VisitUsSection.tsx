import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/cantinaData';

export function VisitUsSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section id="visit" className="bg-[#183026] text-[#FAF7F2] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E8A592] mb-3">
                Visit Us
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.14] font-semibold text-[#FAF7F2] text-balance mb-6">
                Find Us on Avenue A in the East Village
              </h2>
              <p className="text-base leading-relaxed text-[#FAF7F2]/85 tracking-[0.01em] mb-8 max-w-xl">
                Steps from Tompkins Square Park between East 12th and East 13th Street. Reach out
                by phone or email to verify seating and current dining room hours.
              </p>

              <dl className="space-y-6 border-t border-[#FAF7F2]/15 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E8A592] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#FAF7F2]/70 mb-1">
                      Address
                    </dt>
                    <dd className="text-base font-medium text-[#FAF7F2]">
                      {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
                    </dd>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-[#E8A592] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Address copied to clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy street address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#E8A592] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#FAF7F2]/70 mb-1">
                      Phone
                    </dt>
                    <dd>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="text-base font-medium text-[#FAF7F2] tabular-nums hover:text-[#E8A592] transition-colors underline-offset-4 hover:underline"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#E8A592] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#FAF7F2]/70 mb-1">
                      Email
                    </dt>
                    <dd>
                      <a
                        href={RESTAURANT_INFO.emailHref}
                        className="text-base font-medium text-[#FAF7F2] hover:text-[#E8A592] transition-colors underline-offset-4 hover:underline break-all"
                      >
                        {RESTAURANT_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#E8A592] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#FAF7F2]/70 mb-1">
                      Opening Hours
                    </dt>
                    <dd className="text-base font-medium text-[#FAF7F2]">
                      {RESTAURANT_INFO.hoursStatus}
                    </dd>
                    <p className="text-xs text-[#FAF7F2]/70 mt-1">
                      Call {RESTAURANT_INFO.phoneDisplay} or email before visiting to confirm daily
                      service hours.
                    </p>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 bg-[#12261E] border border-[#FAF7F2]/15 rounded-sm p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#E8A592] font-semibold">
                      Neighborhood Map Locator
                    </p>
                    <h3 className="font-display text-xl font-medium text-[#FAF7F2] mt-1">
                      194 Avenue A · East Village
                    </h3>
                  </div>
                  <span className="text-xs text-[#FAF7F2]/70 tabular-nums">NY 10009</span>
                </div>

                {/* Clean architectural SVG East Village street diagram */}
                <div className="rounded-sm overflow-hidden border border-[#FAF7F2]/12 bg-[#162C23]">
                  <svg
                    viewBox="0 0 560 320"
                    role="img"
                    aria-label="Street locator diagram showing El Camion Cantina at 194 Avenue A near East 12th Street and Tompkins Square Park in New York"
                    className="w-full h-auto block"
                  >
                    <rect width="560" height="320" fill="#152921" />

                    {/* Tompkins Square Park block */}
                    <rect
                      x="318"
                      y="214"
                      width="202"
                      height="92"
                      rx="2"
                      fill="#1F3E31"
                      stroke="#FAF7F2"
                      strokeOpacity="0.16"
                    />
                    <text
                      x="419"
                      y="264"
                      textAnchor="middle"
                      fill="#FAF7F2"
                      fillOpacity="0.65"
                      fontSize="11"
                      letterSpacing="1.2"
                    >
                      TOMPKINS SQUARE PARK
                    </text>

                    {/* East-West cross streets */}
                    <line x1="20" y1="68" x2="540" y2="68" stroke="#FAF7F2" strokeOpacity="0.18" strokeWidth="10" />
                    <line x1="20" y1="142" x2="540" y2="142" stroke="#FAF7F2" strokeOpacity="0.22" strokeWidth="12" />
                    <line x1="20" y1="210" x2="540" y2="210" stroke="#FAF7F2" strokeOpacity="0.18" strokeWidth="10" />

                    {/* North-South Avenues */}
                    <line x1="120" y1="16" x2="120" y2="304" stroke="#FAF7F2" strokeOpacity="0.16" strokeWidth="12" />
                    <line x1="290" y1="16" x2="290" y2="304" stroke="#FAF7F2" strokeOpacity="0.32" strokeWidth="18" />
                    <line x1="468" y1="16" x2="468" y2="205" stroke="#FAF7F2" strokeOpacity="0.16" strokeWidth="12" />

                    {/* Street labels */}
                    <text x="42" y="61" fill="#FAF7F2" fillOpacity="0.65" fontSize="11">
                      E 13th St
                    </text>
                    <text x="42" y="134" fill="#FAF7F2" fillOpacity="0.75" fontSize="11">
                      E 12th St
                    </text>
                    <text x="42" y="203" fill="#FAF7F2" fillOpacity="0.65" fontSize="11">
                      E 11th St
                    </text>
                    <text
                      x="108"
                      y="286"
                      fill="#FAF7F2"
                      fillOpacity="0.6"
                      fontSize="11"
                      transform="rotate(-90 108 286)"
                    >
                      1st Avenue
                    </text>
                    <text
                      x="276"
                      y="286"
                      fill="#FAF7F2"
                      fillOpacity="0.88"
                      fontSize="12"
                      fontWeight="600"
                      transform="rotate(-90 276 286)"
                    >
                      Avenue A
                    </text>

                    {/* 194 Avenue A pin */}
                    <circle cx="290" cy="112" r="24" fill="#B84A2E" fillOpacity="0.25" />
                    <circle cx="290" cy="112" r="9" fill="#B84A2E" stroke="#FAF7F2" strokeWidth="2.5" />

                    <rect
                      x="312"
                      y="86"
                      width="174"
                      height="52"
                      rx="3"
                      fill="#FAF7F2"
                    />
                    <text x="324" y="108" fill="#183026" fontSize="12" fontWeight="700">
                      El Camion Cantina
                    </text>
                    <text x="324" y="125" fill="#5E5952" fontSize="11">
                      194 Avenue A · NYC 10009
                    </text>
                  </svg>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={RESTAURANT_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#B84A2E] hover:bg-[#9B3B22] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] border border-[#FAF7F2]/35 hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
