import type { ReactElement, ReactNode } from "react";

type IconProps = { className?: string };

export function WizardIcon({ name, className }: { name: string; className?: string }) {
  const map: Record<string, (props: IconProps) => ReactElement> = {
    battery: BatteryIcon,
    phone: PhoneIcon,
    car: CarIcon,
    sun: SunIcon,
    cpu: CpuIcon,
    flask: FlaskIcon,
    home: HomeIcon,
    dots: DotsIcon,
    inbox: InboxIcon,
    shuffle: ShuffleIcon,
    layers: LayersIcon,
    wrench: WrenchIcon,
    package: PackageIcon,
    warehouse: WarehouseIcon,
  };
  const Cmp = map[name] ?? DotsIcon;
  return <Cmp className={className} />;
}

function wrap(children: ReactNode) {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" fill="none" className="wizard-ico" aria-hidden>
      {children}
    </svg>
  );
}

function BatteryIcon() {
  return wrap(
    <>
      <rect x="5" y="10" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M25 14h2v6h-2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10 17h4M16 17h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>,
  );
}

function PhoneIcon() {
  return wrap(
    <>
      <rect x="10" y="5" width="12" height="22" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16" cy="23.5" r="1.1" fill="currentColor" />
    </>,
  );
}

function CarIcon() {
  return wrap(
    <>
      <path d="M7 19h18l-2-6H9L7 19Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 13 11 8h10l2 5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="11" cy="20.5" r="1.6" fill="currentColor" />
      <circle cx="21" cy="20.5" r="1.6" fill="currentColor" />
    </>,
  );
}

function SunIcon() {
  return wrap(
    <>
      <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M16 6v2.2M16 23.8V26M6 16h2.2M23.8 16H26M8.9 8.9l1.6 1.6M21.5 21.5l1.6 1.6M23.1 8.9l-1.6 1.6M10.5 21.5 8.9 23.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>,
  );
}

function CpuIcon() {
  return wrap(
    <>
      <rect x="9" y="9" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13" y="13" width="6" height="6" fill="currentColor" opacity="0.25" />
      <path
        d="M12 9V6M16 9V6M20 9V6M12 26v-3M16 26v-3M20 26v-3M9 12H6M9 16H6M9 20H6M26 12h-3M26 16h-3M26 20h-3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>,
  );
}

function FlaskIcon() {
  return wrap(
    <>
      <path d="M13 6h6M14 6v5l-5 11h14l-5-11V6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M11 18h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>,
  );
}

function HomeIcon() {
  return wrap(
    <>
      <path d="M7 15 16 7l9 8" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 14v10h14V14" stroke="currentColor" strokeWidth="1.7" />
      <rect x="14" y="18" width="4" height="6" fill="currentColor" opacity="0.25" />
    </>,
  );
}

function DotsIcon() {
  return wrap(
    <>
      <circle cx="10" cy="16" r="1.8" fill="currentColor" />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
      <circle cx="22" cy="16" r="1.8" fill="currentColor" />
    </>,
  );
}

function InboxIcon() {
  return wrap(
    <>
      <path d="M7 14 16 7l9 7v9H7v-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M7 18h5l1.5 3h5L20 18h5" stroke="currentColor" strokeWidth="1.6" />
    </>,
  );
}

function ShuffleIcon() {
  return wrap(
    <>
      <path d="M7 11h6l10 10h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7 21h4l3-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m23 9 3 2-3 2M23 19l3 2-3 2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </>,
  );
}

function LayersIcon() {
  return wrap(
    <>
      <path d="M16 7 7 12l9 5 9-5-9-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m7 16 9 5 9-5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </>,
  );
}

function WrenchIcon() {
  return wrap(
    <>
      <path
        d="M20 8a4 4 0 0 1-5.6 3.6L8 18l2.5 2.5 6.4-6.4A4 4 0 1 1 20 8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </>,
  );
}

