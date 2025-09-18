import { type SVGProps } from "react";

export function WasteWiseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
        <path d="M11.133 16.533C10.133 17.533 8.8 18.2 7.2 18.2c-3.133 0-5.666-2.534-5.666-5.667s2.533-5.666 5.666-5.666c1.267 0 2.434.433 3.367 1.167" />
        <path d="M10.066 12.533l-2 .8-1.467-3.133 3.467-1.467 1.467 4.267-1.467-.467zm8.4-1.866c.267.534.4 1.1.4 1.733 0 2.4-1.933 4.333-4.333 4.333-1.033 0-2-.367-2.734-.967" />
        <path d="M14.2 16.867l-2.467-2.2 3.867-2.6.867 4.267-2.267.533zm3.134-8.734c-.8-.7-1.8-1.133-2.934-1.133-2.733 0-4.933 2.2-4.933 4.933 0 .6.1 1.2.333 1.734" />
        <path d="M12.467 7.267l.933 2.4-4.267 1.867-1.067-4.067 4.4-.2z" />
    </svg>
  );
}
