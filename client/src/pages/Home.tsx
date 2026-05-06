/**
 * Design reminder: Soft Civic Notionism.
 * This page is a one-page portal, not the application itself. Prioritize clarity,
 * student-friendly trust, mobile readability, and one unified official LINE CTA.
 * 
 * Mobile-first optimization: Larger touch targets, generous spacing, readable typography.
 */

import { CtaButton } from "@/components/landing/CtaButton";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { ASSETS, LINKS } from "@/lib/site";
import {
  CalendarPlus,
  ChevronDown,
  ListChecks,
  Map,
  MessageCircle,
  Route,
  ShieldCheck,
  Sparkles,
  CarTaxiFront,
  UserCheck,
  UsersRound,
  HelpCircle,
  Send,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: CarTaxiFront,
    title: "相乗り募集を作成",
    description: "出発地、目的地、日時、人数などを入力して募集できます。",
  },
  {
    icon: UsersRound,
    title: "募集に参加申請",
    description: "条件に合う募集を見つけて、参加申請できます。",
  },
  {
    icon: UserCheck,
    title: "申請の承認・拒否",
    description: "募集者は参加希望者を確認し、承認または拒否できます。",
  },
  {
    icon: ListChecks,
    title: "募集状況を一覧で確認",
    description: "募集中、満員、締切などの状態をわかりやすく確認できます。",
  },
  {
    icon: CalendarPlus,
    title: "Googleカレンダーに追加",
    description: "予定を忘れないようにカレンダーに追加できます。",
  },
  {
    icon: Map,
    title: "Googleマップでルート確認",
    description: "出発地から目的地までのルートを確認できます。",
  },
];

const steps = [
  ["公式LINEを友だち追加する", "まずは案内を受け取れるようにします。"],
  [
    "公式LINEからアプリを開く",
    "LINE内の案内から、みんなのタクシーへ進みます。",
  ],
  ["LINEログインを許可する", "本人確認や申請管理のために必要です。"],
  ["募集一覧を見る", "日時、行き先、空き状況を確認します。"],
  ["募集を作る、または参加申請する", "自分の予定に合わせて行動を選びます。"],
  ["承認結果や募集状況を確認する", "参加確定かどうかを必ず確認します。"],
  [
    "必要に応じて便利機能を使う",
    "GoogleカレンダーやGoogleマップで予定とルートを確認します。",
  ],
];

const cautions = [
  {
    title: "ログイン・認証について",
    items: [
      "最初にLINEログインを許可してください。本人確認や申請管理のために必要です。",
      "必ず公式LINEを友だち追加してください。お知らせや案内を受け取るために必須です。",
    ],
  },
  {
    title: "募集内容の入力について",
    items: [
      "募集内容は正確に入力してください。出発地、目的地、日時、人数などの情報が間違っていると、参加者が混乱します。",
      "募集を作成したら、必ず内容を確認してから公開してください。",
    ],
  },
  {
    title: "参加申請・承認について",
    items: [
      "参加申請しただけでは参加確定ではありません。募集者に承認されたら参加確定です。",
      "募集者は参加希望者を確認し、承認または拒否してください。",
      "承認後のキャンセルはできるだけ避けてください。やむを得ずキャンセルする場合は、早めに募集者へ連絡してください。",
    ],
  },
  {
    title: "集合・移動について",
    items: [
      "集合時間には余裕を持って行動してください。遅刻は他の参加者に迷惑がかかります。",
      "実際のタクシー予約は、必要に応じて各自または募集者が行ってください。アプリは募集・参加管理のツールです。",
    ],
  },
  {
    title: "個人情報について",
    items: [
      "個人情報や連絡先の扱いには注意してください。アプリ内で共有した情報は、参加者間で適切に管理してください。",
      "不適切な使用や漏洩があった場合は、すぐにお問い合わせフォームから報告してください。",
    ],
  },
];

