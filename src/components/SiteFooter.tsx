import Image from "next/image";

const contacts = [
  { label: "الهاتف", value: "05 40 93 88 52", href: "tel:+213540938852" },
  {
    label: "واتساب",
    value: "06 63 12 45 06",
    href: "https://wa.me/213663124506",
  },
  {
    label: "البريد",
    value: "Contact@gtsdz.com",
    href: "mailto:Contact@gtsdz.com",
  },
];

const socials = [
  { label: "TikTok", value: "Gts_Travel", href: "https://www.tiktok.com/@Gts_Travel" },
  {
    label: "Facebook",
    value: "Gts Travel",
    href: "https://www.facebook.com/GtsTravel",
  },
  {
    label: "Instagram",
    value: "Gts_Travel_Tourism",
    href: "https://www.instagram.com/Gts_Travel_Tourism",
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-gts-blue/10 bg-gts-blue-deep text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:grid-cols-[1.2fr_1fr_1fr] sm:px-8">
        <div className="flex items-start gap-4">
          <Image
            src="/images/logo.jpg"
            alt="GTS Travel"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-white/30"
          />
          <div>
            <p className="text-lg font-extrabold">GTS Travel</p>
            <p className="text-white/85">للسياحة والأسفار</p>
            <p className="mt-2 max-w-sm text-sm leading-7 text-white/70">
              وكالة متخصصة في رحلات الحج والعمرة من الجزائر، بخدمة منظمة واهتمام
              بتفاصيل الرحلة.
            </p>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white/90">تواصل معنا</h2>
          <ul className="space-y-2 text-sm text-white/80">
            {contacts.map((item) => (
              <li key={item.label}>
                <span className="text-white/55">{item.label}: </span>
                <a href={item.href} className="hover:text-white">
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white/90">وسائل التواصل</h2>
          <ul className="space-y-2 text-sm text-white/80">
            {socials.map((item) => (
              <li key={item.label}>
                <span className="text-white/55">{item.label}: </span>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/55">
        © {new Date().getFullYear()} GTS Travel — للسياحة والأسفار
      </div>
    </footer>
  );
}