function PackageIcon() {
  return wrap(
    <>
      <path d="M7 11 16 7l9 4v11l-9 4-9-4V11Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M16 7v15M7 11l9 4 9-4" stroke="currentColor" strokeWidth="1.6" />
    </>,
  );
}

function WarehouseIcon() {
  return wrap(
    <>
      <path d="M5 14 16 6l11 8v11H5V14Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 25v-7h8v7" stroke="currentColor" strokeWidth="1.6" />
    </>,
  );
}

export function WizardFactoryArt() {
  return (
    <svg viewBox="0 0 280 188" className="wizard-art" aria-hidden>
      <defs>
        <linearGradient id="wiz-ai" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9ad8ff" />
          <stop offset="1" stopColor="#1d56ff" />
        </linearGradient>
        <linearGradient id="wiz-belt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8fb8ea" />
          <stop offset="1" stopColor="#d4e8ff" />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="172" rx="112" ry="11" fill="#0b3aa0" opacity="0.2" />
      <path d="M22 122h178l20 30H42Z" fill="url(#wiz-belt)" />
      <path d="M22 122h178v9H22Z" fill="#6ea4e4" />
      <g fill="#fff">
        <path d="M42 98h26l8 24H50Z" />
        <path d="M78 90h24l8 32H86Z" />
        <path d="M112 94h22l8 28H120Z" />
        <path d="M144 100h18l6 22H150Z" />
      </g>
      <g fill="#cfe4ff">
        <path d="M50 98h11v9H50Z" />
        <path d="M86 90h9v11H86Z" />
      </g>
      <circle cx="48" cy="152" r="8" fill="#5f94d4" />
      <circle cx="48" cy="152" r="3" fill="#eaf4ff" />
      <circle cx="168" cy="152" r="8" fill="#5f94d4" />
      <circle cx="168" cy="152" r="3" fill="#eaf4ff" />
      <g transform="translate(148 10)">
        <path d="M18 92 58 70l40 22v10L58 124 18 102Z" fill="#123aab" opacity="0.28" />
        <path d="M26 40 66 14l40 26v56L66 122 26 96Z" fill="url(#wiz-ai)" />
        <path d="M66 14v108M26 40l40 26 40-26" stroke="#e8f4ff" strokeWidth="1.4" opacity="0.55" />
        <text x="66" y="80" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="system-ui,sans-serif">
          AI
        </text>
        <path d="M66 2v10M52 8h8M72 8h8" stroke="#dbebff" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function WizardChatScene() {
  return (
    <svg viewBox="0 0 220 90" className="wizard-chat-art" aria-hidden>
      <path d="M10 70h200" stroke="#c5d8f4" strokeWidth="6" strokeLinecap="round" />
      <rect x="28" y="42" width="36" height="22" rx="3" fill="#e7f1ff" />
      <rect x="72" y="36" width="40" height="28" rx="3" fill="#fff" />
      <rect x="120" y="40" width="34" height="24" rx="3" fill="#e7f1ff" />
      <circle cx="40" cy="72" r="6" fill="#9bbbe8" />
      <circle cx="148" cy="72" r="6" fill="#9bbbe8" />
      <path d="M168 58 196 42l8 16-28 10Z" fill="#3b74ff" opacity="0.85" />
    </svg>
  );
}

export function WizardBotMark() {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden>
      <rect width="36" height="36" rx="18" fill="#2f6bff" />
      <rect x="9" y="12" width="18" height="14" rx="6" fill="#fff" />
      <circle cx="15" cy="19" r="1.6" fill="#2f6bff" />
      <circle cx="21" cy="19" r="1.6" fill="#2f6bff" />
      <path d="M18 8v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="7" r="1.5" fill="#fff" />
    </svg>
  );
}

export function WizardSendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden>
      <path d="M4 12 20 4l-6 16-2.4-6.6L4 12Z" fill="currentColor" />
    </svg>
  );
}

export function WizardCheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
      <path d="M3.2 8.2 6.4 11.4 12.8 4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