const faqs = [
  ["LINEログインは必要ですか？", "はい。本人確認や申請管理のために必要です。"],
  [
    "公式LINEの友だち追加は必要ですか？",
    "はい。お知らせや案内を受け取るために、必ず追加してください。",
  ],
  [
    "参加申請したらすぐ乗れますか？",
    "いいえ。募集者に承認されたら参加確定です。",
  ],
  [
    "タクシーの予約までアプリでできますか？",
    "現時点では、実際のタクシー会社への予約はアプリ外で行います。",
  ],
  [
    "満員と締切の違いは何ですか？",
    "満員は定員に達した状態、締切は募集者が募集を終了した状態です。",
  ],
  [
    "Googleマップでルート確認できますか？",
    "はい。ルートを見るボタンから確認できる想定です。",
  ],
];

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-20 px-4 py-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/80 bg-white/78 px-3 py-3 shadow-[0_8px_24px_rgba(16,40,71,0.08)] backdrop-blur-md sm:rounded-full sm:px-4 sm:py-3">
        <a
          href="#top"
          className="flex items-center gap-2 font-black text-[#102847] text-sm sm:text-base"
          aria-label="みんなのタクシー トップへ"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#102847] text-[#f4c542] sm:h-10 sm:w-10">
            <CarTaxiFront className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">みんなのタクシー</span>
          <span className="sm:hidden">タクシー</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 text-xs font-bold text-[#415167] md:flex lg:gap-6 lg:text-sm">
          <a className="hover:text-[#102847] transition" href="#about">
            とは
          </a>
          <a className="hover:text-[#102847] transition" href="#features">
            できること
          </a>
          <a className="hover:text-[#102847] transition" href="#steps">
            使い方
          </a>
          <a className="hover:text-[#102847] transition" href="#faq">
            FAQ
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 hover:bg-white/50 rounded-lg transition"
          aria-label="メニューを開く"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5 text-[#102847]" />
          ) : (
            <Menu className="h-5 w-5 text-[#102847]" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 rounded-2xl border border-white/80 bg-white/95 backdrop-blur-md p-4 space-y-3">
          <a
            href="#about"
            className="block px-4 py-3 rounded-lg hover:bg-[#f0f4f8] text-[#102847] font-bold text-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            とは
          </a>
          <a
            href="#features"
            className="block px-4 py-3 rounded-lg hover:bg-[#f0f4f8] text-[#102847] font-bold text-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            できること
          </a>
          <a
            href="#steps"
            className="block px-4 py-3 rounded-lg hover:bg-[#f0f4f8] text-[#102847] font-bold text-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            使い方
          </a>
          <a
            href="#faq"
            className="block px-4 py-3 rounded-lg hover:bg-[#f0f4f8] text-[#102847] font-bold text-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            FAQ
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-12 pt-3 sm:px-6 sm:pb-16 lg:px-8 lg:pb-24"
    >
      <div className="absolute inset-x-0 top-[-8rem] -z-10 mx-auto h-[20rem] max-w-5xl rounded-full bg-[#dff4fd] blur-3xl sm:top-[-12rem] sm:h-[28rem]" />
      <div className="mx-auto grid max-w-6xl items-center gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative z-10">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f4c542]/40 bg-white/80 px-3 py-1.5 text-xs font-black text-[#102847] shadow-sm sm:mb-5 sm:px-4 sm:py-2 sm:text-sm">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-[#d7a900]" aria-hidden="true" />
            神山まるごと高専生向け
          </p>
          <h1 className="text-3xl font-black leading-[1.1] tracking-[-0.05em] text-[#102847] sm:text-5xl sm:leading-[1.08] sm:tracking-[-0.06em] lg:text-7xl">
            みんなの
            <br className="sm:hidden" />
            タクシー
          </h1>
          <p className="mt-3 text-lg font-black leading-tight tracking-[-0.02em] text-[#183a5d] sm:mt-5 sm:text-2xl sm:tracking-[-0.03em] lg:text-3xl">
            タクシー相乗りを、もっとわかりやすく。
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#415167] sm:mt-5 sm:text-base sm:leading-9 lg:text-lg">
            募集・参加・承認管理をひとつにまとめた、神山まるごと高専生向けの相乗りサポートアプリです。
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:gap-4 sm:flex-row sm:items-center">
            <CtaButton />
            <p className="text-xs font-bold leading-6 text-[#607087] sm:text-sm sm:leading-7">
              
            </p>
          </div>
        </div>
        <div className="relative mt-6 sm:mt-0">
          <div className="absolute -left-3 top-4 z-10 hidden rounded-2xl border border-white bg-white/88 p-3 shadow-[0_16px_40px_rgba(16,40,71,0.12)] backdrop-blur sm:block sm:rounded-3xl sm:p-4 sm:shadow-[0_20px_50px_rgba(16,40,71,0.12)]">
            <p className="text-xs font-black tracking-[0.12em] text-[#135b85]">
              STATUS
            </p>
            <p className="mt-1 text-sm font-black text-[#102847] sm:text-lg">
              募集中・満員・締切を一覧で確認
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white bg-white shadow-[0_20px_50px_rgba(16,40,71,0.12)] sm:rounded-[2rem] sm:shadow-[0_28px_70px_rgba(16,40,71,0.14)]">
            <img
              src={ASSETS.hero}
              alt="学生向けタクシー相乗りアプリの利用イメージ"
              className="h-full min-h-[240px] w-full object-cover sm:min-h-[320px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-6 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeader
          eyebrow="ABOUT"
          title="みんなのタクシーとは"
          description="LINEグループだけでは流れてしまいやすい相乗り情報を、見つけやすく、管理しやすくするためのポータルです。"
        />
        <div className="rounded-2xl border border-[#eadfca] bg-white p-4 shadow-[0_14px_40px_rgba(16,40,71,0.06)] sm:rounded-[2rem] sm:p-6 sm:shadow-[0_18px_50px_rgba(16,40,71,0.08)] lg:p-8">
          <p className="text-sm leading-7 text-[#34465d] sm:text-base sm:leading-8 lg:text-lg lg:leading-9">
            「みんなのタクシー」は、タクシー相乗りの募集・参加・管理を簡単にするためのアプリです。いまはLINEグループなどで募集や締め切りを行うことが多く、情報が流れたり、誰が参加しているのかわかりにくかったりします。
          </p>
          <p className="mt-3 text-sm leading-7 text-[#34465d] sm:mt-5 sm:text-base sm:leading-8 lg:text-lg lg:leading-9">
            このアプリでは、募集を作る、参加申請する、承認する、募集状況を見る、という流れをひとつにまとめます。ひとことで言うと、
            <span className="mx-1 rounded-lg bg-[#fff2bd] px-2 py-0.5 font-black text-[#102847] sm:rounded-xl sm:px-2 sm:py-1">
              タクシー相乗りの募集・参加・管理をわかりやすくするアプリ
            </span>
            です。
          </p>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <img
        src={ASSETS.routePattern}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="FEATURES"
          title="できること"
          description="募集する人も、参加したい人も、いま何が起きているのかを同じ画面で確認しやすくします。"
        />
        <div className="mt-6 grid gap-3 sm:mt-10 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group rounded-xl border border-white/85 bg-white/88 p-4 shadow-[0_12px_32px_rgba(16,40,71,0.06)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(16,40,71,0.10)] sm:rounded-[1.75rem] sm:p-6 sm:shadow-[0_16px_42px_rgba(16,40,71,0.08)] sm:hover:shadow-[0_22px_48px_rgba(16,40,71,0.12)]"
              >
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#e8f6fd] text-[#135b85] transition group-hover:bg-[#fff2bd] group-hover:text-[#102847] sm:mb-5 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-black tracking-[-0.02em] text-[#102847] sm:text-lg sm:tracking-[-0.03em]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#4b5f76] sm:mt-3 sm:text-sm sm:leading-7">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section id="steps" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="HOW TO USE"
          title="使い方"
          description="募集する側、参加する側で分けすぎず、共通の流れとして覚えられるようにしています。"
        />
        <div className="mt-6 grid gap-4 sm:mt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="rounded-xl border border-[#d8edf7] bg-[#eef9fe] p-4 shadow-[0_12px_32px_rgba(19,91,133,0.08)] sm:rounded-[2rem] sm:p-6 sm:shadow-[0_18px_44px_rgba(19,91,133,0.10)] lg:p-8">
            <Route className="h-8 w-8 text-[#135b85] sm:h-10 sm:w-10" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-black tracking-[-0.03em] text-[#102847] sm:mt-5 sm:text-2xl sm:tracking-[-0.04em]">
              迷ったら、この順番で進めれば大丈夫です。
            </h3>
            <p className="mt-2 leading-7 text-[#415167] sm:mt-4 sm:text-base sm:leading-8">
              最初は公式LINEの追加とLINEログインが大切です。その後、募集一覧を見て、作成または参加申請へ進みます。
            </p>
          </div>
          <ol className="relative space-y-2 sm:space-y-4">
            {steps.map(([title, description], index) => (
              <li
                key={title}
                className="grid grid-cols-[2.5rem_1fr] gap-3 rounded-lg border border-[#eadfca] bg-white p-3 shadow-[0_8px_24px_rgba(16,40,71,0.05)] sm:grid-cols-[3rem_1fr] sm:gap-4 sm:rounded-[1.5rem] sm:p-5 sm:shadow-[0_12px_34px_rgba(16,40,71,0.07)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#102847] text-xs font-black text-white sm:h-12 sm:w-12 sm:rounded-2xl sm:text-lg">
                  {index + 1}
                </span>
                <span>
                  <strong className="block text-xs font-black text-[#102847] sm:text-base lg:text-lg">
                    {title}
                  </strong>
                  <span className="mt-0.5 block text-xs leading-6 text-[#4b5f76] sm:mt-1 sm:text-sm sm:leading-7">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Cautions() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="IMPORTANT"
          title="利用時の注意事項"
          description="相乗りは、みんなが安心して使えることが大切です。以下の項目を確認しておきましょう。"
        />
        <div className="mt-6 space-y-4 sm:mt-10 sm:space-y-6">
          {cautions.map((section) => (
            <div
              key={section.title}
              className="rounded-xl border border-[#f1cf65] bg-[#fff8dc] p-4 shadow-[0_12px_40px_rgba(132,98,15,0.08)] sm:rounded-[2rem] sm:p-6 sm:shadow-[0_16px_50px_rgba(132,98,15,0.10)] lg:p-8"
            >
              <h3 className="flex items-center gap-2 text-sm font-black tracking-[-0.02em] text-[#102847] sm:gap-3 sm:text-lg sm:tracking-[-0.03em]">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f4c542] sm:h-8 sm:w-8">
                  <ShieldCheck
                    className="h-4 w-4 text-[#102847] sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                </span>
                {section.title}
              </h3>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-xs leading-6 text-[#34465d] sm:gap-3 sm:text-sm sm:leading-7"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#135b85] sm:mt-1 sm:h-2 sm:w-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="FAQ"
          title="よくある質問"
          description="はじめて使う前に、よくある疑問をまとめました。"
          align="center"
        />
        <div className="mt-6 space-y-2 sm:mt-10 sm:space-y-3">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-lg border border-[#eadfca] bg-white p-3 shadow-[0_8px_24px_rgba(16,40,71,0.05)] open:border-[#93d6f5] sm:rounded-[1.5rem] sm:p-5 sm:shadow-[0_12px_34px_rgba(16,40,71,0.07)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-black text-[#102847] sm:gap-4 sm:text-lg">
                <span>Q. {question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-[#135b85] transition group-open:rotate-180 sm:h-5 sm:w-5"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2 border-t border-[#edf0f3] pt-2 text-xs leading-6 text-[#4b5f76] sm:mt-4 sm:pt-4 sm:text-sm sm:leading-8">
                A. {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl rounded-xl border border-[#d8edf7] bg-[#eef9fe] p-4 shadow-[0_16px_50px_rgba(19,91,133,0.08)] sm:rounded-[2.25rem] sm:p-6 sm:shadow-[0_24px_70px_rgba(19,91,133,0.10)] lg:p-10">
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-black tracking-[0.08em] text-[#135b85] sm:mb-3 sm:px-4 sm:py-1.5 sm:text-sm">
              <HelpCircle className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true" />
              SUPPORT
            </p>
            <h2 className="text-lg font-black leading-tight tracking-[-0.03em] text-[#102847] sm:text-2xl sm:tracking-[-0.04em] lg:text-4xl">
              困ったとき・不具合を見つけたとき
            </h2>
            <p className="mt-2 leading-6 text-[#415167] sm:mt-4 sm:text-sm sm:leading-8 lg:text-base">
              使い方でわからないことや、不具合・改善してほしい点があれば、お問い合わせフォームから送ってください。
            </p>
          </div>
          <a
            href={LINKS.contactForm}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#93d6f5] px-4 py-3 text-xs font-black leading-tight text-[#102847] shadow-[0_10px_24px_rgba(147,214,245,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#b3e5fc] hover:shadow-[0_14px_30px_rgba(147,214,245,0.30)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#f4c542] sm:min-h-14 sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base lg:w-auto"
          >
            <span>お問い合わせフォームを開く</span>
            <Send className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8 lg:pb-28">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-[#102847] p-4 text-white shadow-[0_20px_60px_rgba(16,40,71,0.18)] sm:rounded-[2.25rem] sm:p-6 sm:shadow-[0_28px_80px_rgba(16,40,71,0.22)] lg:p-12">
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-black tracking-[0.08em] text-[#fff2bd] sm:px-4 sm:py-2 sm:text-sm">
              <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true" />
              START
            </p>
            <h2 className="mt-3 text-xl font-black leading-tight tracking-[-0.03em] text-white sm:mt-5 sm:text-3xl sm:tracking-[-0.04em] lg:text-5xl">
              まずは公式LINEからはじめよう
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#d9e5f3] sm:mt-4 sm:text-sm sm:leading-8 lg:text-lg">
              公式LINEを追加して、みんなのタクシーを使い始めましょう。
            </p>
          </div>
          <CtaButton className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fffaf0] text-[#26384f]">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Steps />
        <Cautions />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <footer className="border-t border-[#eadfca] bg-white/70 px-4 py-6 text-center text-xs font-bold text-[#607087] sm:px-6 sm:py-8 sm:text-sm">
        <p>
          © みんなのタクシー ポータルサイト。神山まるごと高専生向けの相乗り案内ページです。
        </p>
      </footer>
    </div>
  );
}
