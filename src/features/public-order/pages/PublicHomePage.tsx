import { Link } from "react-router-dom";
import {
  ShoppingBag,
  PackageSearch,
  ArrowRight,
  BadgeQuestionMark,
} from "lucide-react";

const MENUS = [
  {
    to: "/order-form",
    icon: ShoppingBag,
    title: "Order Form",
    desc: "Titip beli barang dari Thailand. Isi form.",
    cta: "Mulai order",
    tone: {
      card: "",
      tile: "text-ik-rose",
      cta: "text-ik-rose",
      arrow:
        "bg-ik-pink text-ik-rose-dark group-hover:bg-ik-rose group-hover:text-white",
      ring: "focus-visible:ring-ik-rose",
    },
  },
  {
    to: "/track",
    icon: PackageSearch,
    title: "Tracking Order",
    desc: "Cek status pesananmu pakai kode tracking.",
    cta: "Lacak pesanan",
    tone: {
      card: "ik-card-sky",
      tile: "text-ik-title",
      cta: "text-ik-title",
      arrow: "bg-ik-sky text-ik-title group-hover:bg-ik-title group-hover:text-white",
      ring: "focus-visible:ring-ik-title",
    },
  },
  {
    to: "/guidelines",
    icon: BadgeQuestionMark,
    title: "Guidelines and Fee",
    desc: "Baca panduan dan rincian biayanya.",
    cta: "Baca disini",
    tone: {
      card: "",
      tile: "text-ik-rose",
      cta: "text-ik-rose",
      arrow: "bg-ik-pink text-ik-rose-dark group-hover:bg-ik-rose group-hover:text-white",
      ring: "focus-visible:ring-ik-rose",
    },
  },
];

const PublicHomePage = () => (
  <div className="space-y-8">
    <section className="space-y-1">
      <p className="text-sm font-semibold text-ik-rose">
        Jastip Thailand → Indonesia
      </p>

      <h1 className="font-ik-title text-[32px] leading-tight text-ik-title md:text-[44px]">
        Mau ngapain hari ini?
      </h1>
    </section>

    <section className="grid gap-4 sm:grid-cols-2">
      {MENUS.map(({ to, icon: Icon, title, desc, cta, tone }) => (
        <Link
          key={to}
          to={to}
          className={`ik-card ik-card-menu group flex flex-col gap-4 transition-all duration-200
          hover:-translate-y-0.5 active:scale-[0.99]
          focus-visible:outline-none focus-visible:ring-2 ${tone.card} ${tone.ring}`}
        >
          <span
            className={`ik-star-tile flex items-center justify-center ${tone.tile}`}
          >
            <Icon className="h-8 w-8" strokeWidth={2} />
          </span>
          <div className="flex-1 space-y-1">
            <h2 className="font-ik-title text-[22px] text-ik-title">{title}</h2>
            <p className="text-sm leading-relaxed text-ik-mut">{desc}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className={`text-sm font-semibold ${tone.cta}`}>{cta}</span>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full transition group-hover:translate-x-0.5 ${tone.arrow}`}
            >
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  </div>
);

export default PublicHomePage;