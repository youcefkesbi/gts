import Image from "next/image";
import { FeedbackForm } from "@/components/FeedbackForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { listGroups, listQuestions } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [groups, questions] = await Promise.all([listGroups(), listQuestions()]);

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative isolate min-h-[88vh] overflow-hidden">
        <Image
          src="/images/banner.jpg"
          alt="أجواء روحانية لرحلات الحج والعمرة"
          fill
          priority
          className="object-cover hero-drift"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gts-blue-deep/70 via-gts-blue/55 to-gts-blue-deep/85" />
        <div className="hero-glow pointer-events-none absolute -left-16 top-24 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-16 h-64 w-64 rounded-full bg-gts-red/25 blur-3xl" />

        <SiteHeader />

        <div className="relative z-10 mx-auto flex min-h-[88vh] w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8">
          <div className="max-w-2xl text-white">
            <p className="animate-rise text-sm font-medium tracking-[0.2em] text-white/80">
              GTS TRAVEL
            </p>
            <h1 className="animate-rise-delay mt-3 text-4xl font-extrabold leading-[1.25] sm:text-6xl">
              للسياحة والأسفار
            </h1>
            <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-8 text-white/90 sm:text-lg">
              رحلات حج وعمرة منظمة من الجزائر — شاركنا تقييمك لنرتقي بخدمتك في
              كل مجموعة.
            </p>
            <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
              <a
                href="#feedback"
                className="rounded-full bg-gts-red px-7 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-gts-red-deep"
              >
                ابدأ التقييم
              </a>
              <a
                href="#about"
                className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                عن الوكالة
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-extrabold text-gts-blue-deep sm:text-3xl">
            وكالة تضع راحتكم في قلب الرحلة
          </h2>
          <p className="mt-4 text-base leading-8 text-gts-muted sm:text-lg">
            في GTS Travel نرافق الحجاج والمعتمرين ببرامج واضحة، ومتابعة يومية،
            واهتمام بالتفاصيل من المطار إلى الإقامة. تقييمكم يساعدنا على تحسين
            شركات الطيران، الطعام، النقل، والتنظيم لكل مجموعة.
          </p>
        </div>
      </section>

      <section
        id="feedback"
        className="border-y border-gts-blue/10 bg-white/70 px-5 py-16 backdrop-blur sm:px-8"
      >
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wide text-gts-red">
            تقييم الرحلة
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-gts-blue-deep">
            أخبرنا عن تجربتك
          </h2>
          <p className="mt-3 text-gts-muted">
            اختر مجموعتك ثم أجب عن الأسئلة. لا يلزم تسجيل الدخول ولا نطلب بيانات
            شخصية.
          </p>
        </div>
        <FeedbackForm groups={groups} questions={questions} />
      </section>

      <SiteFooter />
    </div>
  );
}
