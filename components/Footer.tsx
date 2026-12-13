"use client";

import { Lock, Mail, ShieldCheck } from "lucide-react";
import Image from "next/image";
import DownloadButtons from "./DownloadButtons";

const columns = [
	{
		title: "Product",
		links: [
			{ label: "Smart budgeting", href: "#budgeting" },
			{ label: "Automated savings", href: "#savings" },
			{ label: "Transparent loans", href: "#loans" },
			{ label: "Live auctions", href: "#auctions" },
		],
	},
	{
		title: "Company",
		links: [
			{ label: "About us", href: "#" },
			{ label: "Careers", href: "#" },
			{ label: "Press and media", href: "#" },
			{ label: "Contact", href: "#" },
		],
	},
	{
		title: "Legal and security",
		links: [
			{ label: "Terms of service", href: "#" },
			{ label: "Privacy policy", href: "/privacy" },
			{ label: "Security", href: "#" },
		],
	},
];

// Add your licence and regulator wording here, exactly as approved. Hidden while empty.
const REGULATORY_DISCLOSURE = "";

const focusRing =
	"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0092DD]";

export default function Footer() {
	return (
		<footer className="bg-[#0A1B2E] text-white">
			<div className="mx-auto max-w-7xl px-5 sm:px-8">
				{/* Download band */}
				<div className="flex flex-col gap-6 border-b border-white/10 py-12 lg:flex-row lg:items-center lg:justify-between">
					<div>
						<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
							Get the FinCare app
						</h2>
						<p className="mt-2 text-slate-300">
							Budget, save, borrow and bid from your phone.
						</p>
					</div>
					<DownloadButtons size="sm" />
				</div>

				<div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
					{/* Brand */}
					<div className="col-span-2 md:col-span-3 lg:col-span-1">
						<div className="flex items-center gap-2.5">
							<Image
								src="/favicon.png"
								alt=""
								width={36}
								height={36}
								className="h-9 w-9"
							/>
							<span className="text-xl font-semibold tracking-tight">
								FinCare
							</span>
						</div>
						<p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
							Your all-in-one finance companion, in a single secure app.
						</p>
						<a
							href="mailto:hello@fincare.app"
							className={`mt-6 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#4CC0F5] ${focusRing}`}>
							<Mail size={16} />
							hello@fincare.app
						</a>
					</div>

					{columns.map((column) => (
						<nav key={column.title} aria-label={column.title}>
							<h3 className="text-sm font-semibold text-white">
								{column.title}
							</h3>
							<ul className="mt-4 space-y-3 text-sm">
								{column.links.map((link) => (
									<li key={link.label}>
										<a
											href={link.href}
											className={`text-slate-400 transition-colors hover:text-white ${focusRing}`}>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</nav>
					))}
				</div>

				{REGULATORY_DISCLOSURE && (
					<p className="border-t border-white/10 py-6 text-xs leading-relaxed text-slate-400">
						{REGULATORY_DISCLOSURE}
					</p>
				)}

				<div className="flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
					<p>
						© {new Date().getFullYear()} FinCare Technologies Ltd. All rights
						reserved.
					</p>
					<ul className="flex flex-wrap gap-x-6 gap-y-2">
						<li className="flex items-center gap-1.5">
							<ShieldCheck size={14} />
							NDPA compliant
						</li>
						<li className="flex items-center gap-1.5">
							<Lock size={14} />
							AES-256 encrypted
						</li>
					</ul>
				</div>
			</div>
		</footer>
	);
}
