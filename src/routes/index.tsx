import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import dashboardHero from "@/assets/dashboard-hero.jpg";
import analyticsImg from "@/assets/analytics.jpg";
import crmImg from "@/assets/crm.jpg";
import ordersImg from "@/assets/orders.jpg";
import whatsappImg from "@/assets/whatsapp.jpg";
import aiImg from "@/assets/ai.jpg";
import hrImg from "@/assets/hr.jpg";
import securityImg from "@/assets/security.jpg";
import filesImg from "@/assets/files.jpg";
import logoImg from "@/assets/logo.png";
import {
  ArrowLeft,
  PlayCircle,
  Users,
  ShoppingCart,
  MessageCircle,
  Sparkles,
  UserCheck,
  Settings2,
  ShieldCheck,
  BarChart3,
  Bell,
  Check,
  Zap,
  Layers,
  Lock,
  TrendingUp,
  FileText,
  Phone,
  Mail,
  MapPin,
  Crown,
  Rocket,
  Building2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EN TEC — نظام CRM و ERP متكامل لإدارة أعمالك" },
      { name: "description", content: "منصة سحابية متكاملة لإدارة المبيعات والعملاء والموظفين والتواصل والتقارير، مع دعم واتساب والذكاء الاصطناعي ولوحات تحكم لحظية." },
      { property: "og:title", content: "EN TEC — نظام CRM و ERP متكامل" },
      { property: "og:description", content: "كل أعمالك في منصة واحدة." },
    ],
  }),
  component: Index,
});

const trustItems = [
  { icon: ShoppingCart, label: "إدارة المبيعات" },
  { icon: Users, label: "إدارة العملاء" },
  { icon: MessageCircle, label: "واتساب" },
  { icon: Sparkles, label: "الذكاء الاصطناعي" },
  { icon: BarChart3, label: "التقارير الذكية" },
  { icon: UserCheck, label: "إدارة الموظفين" },
];

const features = [
  {
    icon: Users,
    title: "إدارة متكاملة للعملاء والعملاء المحتملين",
    desc: "قم ببناء قاعدة بيانات مركزية للعملاء، وتتبع العملاء المحتملين، وجدولة المتابعات، وتحويل الفرص إلى مبيعات حقيقية بسهولة.",
    points: ["إدارة العملاء", "إدارة العملاء المحتملين", "نظام المتابعة", "سجل النشاطات"],
    image: crmImg,
    tag: "CRM",
  },
  {
    icon: ShoppingCart,
    title: "تحكم كامل في دورة المبيعات",
    desc: "إدارة الطلبات من لحظة إنشائها وحتى إتمامها مع متابعة دقيقة لحالة كل طلب وتحليل أداء فريق المبيعات.",
    points: ["إدارة الطلبات", "حالات الطلب", "تتبع دورة البيع", "تقارير المبيعات"],
    image: ordersImg,
    tag: "Sales",
  },
  {
    icon: MessageCircle,
    title: "تواصل أسرع وأكثر احترافية",
    desc: "اجمع كل قنوات التواصل في مكان واحد. أدر محادثات واتساب وتواصل فريق العمل دون الحاجة للتنقل بين التطبيقات.",
    points: ["ربط واتساب", "محادثات داخلية", "إشعارات فورية", "بريد إلكتروني"],
    image: whatsappImg,
    tag: "Communication",
  },
  {
    icon: Sparkles,
    title: "ذكاء اصطناعي يساعد فريقك يومياً",
    desc: "استفد من الذكاء الاصطناعي في الردود السريعة، المساعدة التشغيلية، وتحسين إنتاجية الموظفين.",
    points: ["AI Chat", "اقتراح الردود", "أتمتة المهام", "تحسين الإنتاجية"],
    image: aiImg,
    tag: "AI",
  },
  {
    icon: UserCheck,
    title: "إدارة الموظفين والعمولات بسهولة",
    desc: "تابع حضور الموظفين وحالات الاتصال واحتسب العمولات بدقة مع نظام موارد بشرية متكامل.",
    points: ["إدارة العمولات", "التواجد المباشر", "إعدادات العمل", "إدارة المستخدمين"],
    image: hrImg,
    tag: "HR",
  },
  // {
  //   icon: Settings2,
  //   title: "تنظيم الخدمات والعمليات التشغيلية",
  //   desc: "قم بإدارة الخدمات والمناطق البيعية وتنظيم العمليات التشغيلية داخل الشركة بكفاءة عالية.",
  //   points: ["إدارة الخدمات", "المناطق البيعية", "توزيع العمليات", "متابعة الأداء"],
  //   image: servicesImg,
  //   tag: "Operations",
  // },
];

