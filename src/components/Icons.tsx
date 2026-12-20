/**
 * Set de íconos de LUMEN.
 *
 * Reglas para que respeten la impronta visual:
 * - Grilla de 20×20, trazo de 1.25px (acompaña las líneas hairline de 1px).
 * - Terminaciones y uniones rectas (square / miter): nada redondeado.
 * - Sin rellenos: solo trazo en currentColor, así heredan el color del texto y del tema.
 */
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function IconBase({ size = 20, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Modo claro: sol con rayos rectos. */
export function SunIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="6.5" y="6.5" width="7" height="7" />
      <path d="M10 1.5v2.5M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.5 1.5M14.5 14.5 16 16M4 16l1.5-1.5M14.5 5.5 16 4" />
    </IconBase>
  );
}

/** Modo oscuro: luna creciente. */
export function MoonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z" />
    </IconBase>
  );
}

/** Carrito: bolsa rectangular con asa recta. */
export function BagIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.5 6.5h13v11h-13z" />
      <path d="M7 6.5V3.5h6v3" />
    </IconBase>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="10" height="10" />
      <path d="m13 13 4 4" />
    </IconBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
    </IconBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 6h14M3 10h14M3 14h14" />
    </IconBase>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 10h13M11.5 5.5 16 10l-4.5 4.5" />
    </IconBase>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 4v12M4 10h12" />
    </IconBase>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 10h12" />
    </IconBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m4 10.5 4 4 8-9" />
    </IconBase>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M17 10H4M8.5 5.5 4 10l4.5 4.5" />
    </IconBase>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m5 7.5 5 5 5-5" />
    </IconBase>
  );
}
