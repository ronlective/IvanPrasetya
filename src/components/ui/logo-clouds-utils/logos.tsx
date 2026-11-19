import * as React from "react";

export interface SkillLogoDef {
  name: string;
  color: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const FigmaLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="6.5" y="2" width="5.5" height="6.5" rx="2.75" fill="#F24E1E" />
    <rect x="12" y="2" width="5.5" height="6.5" rx="2.75" fill="#FF7262" />
    <rect x="6.5" y="8.5" width="5.5" height="6.5" rx="2.75" fill="#A259FF" />
    <circle cx="14.75" cy="11.75" r="2.75" fill="#1ABCFE" />
    <path d="M6.5 17.75A2.75 2.75 0 0 1 9.25 15H12v2.75a2.75 2.75 0 0 1-5.5 0Z" fill="#0ACF83" />
  </svg>
);

const NextJsLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a10 10 0 1 0 6.53 17.58L9.62 8.1v7.4H8V6.5h1.68l9.88 12.66A10 10 0 0 0 12 2Zm3.6 4.5h1.6v6.2l-1.6-2.06V6.5Z" />
  </svg>
);

const ReactLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
  </svg>
);

const TypeScriptLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="3.5" fill="currentColor" />
    <path d="M7 11.2h5v1.6h-1.6V19H8.6v-6.2H7v-1.6Zm6.6 5.6c.6.4 1.3.7 2.1.7.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1.1-1.4-.5-2.2-1.2-2.2-2.4 0-1.4 1.1-2.3 2.8-2.3.9 0 1.7.2 2.2.6l-.6 1.4c-.5-.3-1-.5-1.6-.5-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1.1 1.5.5 2.2 1.2 2.2 2.4 0 1.5-1.1 2.4-3 2.4-1 0-1.9-.3-2.5-.8l.5-1.4Z" fill="#FFFFFF" />
  </svg>
);

const TailwindLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
  </svg>
);

const FramerLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M5 3h14v6h-7L5 3Zm0 6h7l7 6H5V9Zm0 6h7v6l-7-6Z" />
  </svg>
);

const SupabaseLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.5 21.2c-.5.6-1.5.2-1.5-.6V13h7.4c1 0 1.6 1.2 1 2l-6.9 6.2ZM10.5 2.8c.5-.6 1.5-.2 1.5.6V11H4.6c-1 0-1.6-1.2-1-2l6.9-6.2Z" />
  </svg>
);

const PromptAiLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" {...props}>
    <rect x="3" y="4" width="18" height="14" rx="3" />
    <path d="M8 10l2.5 2L8 14M13 14h3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 20h6" strokeLinecap="round" />
  </svg>
);

const GitHubLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z" />
  </svg>
);

export const LOGOS: SkillLogoDef[] = [
  { name: "Figma", color: "#F24E1E", Icon: FigmaLogo },
  { name: "Next.js", color: "#111827", Icon: NextJsLogo },
  { name: "React", color: "#087EA4", Icon: ReactLogo },
  { name: "TypeScript", color: "#0041E8", Icon: TypeScriptLogo },
  { name: "Tailwind CSS", color: "#0EA5E9", Icon: TailwindLogo },
  { name: "Framer Motion", color: "#0055FF", Icon: FramerLogo },
  { name: "Supabase", color: "#16A34A", Icon: SupabaseLogo },
  { name: "Prompt AI", color: "#0041E8", Icon: PromptAiLogo },
  { name: "GitHub", color: "#202020", Icon: GitHubLogo },
];
