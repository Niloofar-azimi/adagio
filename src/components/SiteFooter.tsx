import Link from "next/link";

/** Footer link groups, mirroring the reference site. */
const FOOTER_COLUMNS: { label: string; ariaLabel: string; links: { href: string; label: string; title: string }[] }[] = [
  {
    label: "فروشگاه",
    ariaLabel: "فروشگاه",
    links: [
      { href: "/store#featured", label: "ویژه", title: "محصولات ویژه آداجیو" },
      { href: "/store", label: "محصولات", title: "مشاهده محصولات آداجیو" },
      { href: "/store/collections", label: "کالکشن‌ها", title: "کالکشن های آداجیو" },
      { href: "/store/categories", label: "دسته‌بندی‌ها", title: "دسته بندی محصولات" },
    ],
  },
  {
    label: "درباره ما",
    ariaLabel: "اطلاعات آداجیو",
    links: [
      { href: "/about", label: "درباره", title: "درباره برند آداجیو" },
      { href: "/contact-me", label: "تماس", title: "تماس با آداجیو" },
      { href: "/terms", label: "قوانین و مقررات مرجوعی", title: "قوانین و مقررات خرید" },
    ],
  },
  {
    label: "راهنما",
    ariaLabel: "راهنمای خرید",
    links: [
      { href: "/blog", label: "بلاگ", title: "مجله آداجیو" },
      { href: "/store/order-guide", label: "ارسال سفارش", title: "شرایط ارسال سفارش" },
    ],
  },
];

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 2 11 13" strokeLinecap="round" />
      <path d="M22 2 15 22l-4-7-7-4 18-9Z" />
    </svg>
  );
}

/** Site-wide footer: about blurb, link columns, trust seal, copyright. */
export default function SiteFooter() {
  return (
    <footer className="border-t border-white/8 px-5 pt-16 pb-24 md:px-16 md:pt-24 md:pb-8">
      <div className="mb-16 grid grid-cols-2 gap-10 md:grid-cols-4">
        <section aria-label="درباره آداجیو">
          <p
            style={{ direction: "ltr" }}
            className="mb-4 font-logo text-[28px] italic text-foreground"
          >
            Adagio
          </p>
          <p className="max-w-60 text-sm leading-[1.8] text-muted-foreground">
            آداجیو، فروشگاه تیشرت‌های اورسایز و مینیمال با الهام از موسیقی، هنر و
            استایل‌های نوستالژیک.
          </p>
        </section>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.label} aria-label={column.ariaLabel}>
            <p className="mb-5 text-[13px] text-foreground">{column.label}</p>
            {column.links.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                title={link.title}
                className="mb-3.5 block text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            {column.label === "راهنما" && (
              <a
                referrerPolicy="origin"
                target="_blank"
                rel="noopener noreferrer"
                href="https://trustseal.enamad.ir/?id=7276644&Code=VOfqVN0wuHU960NvnRnlN7H6Wndv5BEg"
                className="inline-block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  referrerPolicy="origin"
                  src="https://trustseal.enamad.ir/logo.aspx?id=7276644&Code=VOfqVN0wuHU960NvnRnlN7H6Wndv5BEg"
                  alt="نماد اعتماد الکترونیکی"
                  style={{ cursor: "pointer" }}
                />
              </a>
            )}
          </nav>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/8 pt-8">
        <p className="text-[13px] text-[#5a5a5a]">© ۲۰۲۶ آداجیو. تمامی حقوق محفوظ است.</p>
        <div className="flex gap-3.5" aria-label="شبکه های اجتماعی آداجیو">
          <a
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Adagio"
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white/15 text-[11px] tracking-[0.5px] text-muted-foreground transition-colors hover:border-white/40 hover:text-foreground"
            href="https://instagram.com/adagio_style"
          >
            <InstagramIcon />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram Adagio"
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white/15 text-[11px] tracking-[0.5px] text-muted-foreground transition-colors hover:border-white/40 hover:text-foreground"
            href="https://t.me/adagiostyle"
          >
            <TelegramIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
