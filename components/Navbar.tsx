"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
	{ label: "Features", href: "#features" },
	{ label: "Budgeting", href: "#budgeting" },
	{ label: "Savings", href: "#savings" },
	{ label: "Loans", href: "#loans" },
	{ label: "Auctions", href: "#auctions" },
];

const focusRing =
	"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0092DD]";

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const [logoMissing, setLogoMissing] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// While the mobile menu is open: lock scrolling, and close on Escape or a wider screen.
	useEffect(() => {
		if (!open) return;
		const desktop = window.matchMedia("(min-width: 768px)");
		const close = () => setOpen(false);
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		desktop.addEventListener("change", close);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
			desktop.removeEventListener("change", close);
		};
	}, [open]);

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow ${
				scrolled || open
					? "border-slate-200 shadow-[0_8px_24px_-18px_rgba(10,27,46,0.35)]"
					: "border-transparent"
			}`}>
			<nav
				aria-label="Main"
				className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
				<a href="/" className={`flex items-center rounded ${focusRing}`}>
					{logoMissing ? (
						<span className="text-xl font-semibold tracking-tight text-[#0A1B2E]">
							FinCare
						</span>
					) : (
						<img
							ref={(img) => {
								if (img?.complete && img.naturalWidth === 0)
									setLogoMissing(true);
							}}
							onError={() => setLogoMissing(true)}
							src="/logo.png"
							alt="FinCare"
							className="h-9 w-auto object-contain"
						/>
					)}
				</a>

				<ul className="hidden items-center gap-1 md:flex">
					{links.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className={`rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#0A1B2E] lg:px-4 ${focusRing}`}>
								{link.label}
							</a>
						</li>
					))}
				</ul>

				<a
					href="#download"
					className={`hidden rounded-full bg-[#0A1B2E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15304F] md:block ${focusRing}`}>
					Get the app
				</a>

				<button
					type="button"
					className={`-mr-2 rounded-full p-2 text-[#0A1B2E] md:hidden ${focusRing}`}
					onClick={() => setOpen(!open)}
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					aria-controls="mobile-menu">
					{open ? <X size={24} /> : <Menu size={24} />}
				</button>
			</nav>

			{open && (
				<div
					id="mobile-menu"
					className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-8 md:hidden">
					<ul className="divide-y divide-slate-100">
						{links.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									onClick={() => setOpen(false)}
									className="block py-4 text-lg font-medium text-[#0A1B2E]">
									{link.label}
								</a>
							</li>
						))}
					</ul>
					<a
						href="#download"
						onClick={() => setOpen(false)}
						className="mt-6 block rounded-full bg-[#0A1B2E] py-3.5 text-center text-sm font-semibold text-white">
						Get the app
					</a>
				</div>
			)}
		</header>
	);
}
