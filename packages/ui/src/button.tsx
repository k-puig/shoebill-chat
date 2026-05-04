import type { ButtonHTMLAttributes } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: "primary" | "secondary" | "ghost";
};

export function Button({
	variant = "primary",
	className = "",
	...rest
}: ButtonProps) {
	const base =
		"inline-flex items-center justify-center rounded-md border border-transparent px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 cursor-pointer";
	const variants = {
		primary: "bg-white text-neutral-950 hover:bg-neutral-200",
		secondary:
			"border-neutral-800 bg-neutral-900 text-neutral-100 hover:bg-neutral-800",
		ghost: "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-900",
	};
	return (
		<button className={`${base} ${variants[variant]} ${className}`} {...rest} />
	);
}
