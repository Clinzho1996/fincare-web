"use client";

import { Eye, Headphones, Lock, ShieldCheck } from "lucide-react";

const items = [
	{
		icon: ShieldCheck,
		title: "Bank-grade encryption",
		text: "Your data and transactions are protected end-to-end with AES-256 bit encryption.",
	},
	{
		icon: Lock,
		title: "Biometric login",
		text: "Fingerprint and Face ID authentication enabled across every supported device.",
	},
	{
		icon: Eye,
		title: "Full transparency",
		text: "Zero hidden charges or surprise deductions. Every naira accounted for, always.",
	},
	{
		icon: Headphones,
		title: "Real human support",
		text: "A dedicated support team you can reach in-app, 24/7, whenever you need help.",
	},
];

export default function Trust() {
	return (
		<section id="trust" className="scroll-mt-24 bg-[#F4F7FA] py-20 sm:py-28">
			<div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
				<div>
					<p className="text-sm font-semibold text-[#0077B6]">Built on trust</p>
					<h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A1B2E] sm:text-5xl">
						Your money. Your rules. Our promise.
					</h2>
					<p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
						Security isn&apos;t a feature. It&apos;s the foundation of
						everything we build at FinCare.
					</p>
				</div>

				<ul className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
					{items.map(({ icon: Icon, title, text }) => (
						<li key={title} className="bg-white p-7 sm:p-9">
							<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5FC] text-[#0077B6]">
								<Icon size={22} />
							</div>
							<h3 className="mt-6 text-lg font-semibold text-[#0A1B2E]">
								{title}
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-slate-600">
								{text}
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
