import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Clapperboard,
  FileSearch,
  Fingerprint,
  HardDrive,
  LayoutTemplate,
  Mail,
  MessageSquareText,
  Monitor,
  MousePointerClick,
  Network,
  ServerCog,
  ShoppingCart,
  Sheet,
  Sparkles,
  Usb,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  siApple,
  siClaude,
  siGoogle,
  siGoogleappsscript,
  siGooglechrome,
  siGooglegemini,
  siJavascript,
  siLinux,
  siMagento,
  siNextdotjs,
  siOdoo,
  siOpenai,
  siReact,
  siSupabase,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

/**
 * TOOLKIT: one card per area, each tool with its logo.
 * Brand logos come from Simple Icons. Microsoft logos aren't available there,
 * so Windows, Excel and Outlook use simple line icons instead. WooCommerce uses a cart
 * because its logo is a wordmark that is unreadable at this size.
 */
type Logo = SimpleIcon | LucideIcon;
interface Tool {
  name: string;
  logo: Logo;
}
interface Area {
  title: string;
  blurb: string;
  tint: string;
  tools: Tool[];
}

const AREAS: Area[] = [
  {
    title: "E-commerce & websites",
    blurb: "Running the online side of the business.",
    tint: "255, 181, 71",
    tools: [
      { name: "WordPress", logo: siWordpress },
      { name: "WooCommerce", logo: ShoppingCart },
      { name: "Magento", logo: siMagento },
      { name: "Microsoft Excel", logo: Sheet },
      { name: "SEO & product content", logo: FileSearch },
    ],
  },
  {
    title: "IT support",
    blurb: "Keeping workplace technology running.",
    tint: "93, 224, 230",
    tools: [
      { name: "Windows", logo: Monitor },
      { name: "macOS", logo: siApple },
      { name: "Linux", logo: siLinux },
      { name: "Hardware & software troubleshooting", logo: Wrench },
      { name: "Basic networking", logo: Network },
      { name: "CCTV systems", logo: Camera },
      { name: "Microsoft Outlook", logo: Mail },
      { name: "Google Workspace", logo: siGoogle },
      { name: "Chrome Remote Desktop", logo: siGooglechrome },
      { name: "Windows Disk Management", logo: HardDrive },
      { name: "Rufus", logo: Usb },
    ],
  },
  {
    title: "Business systems",
    blurb: "Systems behind attendance, assets and operations.",
    tint: "125, 255, 114",
    tools: [
      { name: "Spiceworks", logo: ServerCog },
      { name: "Biometric attendance systems", logo: Fingerprint },
      { name: "Odoo", logo: siOdoo },
    ],
  },
  {
    title: "AI & automation",
    blurb: "My developing specialisation.",
    tint: "224, 54, 90",
    tools: [
      { name: "AI-assisted workflows", logo: Sparkles },
      { name: "ChatGPT", logo: siOpenai },
      { name: "Claude", logo: siClaude },
      { name: "Gemini", logo: siGooglegemini },
      { name: "Prompt design", logo: MessageSquareText },
      { name: "Workflow automation", logo: Workflow },
    ],
  },
  {
    title: "Web & design",
    blurb: "What I build websites, apps and visuals with.",
    tint: "160, 140, 255",
    tools: [
      { name: "UI design", logo: LayoutTemplate },
      { name: "UX design", logo: MousePointerClick },
      { name: "Google Apps Script", logo: siGoogleappsscript },
      { name: "JavaScript", logo: siJavascript },
      { name: "React", logo: siReact },
      { name: "Next.js", logo: siNextdotjs },
      { name: "Supabase", logo: siSupabase },
      { name: "Motion graphics", logo: Clapperboard },
    ],
  },
];

function LogoMark({ logo }: { logo: Logo }) {
  if ("path" in logo) {
    return (
      <svg viewBox="0 0 24 24" className="tk-logo" aria-hidden="true">
        <path d={logo.path} fill="currentColor" />
      </svg>
    );
  }
  const Icon = logo;
  return <Icon className="tk-logo" strokeWidth={1.75} aria-hidden="true" />;
}

/** One card. Its tiles fade in the first time the card comes into view. */
function Card({ area, index, total }: { area: Area; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li className="tk-item" style={{ ["--i" as string]: index }}>
      <article
        ref={ref}
        className={`tk-card ${shown ? "is-shown" : ""}`}
        style={{ ["--tint" as string]: area.tint }}
        aria-labelledby={`tk-${index}`}
      >
        <header className="tk-head">
          <div>
            <h4 id={`tk-${index}`}>{area.title}</h4>
            <p className="muted">{area.blurb}</p>
          </div>
          <p className="tk-count" aria-label={`Card ${index + 1} of ${total}`}>
            {index + 1}/{total}
          </p>
        </header>
        <ul className="tk-tiles">
          {area.tools.map((t, n) => (
            <li key={t.name} style={{ ["--n" as string]: n }}>
              <LogoMark logo={t.logo} />
              <span>{t.name}</span>
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export default function Toolkit() {
  return (
    <>
      <h3 className="sub-head" id="tools">
        Toolkit
      </h3>
      <ol className="tk-stack">
        {AREAS.map((a, i) => (
          <Card key={a.title} area={a} index={i} total={AREAS.length} />
        ))}
      </ol>
    </>
  );
}
