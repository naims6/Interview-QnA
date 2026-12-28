import type { SVGProps } from "react";

export type TechIconProps = SVGProps<SVGSVGElement>;

export function TypeScriptIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10h4.5M10.25 10v6.5" />
      <path d="M17 11.2c-.4-.6-1-.9-1.7-.9-1 0-1.6.5-1.6 1.3 0 .8.6 1.1 1.6 1.4l.6.2c.9.3 1.4.7 1.4 1.5 0 .9-.8 1.6-2 1.6-.9 0-1.7-.4-2.1-1" />
    </svg>
  );
}

export function JavaScriptIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M11 10v4.8c0 1.1-.6 1.7-1.6 1.7-.6 0-1.1-.2-1.4-.6" />
      <path d="M17 11.2c-.4-.6-1-.9-1.7-.9-1 0-1.6.5-1.6 1.3 0 .8.6 1.1 1.6 1.4l.6.2c.9.3 1.4.7 1.4 1.5 0 .9-.8 1.6-2 1.6-.9 0-1.7-.4-2.1-1" />
    </svg>
  );
}

export function PythonIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 3c-3 0-4 1.2-4 3v2h4.5v1H7c-2 0-3.5 1.3-3.5 3.5S5 16 7 16h1v-2c0-1.8 1.2-3 3-3h4c1.5 0 2.5-1 2.5-2.5V6c0-1.8-1.2-3-5.5-3Z" />
      <path d="M12 21c3 0 4-1.2 4-3v-2h-4.5v-1H17c2 0 3.5-1.3 3.5-3.5S19 8 17 8h-1v2c0 1.8-1.2 3-3 3H9c-1.5 0-2.5 1-2.5 2.5V18c0 1.8 1.2 3 5.5 3Z" />
      <circle cx="10" cy="5.75" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14" cy="18.25" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ReactIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

export function NextJsIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15.5V8.5l7.2 9.5" />
      <path d="M15 8.5v4.5" />
    </svg>
  );
}

export function NodeJsIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
      <path d="M9.5 14.5v-5l5 5v-5" />
    </svg>
  );
}

export function FastApiIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M13 6.5 8.5 13h3.5l-1 4.5L15.5 11H12l1-4.5Z" />
    </svg>
  );
}

export function LangChainIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M10 13a4 4 0 0 0 5.66 0l2.83-2.83a4 4 0 0 0-5.66-5.66L11.2 6.1" />
      <path d="M14 11a4 4 0 0 0-5.66 0L5.5 13.83a4 4 0 0 0 5.66 5.66L12.8 17.9" />
      <circle cx="18.5" cy="18.5" r="1.5" />
    </svg>
  );
}

export function DockerIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M3 13.5h15.5c1.5 0 2.5-.8 3-2-.7-.3-1.6-.3-2.3 0 .2-1-.2-2-1-2.5-.6.7-.9 1.6-.8 2.5H3Z" />
      <path d="M4 13.5c0 4 3 6.5 7.5 6.5 4.2 0 7.2-2.2 8.2-6.5" />
      <path d="M6 10.5v-2.5h3v2.5M9 10.5v-2.5h3v2.5M12 10.5v-2.5h3v2.5M9 8V5.5h3V8" />
    </svg>
  );
}

export function KubernetesIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polygon points="12 2.5 19.8 7 21 15.8 12 21.5 3 15.8 4.2 7 12 2.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5V9M19.8 7l-5.2 3.5M19 16.5l-4.4-3M5 16.5l4.4-3M4.2 7l5.2 3.5M12 21.5V15" />
    </svg>
  );
}

export function TailwindIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M7.5 10.5c1-2.5 2.6-3.5 4.8-3 1.4.3 2.1 1.3 2.9 2.2 1.2 1.3 2.3 2 4.3 1.3-1 2.5-2.6 3.5-4.8 3-1.4-.3-2.1-1.3-2.9-2.2-1.2-1.3-2.3-2-4.3-1.3Z" />
      <path d="M4.5 16c1-2.5 2.6-3.5 4.8-3 1.4.3 2.1 1.3 2.9 2.2 1.2 1.3 2.3 2 4.3 1.3-1 2.5-2.6 3.5-4.8 3-1.4-.3-2.1-1.3-2.9-2.2-1.2-1.3-2.3-2-4.3-1.3Z" />
    </svg>
  );
}

export function GraphQlIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <polygon points="12 3 19.8 7.5 19.8 16.5 12 21 4.2 16.5 4.2 7.5 12 3" />
      <polygon points="12 3 19.8 16.5 4.2 16.5 12 3" />
      <circle cx="12" cy="3" r="1.2" fill="currentColor" />
      <circle cx="19.8" cy="7.5" r="1.2" fill="currentColor" />
      <circle cx="19.8" cy="16.5" r="1.2" fill="currentColor" />
      <circle cx="12" cy="21" r="1.2" fill="currentColor" />
      <circle cx="4.2" cy="16.5" r="1.2" fill="currentColor" />
      <circle cx="4.2" cy="7.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function PostgresIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
      <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
    </svg>
  );
}

export function GoIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M10.5 9.5a3.5 3.5 0 1 0 0 5h1.5v-2.2h-2" />
      <ellipse cx="17" cy="12" rx="3.2" ry="2.8" />
      <path d="M3 10h2.5M2.5 12.5h2M3.5 15h2" />
    </svg>
  );
}

export function RustIcon({ className, ...props }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="7.5" />
      <path d="M9.5 15.5v-7h3.2a2 2 0 0 1 0 4H9.5M12.5 12.5l2.5 3" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  );
}
