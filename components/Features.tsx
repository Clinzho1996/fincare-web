"use client";

import { Banknote, Check, Gavel, PieChart, PiggyBank } from "lucide-react";
import { useState } from "react";

interface SampleScreen {
	label: string;
	value: string;
	note: string;
	rows: { name: string; meta: string; value: string; progress?: number }[];
	action: string;
}

interface MainFeature {
	id: string;
	eyebrow: string;
	title: string;
	description: string;
	bullets: string[];
	icon: typeof PieChart;
	appScreenshotSrc: string;
	/** Shown only if the screenshot fails to load. Figures are made up. */
	sample: SampleScreen;
}

const mainFeatures: MainFeature[] = [
	{
		id: "budgeting",
		eyebrow: "Budgeting",
		title: "Smart spending, categorized automatically",
		description:
			"Take complete control of your daily outflow with smart budget caps, auto-categorized expenses, and instant notifications.",
		bullets: [
			"Custom categories for personal or business expenses",
			"Real-time alerts when approaching monthly limits",
			"Automated income allocation rules",
		],
		icon: PieChart,
		appScreenshotSrc: "/budg.png",
		sample: {
			label: "Spent in December",
			value: "₦186,400",
			note: "of ₦300,000 budget",
			rows: [
				{
					name: "Food",
					meta: "₦74,000 of ₦100,000",
					value: "74%",
					progress: 74,
				},
				{
					name: "Transport",
					meta: "₦42,400 of ₦80,000",
					value: "53%",
					progress: 53,
				},
				{
					name: "Bills",
					meta: "₦70,000 of ₦120,000",
					value: "58%",
					progress: 58,
				},
			],
			action: "Set a budget",
		},
	},
	{
		id: "savings",
		eyebrow: "Savings",
		title: "Automate goals and compound your wealth",
		description:
			"Set up automatic recurring deposits or round up your spare change. Watch your emergency and ambition funds grow passively.",
		bullets: [
			"Target-based savings vaults with locked terms",
			"Automated daily, weekly, or monthly deposits",
			"Competitive interest rates credited monthly",
		],
		icon: PiggyBank,
		appScreenshotSrc: "/save.png",
		sample: {
			label: "Total saved",
			value: "₦1,066,000",
			note: "across 3 vaults",
			rows: [
				{
					name: "Rent",
					meta: "₦816,000 of ₦1,200,000",
					value: "68%",
					progress: 68,
				},
				{
					name: "Emergency",
					meta: "₦150,000 of ₦500,000",
					value: "30%",
					progress: 30,
				},
				{
					name: "Laptop",
					meta: "₦100,000 of ₦400,000",
					value: "25%",
					progress: 25,
				},
			],
			action: "Create a vault",
		},
	},
	{
		id: "loans",
		eyebrow: "Loans",
		title: "Transparent credit with zero hidden surprises",
		description:
			"Access instant credit based on your financial history. Flexible repayment schedules with clear, upfront terms.",
		bullets: [
			"Instant credit decisioning in under 2 minutes",
			"Flexible repayment terms from 30 to 180 days",
			"Zero early repayment penalties",
		],
		icon: Banknote,
		appScreenshotSrc: "/loan.png",
		sample: {
			label: "Loan balance",
			value: "₦120,000",
			note: "Next payment 28 Dec",
			rows: [
				{
					name: "Repaid",
					meta: "₦80,000 of ₦200,000",
					value: "40%",
					progress: 40,
				},
				{ name: "28 December", meta: "Upcoming", value: "₦40,000" },
				{ name: "28 January", meta: "Scheduled", value: "₦40,000" },
			],
			action: "Make a repayment",
		},
	},
	{
		id: "auctions",
		eyebrow: "Auctions",
		title: "Buy and sell verified financial assets",
		description:
			"Participate in live, transparent asset auctions. Bid on verified items or turn your collateral into immediate liquidity.",
		bullets: [
			"Live competitive bidding with real-time updates",
			"Escrow protection on every completed auction",
			"Verified appraisal for all listed assets",
		],
		icon: Gavel,
		appScreenshotSrc: "/auc.png",
		sample: {
			label: "Current bid",
			value: "₦245,000",
			note: "Laptop, ends in 2h 14m",
			rows: [
				{ name: "Bidder 14", meta: "1 min ago", value: "₦245,000" },
				{ name: "You", meta: "4 min ago", value: "₦240,000" },
				{ name: "Bidder 7", meta: "9 min ago", value: "₦232,000" },
			],
			action: "Place a bid",
		},
	},
];