const whyCards = [
  { icon: Layers, title: "منصة واحدة لكل أعمالك", desc: "لا حاجة لاستخدام عدة برامج منفصلة، كل أدوات الإدارة والتواصل والمبيعات في مكان واحد." },
  { icon: MessageCircle, title: "واتساب مدمج داخل النظام", desc: "تابع محادثات العملاء مباشرة من النظام دون التنقل بين التطبيقات." },
  { icon: Sparkles, title: "ذكاء اصطناعي مدمج", desc: "مساعدة فورية للموظفين وتحسين سرعة العمل والردود." },
  { icon: Lock, title: "صلاحيات متقدمة", desc: "تحكم كامل في صلاحيات الموظفين والأقسام." },
  { icon: ShieldCheck, title: "أمان مؤسسي", desc: "أنظمة مصادقة قوية وسجل تدقيق شامل لجميع العمليات." },
  { icon: TrendingUp, title: "قابل للتوسع", desc: "مناسب للشركات الصغيرة والمتوسطة والكبيرة." },
];

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Trust />
      <Features />
      <Analytics />
      <WhyUs />
      <Security />
      <Files />
      <Pricing />
      <BookingForm />
      <FinalCTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <img src={logoImg} alt="EN TEC" className="h-9 w-auto object-contain" />
          <span className="text-lg font-extrabold tracking-tight">
            <span className="text-foreground">EN</span>
            <span className="text-brand-gradient"> TEC</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="transition hover:text-foreground">المميزات</a>
          <a href="#analytics" className="transition hover:text-foreground">التحليلات</a>
          <a href="#why" className="transition hover:text-foreground">لماذا نحن</a>
          <a href="#security" className="transition hover:text-foreground">الأمان</a>
          <a href="#pricing" className="transition hover:text-foreground">الباقات</a>
          <a href="#contact" className="transition hover:text-foreground">تواصل</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#booking" className="inline-flex items-center gap-1 rounded-lg bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-elevated transition hover:opacity-95">
            ابدأ الآن
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,oklch(0.55_0.22_270/0.06)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.55_0.22_270/0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-24 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pt-24">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold text-muted-foreground backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-brand-gradient" />
            منصة CRM و ERP متكاملة
          </div>
          <h1 className="mt-5 text-balance text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            كل <span className="text-brand-gradient">أعمالك</span> في منصة واحدة
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            نظام CRM و ERP متكامل يساعد الشركات على إدارة المبيعات والعملاء والموظفين والتواصل والتقارير من مكان واحد، مع دعم واتساب والذكاء الاصطناعي ولوحات تحكم لحظية.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#booking" className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-bold text-white shadow-elevated transition hover:opacity-95">
              احجز نسختك التجريبية الآن
              <ArrowLeft className="h-4 w-4" />
            </a>
            {/* <a href="#features" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition hover:bg-accent">
              <PlayCircle className="h-5 w-5 text-brand" />
              شاهد النظام
            </a> */}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <Stat value="+10K" label="مستخدم نشط" />
            <Stat value="99.9%" label="جاهزية النظام" />
            <Stat value="24/7" label="دعم فني" />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-3xl" />
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
              <div className="flex items-center gap-1.5 border-b border-border bg-muted/40 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>
              <img src={dashboardHero} alt="لوحة التحكم الرئيسية" width={1920} height={1080} className="w-full" />
            </div>
            <FloatingBadge className="-top-4 -right-4" icon={TrendingUp} label="نمو المبيعات" value="+38%" />
            <FloatingBadge className="-bottom-6 -left-4" icon={Users} label="عملاء جدد" value="1,284" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-2xl font-extrabold text-foreground">{value}</span>
      <span>{label}</span>
    </div>
  );
}

function FloatingBadge({
  icon: Icon,
  label,
  value,
  className = "",
}: {
  icon: typeof Users;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`absolute hidden items-center gap-3 rounded-2xl border border-border bg-card/95 p-3 pe-4 shadow-elevated backdrop-blur animate-float sm:flex ${className}`}>
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-extrabold">{value}</div>
      </div>
    </div>
  );
}

