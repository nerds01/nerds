"use client";

import { useState } from "react";

const NAV = [
  { href: "#portfolio", label: "포트폴리오" },
  { href: "#services", label: "서비스" },
  { href: "#process", label: "프로세스" },
  { href: "#faq", label: "FAQ" },
];

const PORTFOLIO = [
  { title: "커머스 광고 숏폼", tag: "AD SHORT-FORM" },
  { title: "앱 설치 캠페인 소재", tag: "PERFORMANCE" },
  { title: "브랜드 필름", tag: "BRAND FILM" },
  { title: "모션그래픽 인트로", tag: "MOTION" },
  { title: "제품 상세 영상", tag: "PRODUCT" },
  { title: "SNS 시리즈 콘텐츠", tag: "SERIES" },
];

const SERVICES = [
  {
    name: "로고 / 브로슈어",
    desc: "브랜드의 첫인상을 결정하는 아이덴티티 디자인",
    price: "50만원~",
    features: ["로고 시안 3종", "브로슈어 기획·디자인", "인쇄용 파일 납품", "수정 2회 포함"],
    main: false,
  },
  {
    name: "광고소재 숏폼 3종 패키지",
    desc: "전환 데이터 기반으로 설계하는 퍼포먼스 광고 소재",
    price: "120만원~",
    features: [
      "후킹 구조가 다른 숏폼 3종",
      "타겟·소구점 기획 포함",
      "자막·사운드·모션 풀 편집",
      "매체별 비율 대응 (9:16 / 1:1 / 16:9)",
      "수정 3회 포함",
    ],
    main: true,
  },
  {
    name: "모션그래픽 / UI·UX",
    desc: "서비스의 완성도를 끌어올리는 모션과 화면 설계",
    price: "협의",
    features: ["모션그래픽 제작", "앱·웹 UI 디자인", "프로토타입 제작", "개발 핸드오프 지원"],
    main: false,
  },
];

const PROCESS = [
  {
    step: "01",
    title: "상담 · 견적",
    desc: "목표와 예산을 듣고 24시간 내 견적을 드립니다.",
  },
  {
    step: "02",
    title: "기획 · 시나리오",
    desc: "타겟과 소구점을 정리해 스토리보드로 확정합니다.",
  },
  {
    step: "03",
    title: "제작 · 편집",
    desc: "촬영·디자인·편집을 진행하며 중간 시안을 공유합니다.",
  },
  {
    step: "04",
    title: "피드백 · 납품",
    desc: "합의된 횟수의 수정을 거쳐 최종 파일을 납품합니다.",
  },
];

const FAQ = [
  {
    q: "제작 기간은 얼마나 걸리나요?",
    a: "숏폼 3종 패키지 기준 기획 확정 후 2~3주가 소요됩니다. 촬영 여부, 수정 범위에 따라 달라질 수 있으며 견적 시 일정표를 함께 드립니다.",
  },
  {
    q: "촬영 없이 보유한 소스만으로도 제작이 가능한가요?",
    a: "가능합니다. 제품 사진, 기존 촬영본, UGC 소스만으로도 편집·모션 중심의 소재를 제작할 수 있습니다. 소스가 부족한 경우 촬영을 별도 견적으로 제안드립니다.",
  },
  {
    q: "수정은 몇 회까지 가능한가요?",
    a: "패키지별 기본 수정 횟수(숏폼 3회, 디자인 2회)가 포함되어 있습니다. 추가 수정은 범위에 따라 회당 비용이 발생하며, 사전에 항상 안내드립니다.",
  },
  {
    q: "광고 운영(매체 집행)도 해주시나요?",
    a: "저희는 소재 제작에 집중합니다. 다만 운영사와 협업 경험이 많아, 필요 시 검증된 퍼포먼스 운영 파트너를 연결해 드립니다.",
  },
  {
    q: "세금계산서 발행이 가능한가요?",
    a: "네, 계약금·잔금 각 단계에서 전자세금계산서를 발행해 드립니다. 계약서 작성 후 진행하므로 정산 관련 서류도 함께 챙겨드립니다.",
  },
];

