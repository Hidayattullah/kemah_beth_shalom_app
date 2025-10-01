import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width="1em"
      height="1em"
      {...props}
    >
      <g>
        <path
          d="M25,20 a15,15 0 0,1 30,0 l0,60 a15,15 0 0,1 -30,0 l0,-60"
          fill="hsl(var(--primary))"
        />
        <path
          d="M75,20 a15,15 0 0,1 0,30 l-30,0 a15,15 0 0,1 0,-30 z"
          fill="hsl(var(--accent))"
        />
        <path
          d="M75,80 a15,15 0 0,0 0,-30 l-30,0 a15,15 0 0,0 0,30 z"
          fill="hsl(var(--accent))"
        />
        <circle cx="25" cy="20" r="8" fill="hsl(var(--background))" />
        <circle cx="25" cy="80" r="8" fill="hsl(var(--background))" />
      </g>
    </svg>
  );
}