function Trust() {
  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="mb-6 text-center text-sm font-semibold text-muted-foreground">منصة شاملة تجمع كل ما تحتاجه شركتك</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {trustItems.map(({ icon: Icon, label }) => (
            <div key={label} className="group flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 transition hover:border-brand/40 hover:shadow-elevated">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-brand transition group-hover:bg-brand-gradient group-hover:text-white">
                <Icon className="h-4 w-4" />
              </div>
              <span className="truncate text-sm font-bold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <SectionHeader
        eyebrow="المميزات"
        title="كل الأدوات التي تحتاجها لإدارة شركتك"
        subtitle="من إدارة العملاء والمبيعات إلى الموارد البشرية والتواصل الداخلي، كل شيء يعمل معاً داخل منصة واحدة."
      />
      <div className="mt-16 space-y-24">
        {features.map((f, i) => (
          <FeatureRow key={f.title} feature={f} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function FeatureRow({
  feature,
  reverse,
}: {
  feature: (typeof features)[number];
  reverse: boolean;
}) {
  const Icon = feature.icon;
  return (
    <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand">
          <Icon className="h-3.5 w-3.5" />
          {feature.tag}
        </div>
        <h3 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{feature.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{feature.desc}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {feature.points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm font-semibold">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
                <Check className="h-3.5 w-3.5" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative">
        <div className="absolute -inset-4 -z-10 rounded-[1.5rem] bg-brand-gradient opacity-15 blur-2xl" />
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
          <img src={feature.image} alt={feature.title} width={1280} height={900} loading="lazy" className="w-full" />
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-bold text-brand">
        {eyebrow}
      </div>
      <h2 className="mt-4 text-balance text-4xl font-black tracking-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function Analytics() {
  const points = ["إحصائيات فورية", "مؤشرات الأداء", "تحليلات المبيعات", "تقارير العملاء", "قياس أداء الموظفين"];
  return (
    <section id="analytics" className="relative overflow-hidden bg-gradient-to-b from-card/50 to-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="التحليلات"
          title="اتخذ قرارات مبنية على البيانات"
          subtitle="لوحات تحكم تفاعلية وتقارير لحظية تمنحك رؤية كاملة لأداء الشركة والمبيعات والموظفين."
        />
        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
          {points.map((p) => (
            <li key={p} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
              <BarChart3 className="h-4 w-4 text-brand" />
              {p}
            </li>
          ))}
        </ul>
        <div className="relative mt-14">
          <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
            <div className="flex items-center gap-1.5 border-b border-border bg-muted/40 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>
            <img src={analyticsImg} alt="تقارير ولوحات التحليلات" width={1920} height={1080} loading="lazy" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <SectionHeader eyebrow="لماذا نحن" title="لماذا تختار نظامنا؟" subtitle="مزايا تجعلنا الخيار الأمثل لإدارة أعمالك بثقة وكفاءة." />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyCards.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-elevated">
            <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-brand-gradient opacity-0 blur-3xl transition group-hover:opacity-20" />
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white shadow-elevated">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Security() {
  const items = ["نظام صلاحيات متقدم", "Audit Log كامل", "Authentication آمن", "حماية البيانات", "إدارة المستخدمين"];
  return (
    <section id="security" className="bg-card/40 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand">
            <ShieldCheck className="h-3.5 w-3.5" />
            الأمان
          </div>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-tight sm:text-5xl">
            أمان وشفافية على مستوى المؤسسات
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {items.map((it) => (
              <li key={it} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-gradient text-white">
                  <Lock className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold">{it}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
            <img src={securityImg} alt="سجل التدقيق وصلاحيات المستخدمين" width={1280} height={900} loading="lazy" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Files() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-gradient opacity-15 blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
            <img src={filesImg} alt="إدارة الملفات والإشعارات" width={1280} height={900} loading="lazy" className="w-full" />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand">
            <FileText className="h-3.5 w-3.5" />
            الملفات والإشعارات
          </div>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-tight sm:text-5xl">
            إدارة الملفات والإشعارات من مكان واحد
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            شارك الملفات بأمان وتابع كل التحديثات والإشعارات المهمة لحظة بلحظة.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { icon: FileText, label: "مشاركة آمنة للملفات" },
              { icon: Bell, label: "إشعارات لحظية" },
              { icon: Lock, label: "صلاحيات الوصول" },
              { icon: Layers, label: "تنظيم المجلدات" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-10 text-white shadow-elevated sm:p-16">
        <div className="absolute inset-0 -z-0 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.12),transparent_40%)]" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-4xl font-black tracking-tight sm:text-5xl">جاهز لتطوير طريقة إدارة أعمالك؟</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/90">
            ابدأ اليوم واكتشف كيف يمكن لمنصتنا أن تزيد الإنتاجية وتحسن إدارة المبيعات والعملاء والعمليات التشغيلية.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#booking" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand shadow-elevated transition hover:bg-white/95">
              احجز نسختك التجريبية الآن
              <ArrowLeft className="h-4 w-4" />
            </a>
            <a href="#pricing" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20">
              اطلب عرضاً توضيحياً
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const WHATSAPP_URL = "https://wa.me/17087938563";
  return (
    <footer id="contact" className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#top" className="flex items-center gap-2">
              <img src={logoImg} alt="EN TEC" className="h-10 w-auto object-contain" />
              <span className="text-xl font-extrabold tracking-tight">
                <span className="text-foreground">EN</span>
                <span className="text-brand-gradient"> TEC</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              EN TEC — منصة متكاملة لإدارة CRM و ERP تساعد شركتك على النمو والتطور.
            </p>
            <p className="mt-3 text-xs font-bold tracking-widest text-brand">INNOVATING THE FUTURE</p>
          </div>

          <div>
            <h4 className="text-sm font-extrabold">المنتج</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><a href="#features" className="transition hover:text-foreground">المميزات</a></li>
              <li><a href="#analytics" className="transition hover:text-foreground">التحليلات</a></li>
              <li><a href="#security" className="transition hover:text-foreground">الأمان</a></li>
              <li><a href="#pricing" className="transition hover:text-foreground">الباقات</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-extrabold">الشركة</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><a href="#why" className="transition hover:text-foreground">لماذا EN TEC</a></li>
              <li><a href="#booking" className="transition hover:text-foreground">احجز نسخة تجريبية</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-foreground">تواصل عبر واتساب</a></li>
              <li><a href="mailto:info@entec.store" className="transition hover:text-foreground">راسلنا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-extrabold">تواصل معنا</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-foreground">
                  <Phone className="h-4 w-4 text-brand" />
                  +1 708 793 8563
                </a>
              </li>
              <li>
                <a href="mailto:info@entec.store" className="inline-flex items-center gap-2 transition hover:text-foreground">
                  <Mail className="h-4 w-4 text-brand" />
                  info@entec.store
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" />
                متوفر عالمياً عبر السحابة
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} EN TEC. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#features" className="transition hover:text-foreground">المميزات</a>
            <a href="#pricing" className="transition hover:text-foreground">الباقات</a>
            <a href="#booking" className="transition hover:text-foreground">احجز الآن</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const WHATSAPP_NUMBER = "17087938563";

const plans = [
  {
    id: "basic",
    name: "Basic",
    icon: Rocket,
    price: "$29",
    period: "/ شهرياً",
    desc: "مناسب للشركات الناشئة والفرق الصغيرة.",
    features: [
      "حتى 5 مستخدمين",
      "إدارة CRM الأساسية",
      "إدارة الطلبات والمبيعات",
      "تقارير أساسية",
      "دعم فني خلال ساعات العمل",
    ],
    highlight: false,
    cta: "ابدأ بـ Basic",
  },
  {
    id: "pro",
    name: "Pro",
    icon: Crown,
    price: "$79",
    period: "/ شهرياً",
    desc: "الأنسب للشركات النامية التي تحتاج أتمتة متقدمة.",
    features: [
      "حتى 25 مستخدم",
      "كل مزايا Basic",
      "تكامل واتساب الكامل",
      "مساعد الذكاء الاصطناعي",
      "تقارير وتحليلات متقدمة",
      "دعم فني على مدار الساعة",
    ],
    highlight: true,
    cta: "اختر Pro",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    price: "مخصص",
    period: "",
    desc: "حلول مؤسسية بمواصفات وأمان متقدم.",
    features: [
      "مستخدمون غير محدودين",
      "كل مزايا Pro",
      "صلاحيات ومسارات موافقة متقدمة",
      "تكاملات مخصصة وAPI",
      "Audit Log كامل وأمان مؤسسي",
      "مدير حساب مخصص",
    ],
    highlight: false,
    cta: "تواصل للمؤسسات",
  },
] as const;

function Pricing() {
  const select = (planName: string) => {
    const el = document.getElementById("booking");
    const planInput = document.getElementById("plan-select") as HTMLSelectElement | null;
    const typeInput = document.getElementById("type-select") as HTMLSelectElement | null;
    if (planInput) planInput.value = planName;
    if (typeInput) typeInput.value = "subscription";
    el?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <SectionHeader
        eyebrow="الباقات"
        title="اختر الباقة المناسبة لشركتك"
        subtitle="باقات مرنة تنمو مع أعمالك. ابدأ صغيراً وارتقِ كلما توسعت شركتك."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {plans.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.id}
              className={`relative flex flex-col rounded-2xl border bg-card p-8 transition hover:-translate-y-1 hover:shadow-elevated ${p.highlight ? "border-brand shadow-elevated ring-2 ring-brand/30" : "border-border"
                }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-bold text-white shadow-elevated">
                  الأكثر شهرة
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white shadow-elevated">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-extrabold">{p.name}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-black tracking-tight">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => select(p.name)}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition ${p.highlight
                  ? "bg-brand-gradient text-white shadow-elevated hover:opacity-95"
                  : "border border-border bg-background text-foreground hover:bg-accent"
                  }`}
              >
                {p.cta}
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function BookingForm() {
  const [form, setForm] = useState({
    type: "demo",
    plan: "Pro",
    name: "",
    company: "",
    phone: "",
    email: "",
    employees: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitting(true);
    const typeLabel = form.type === "demo" ? "حجز نسخة تجريبية" : "اشتراك فعلي";
    const lines = [
      `*طلب جديد من موقع EN TEC*`,
      `النوع: ${typeLabel}`,
      `الباقة: ${form.plan}`,
      `الاسم: ${form.name}`,
      form.company && `الشركة: ${form.company}`,
      `الهاتف: ${form.phone}`,
      form.email && `البريد: ${form.email}`,
      form.employees && `عدد الموظفين: ${form.employees}`,
      form.notes && `ملاحظات: ${form.notes}`,
    ].filter(Boolean).join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => setSubmitting(false), 800);
  };

  return (
    <section id="booking" className="bg-card/40 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="ابدأ الآن"
          title="احجز نسختك التجريبية أو اشترك مباشرة"
          subtitle="املأ النموذج وسنتواصل معك فوراً عبر واتساب لتفعيل حسابك أو ترتيب عرض توضيحي."
        />
        <form
          onSubmit={onSubmit}
          className="mt-12 grid gap-5 rounded-3xl border border-border bg-background p-6 shadow-elevated sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="نوع الطلب">
              <select id="type-select" value={form.type} onChange={update("type")} className="form-input">
                <option value="demo">حجز نسخة تجريبية</option>
                <option value="subscription">اشتراك فعلي</option>
              </select>
            </Field>
            <Field label="الباقة">
              <select id="plan-select" value={form.plan} onChange={update("plan")} className="form-input">
                <option value="Basic">Basic</option>
                <option value="Pro">Pro</option>
                <option value="Enterprise">Enterprise</option>
              </select>
            </Field>
            <Field label="الاسم الكامل *">
              <input required maxLength={80} value={form.name} onChange={update("name")} className="form-input" placeholder="اسمك الكامل" />
            </Field>
            <Field label="اسم الشركة">
              <input maxLength={120} value={form.company} onChange={update("company")} className="form-input" placeholder="اسم شركتك" />
            </Field>
            <Field label="رقم الهاتف / واتساب *">
              <input required maxLength={30} value={form.phone} onChange={update("phone")} className="form-input" placeholder="+9665XXXXXXXX" />
            </Field>
            <Field label="البريد الإلكتروني">
              <input type="email" maxLength={120} value={form.email} onChange={update("email")} className="form-input" placeholder="you@company.com" />
            </Field>
            <Field label="عدد الموظفين">
              <select value={form.employees} onChange={update("employees")} className="form-input">
                <option value="">اختر</option>
                <option value="1-5">1 - 5</option>
                <option value="6-25">6 - 25</option>
                <option value="26-100">26 - 100</option>
                <option value="100+">+100</option>
              </select>
            </Field>
            <Field label="ملاحظات">
              <input maxLength={300} value={form.notes} onChange={update("notes")} className="form-input" placeholder="أي تفاصيل إضافية" />
            </Field>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
            <p className="text-xs text-muted-foreground">سيتم تحويلك إلى واتساب لإرسال طلبك مباشرة لفريق EN TEC.</p>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-elevated transition hover:opacity-95 disabled:opacity-60"
            >
              <MessageCircle className="h-4 w-4" />
              {submitting ? "جاري الإرسال..." : "إرسال عبر واتساب"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-foreground">{label}</span>
      {children}
    </label>
  );
}