function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-lime-400/30 bg-lime-400/5 p-10 text-center">
        <p className="text-xl font-bold text-lime-400">문의가 접수되었습니다</p>
        <p className="mt-3 text-sm text-neutral-400">
          영업일 기준 24시간 내에 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: 폼 전송 연동 (이메일 API, 슬랙 웹훅, 구글시트 등)
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-sm text-neutral-400">이름 *</span>
          <input
            required
            name="name"
            placeholder="홍길동"
            className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none placeholder:text-neutral-600 focus:border-lime-400"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm text-neutral-400">연락처 *</span>
          <input
            required
            name="contact"
            placeholder="010-0000-0000 또는 이메일"
            className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none placeholder:text-neutral-600 focus:border-lime-400"
          />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="text-sm text-neutral-400">예산 *</span>
        <select
          required
          name="budget"
          defaultValue=""
          className="appearance-none rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-lime-400"
        >
          <option value="" disabled>
            예산 범위를 선택해주세요
          </option>
          <option>100만원 미만</option>
          <option>100~300만원</option>
          <option>300~500만원</option>
          <option>500만원 이상</option>
          <option>미정 (상담 후 결정)</option>
        </select>
      </label>
      <label className="grid gap-1.5">
        <span className="text-sm text-neutral-400">문의 내용 *</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="어떤 제품/서비스인지, 원하시는 작업과 일정을 알려주세요."
          className="resize-none rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none placeholder:text-neutral-600 focus:border-lime-400"
        />
      </label>
      <button
        type="submit"
        className="mt-2 rounded-xl bg-lime-400 px-6 py-4 text-base font-bold text-black transition hover:bg-lime-300"
      >
        3분 견적받기
      </button>
      <p className="text-center text-xs text-neutral-600">
        영업일 기준 24시간 내 회신드립니다.
      </p>
    </form>
  );
}