export default function Features() {
	return (
		<div id="features" className="bg-white">
			<div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28">
				<div className="max-w-2xl">
					<p className="text-sm font-semibold text-[#0077B6]">
						Everything you need
					</p>
					<h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A1B2E] sm:text-5xl">
						One app. Four pillars of your financial life.
					</h2>
					<p className="mt-5 text-lg leading-relaxed text-slate-600">
						From planning to earning, FinCare covers the full journey, so you
						can spend with confidence and grow with intention.
					</p>
				</div>
			</div>

			<div className="mt-6">
				{mainFeatures.map((feature, index) => (
					<FeatureSection
						key={feature.id}
						{...feature}
						reverse={index % 2 === 1}
					/>
				))}
			</div>
		</div>
	);
}

function FeatureSection({
	id,
	eyebrow,
	title,
	description,
	bullets,
	icon: Icon,
	appScreenshotSrc,
	sample,
	reverse,
}: MainFeature & { reverse: boolean }) {
	const [missing, setMissing] = useState(false);

	return (
		<section id={id} className="scroll-mt-24 py-10 sm:py-16">
			<div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
				<div className={reverse ? "lg:order-2" : undefined}>
					<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5FC] text-[#0077B6]">
						<Icon size={22} />
					</div>
					<p className="mt-6 text-sm font-semibold text-[#0077B6]">{eyebrow}</p>
					<h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#0A1B2E] sm:text-4xl">
						{title}
					</h3>
					<p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
						{description}
					</p>
					<ul className="mt-8 max-w-lg divide-y divide-slate-200 border-y border-slate-200">
						{bullets.map((bullet) => (
							<li
								key={bullet}
								className="flex items-start gap-3 py-4 text-sm font-medium text-slate-700">
								<Check size={18} className="shrink-0 text-[#0092DD]" />
								{bullet}
							</li>
						))}
					</ul>
				</div>

				<figure className={reverse ? "lg:order-1" : undefined}>
					<div className="flex justify-center rounded-[2rem] bg-[#EAF5FC] py-10 sm:py-12">
						<div className="relative h-[600px] w-[292px] rounded-[3rem] bg-[#111418] p-[9px] shadow-[0_40px_70px_-30px_rgba(10,27,46,0.5)]">
							<div className="absolute left-1/2 top-[18px] z-10 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />
							<div className="h-full w-full overflow-hidden rounded-[2.5rem] bg-white">
								{missing ? (
									<Screen title={eyebrow} {...sample} />
								) : (
									<img
										// Also catches images that failed before React hydrated.
										ref={(img) => {
											if (img?.complete && img.naturalWidth === 0)
												setMissing(true);
										}}
										onError={() => setMissing(true)}
										src={appScreenshotSrc}
										alt={`FinCare ${eyebrow.toLowerCase()} screen`}
										className="h-full w-full object-cover object-top"
									/>
								)}
							</div>
						</div>
					</div>
					{missing && (
						<figcaption className="mt-3 text-center text-xs text-slate-500">
							App screen and figures are illustrative.
						</figcaption>
					)}
				</figure>
			</div>
		</section>
	);
}

function Screen({
	title,
	label,
	value,
	note,
	rows,
	action,
}: SampleScreen & { title: string }) {
	return (
		<div className="flex h-full flex-col bg-slate-50 text-[#0A1B2E]">
			<div className="bg-[#0A1B2E] px-5 pb-7 pt-14 text-white">
				<p className="text-sm font-semibold">{title}</p>
				<p className="mt-6 text-[11px] text-slate-400">{label}</p>
				<p className="mt-1 text-[30px] font-semibold tracking-tight tabular-nums">
					{value}
				</p>
				<p className="mt-1 text-[11px] text-slate-300">{note}</p>
			</div>

			<div className="flex-1 space-y-2.5 p-4">
				{rows.map((row) => (
					<div
						key={row.name}
						className="rounded-2xl border border-slate-200/70 bg-white p-4">
						<div className="flex justify-between gap-3 text-xs font-semibold">
							<span>{row.name}</span>
							<span className="tabular-nums">{row.value}</span>
						</div>
						<p className="mt-1 text-[10px] text-slate-500">{row.meta}</p>
						{row.progress !== undefined && (
							<div className="mt-2.5 h-1.5 rounded-full bg-slate-100">
								<div
									className="h-full rounded-full bg-[#0092DD]"
									style={{ width: `${row.progress}%` }}
								/>
							</div>
						)}
					</div>
				))}
			</div>

			<div className="px-4 pb-6">
				<div className="rounded-full bg-[#0077B6] py-3 text-center text-xs font-semibold text-white">
					{action}
				</div>
			</div>
		</div>
	);
}
