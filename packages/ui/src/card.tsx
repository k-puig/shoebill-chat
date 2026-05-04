import type { HTMLAttributes } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className = "", ...rest }: CardProps) {
	const base =
		"rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-xl shadow-black/40";
	return <div className={`${base} ${className}`} {...rest} />;
}