export default function Home() {
  return (
    <div className="flex-1">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-neutral-900 bg-black/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" className="text-sm font-black tracking-widest">
            NERDS<span className="text-lime-400">.</span>
          </a>
          <nav className="hidden gap-8 text-sm text-neutral-400 md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-lime-400 px-4 py-2 text-xs font-bold text-black transition hover:bg-lime-300 md:px-5 md:text-sm"
          >
            3분 견적받기
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-lime-400/10 blur-3xl"
          />
          <div className="mx-auto max-w-6xl px-5 pt-24 pb-20 text-center md:pt-36 md:pb-32">
            <p className="mb-6 text-xs font-bold tracking-[0.35em] text-lime-400 md:text-sm">
              NERDS CREATIVE OFFICE
            </p>
            <h1 className="mx-auto max-w-3xl text-3xl leading-snug font-black md:text-5xl md:leading-tight">
              조회수용 숏폼이 아니라,
              <br />
              <span className="text-lime-400">구매로 전환되는</span> 광고 소재를
              만듭니다
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-neutral-400 md:text-base">
              보기 좋은 영상이 아니라 팔리는 영상. 타겟의 구매 심리를 설계한
              기획부터 매체별 최적화 납품까지, 전환에 필요한 것만 만듭니다.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contact"
                className="w-full rounded-full bg-lime-400 px-8 py-4 text-base font-bold text-black transition hover:bg-lime-300 sm:w-auto"
              >
                3분 견적받기
              </a>
              <a
                href="#portfolio"
                className="w-full rounded-full border border-neutral-700 px-8 py-4 text-base font-bold text-neutral-300 transition hover:border-neutral-500 hover:text-white sm:w-auto"
              >
                포트폴리오 보기
              </a>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="scroll-mt-16 border-t border-neutral-900">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <p className="text-xs font-bold tracking-[0.3em] text-lime-400">WORK</p>
            <h2 className="mt-3 text-2xl font-black md:text-4xl">포트폴리오</h2>
            <p className="mt-3 text-sm text-neutral-400 md:text-base">
              최근 작업 중 공개 가능한 프로젝트입니다.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO.map((item) => (
                /* TODO: placeholder를 영상 embed(YouTube/Vimeo iframe)로 교체 */
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"
                >
                  <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-950">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-neutral-700 transition group-hover:border-lime-400 group-hover:bg-lime-400/10">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-5 w-5 fill-neutral-500 transition group-hover:fill-lime-400"
                        aria-hidden
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-wider text-neutral-400">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5">
                    <p className="text-sm font-semibold">{item.title}</p>
                    <span className="text-xs text-neutral-600">영상 준비 중</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services / Pricing */}
        <section id="services" className="scroll-mt-16 border-t border-neutral-900">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <p className="text-xs font-bold tracking-[0.3em] text-lime-400">SERVICES</p>
            <h2 className="mt-3 text-2xl font-black md:text-4xl">서비스 & 가격</h2>
            <p className="mt-3 text-sm text-neutral-400 md:text-base">
              모든 견적은 상담 후 범위에 맞춰 확정됩니다.
            </p>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <div
                  key={s.name}
                  className={`relative flex flex-col rounded-2xl border p-7 ${
                    s.main
                      ? "-order-1 border-lime-400 bg-lime-400/5 lg:order-none"
                      : "border-neutral-800 bg-neutral-950"
                  }`}
                >
                  {s.main && (
                    <span className="absolute -top-3 left-6 rounded-full bg-lime-400 px-3 py-1 text-[11px] font-black text-black">
                      MAIN
                    </span>
                  )}
                  <h3 className="text-lg font-bold">{s.name}</h3>
                  <p className="mt-2 text-sm text-neutral-400">{s.desc}</p>
                  <p className="mt-5 text-3xl font-black">
                    {s.price}
                    {s.price !== "협의" && (
                      <span className="ml-1 text-sm font-medium text-neutral-500">
                        VAT 별도
                      </span>
                    )}
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-neutral-800 pt-6">
                    {s.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-neutral-300">
                        <span className="mt-0.5 text-lime-400">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-7 rounded-xl py-3 text-center text-sm font-bold transition ${
                      s.main
                        ? "bg-lime-400 text-black hover:bg-lime-300"
                        : "border border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white"
                    }`}
                  >
                    견적 문의
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-16 border-t border-neutral-900">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <p className="text-xs font-bold tracking-[0.3em] text-lime-400">PROCESS</p>
            <h2 className="mt-3 text-2xl font-black md:text-4xl">진행 프로세스</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p) => (
                <div
                  key={p.step}
                  className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"
                >
                  <p className="font-mono text-sm font-bold text-lime-400">{p.step}</p>
                  <h3 className="mt-3 text-base font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 border-t border-neutral-900">
          <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
            <p className="text-xs font-bold tracking-[0.3em] text-lime-400">FAQ</p>
            <h2 className="mt-3 text-2xl font-black md:text-4xl">자주 묻는 질문</h2>
            <div className="mt-10 space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-neutral-800 bg-neutral-950 px-6 py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold md:text-base [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-lime-400 transition group-open:rotate-45">＋</span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 border-t border-neutral-900">
          <div className="mx-auto max-w-2xl px-5 py-20 md:py-28">
            <p className="text-center text-xs font-bold tracking-[0.3em] text-lime-400">
              CONTACT
            </p>
            <h2 className="mt-3 text-center text-2xl font-black md:text-4xl">
              프로젝트 문의
            </h2>
            <p className="mt-3 text-center text-sm text-neutral-400 md:text-base">
              3분이면 충분합니다. 아래 내용만 남겨주세요.
            </p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-900">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <p className="text-sm font-black tracking-widest">
            NERDS<span className="text-lime-400">.</span> CREATIVE OFFICE
          </p>
          {/* TODO: 사업자정보 입력 (상호 / 대표자 / 사업자등록번호 / 주소 / 이메일 / 통신판매업 신고번호) */}
          <div className="mt-4 space-y-1 text-xs leading-relaxed text-neutral-600">
            <p>상호: — · 대표: — · 사업자등록번호: —</p>
            <p>주소: — · 이메일: —</p>
          </div>
          <p className="mt-6 text-xs text-neutral-700">
            © {new Date().getFullYear()} NERDS CREATIVE OFFICE. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
