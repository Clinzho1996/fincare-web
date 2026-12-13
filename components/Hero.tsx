"use client";

import {
	Apple,
	ArrowDownLeft,
	ArrowUpRight,
	Banknote,
	Bell,
	Home,
	PiggyBank,
	Play,
	Plus,
	ShieldCheck,
	TrendingUp,
	User,
	Wallet,
	Zap,
} from "lucide-react";

// To show a real screenshot instead of the built-in screen, set this to "/app.png".
const APP_SCREENSHOT: string | null = null;

const trust = [
	{
		icon: ShieldCheck,
		title: "Bank-grade security",
		text: "256-bit AES encryption",
	},
	{ icon: Wallet, title: "Zero hidden fees", text: "See costs up front" },
	{
		icon: TrendingUp,
		title: "Real-time tracking",
		text: "Every naira, as it moves",
	},
];

const actions = [
	{ icon: Plus, label: "Add" },
	{ icon: ArrowUpRight, label: "Send" },
	{ icon: PiggyBank, label: "Save" },
	{ icon: Banknote, label: "Borrow" },
];

const transactions = [
	{
		icon: ArrowDownLeft,
		name: "Salary",
		meta: "Today, 09:12",
		amount: "+₦450,000",
		credit: true,
	},
	{
		icon: Zap,
		name: "Electricity",
		meta: "Yesterday",
		amount: "−₦15,000",
		credit: false,
	},
];

function AppScreen() {
	return (
		<div className="flex h-full flex-col bg-slate-50 text-slate-900">
			<div className="bg-[#0A1B2E] px-5 pb-6 pt-12 text-white">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2.5">
						<div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0092DD] text-xs font-semibold">
							AO
						</div>
						<p className="text-xs text-slate-300">Good afternoon, Ada</p>
					</div>
					<Bell size={17} className="text-slate-300" />
				</div>
				<p className="mt-6 text-[11px] text-slate-400">Total balance</p>
				<p className="mt-1 text-[30px] font-semibold tracking-tight tabular-nums">
					₦1,284,500<span className="text-lg text-slate-400">.00</span>
				</p>
				<div className="mt-5 grid grid-cols-4 gap-2">
					{actions.map(({ icon: Icon, label }) => (
						<div key={label} className="flex flex-col items-center gap-1.5">
							<div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
								<Icon size={18} />
							</div>
							<span className="text-[10px] text-slate-300">{label}</span>
						</div>
					))}
				</div>
			</div>

			<div className="min-h-0 flex-1 space-y-3 px-4 pt-4">
				<div className="rounded-2xl border border-slate-200/70 bg-white p-4">
					<div className="flex justify-between text-xs">
						<span className="font-semibold">Rent goal</span>
						<span className="text-slate-500">68%</span>
					</div>
					<div className="mt-2.5 h-1.5 rounded-full bg-slate-100">
						<div className="h-full w-[68%] rounded-full bg-[#0092DD]" />
					</div>
					<p className="mt-2 text-[10px] text-slate-500">
						₦816,000 of ₦1,200,000
					</p>
				</div>

				<div className="rounded-2xl border border-slate-200/70 bg-white px-4 py-1">
					{transactions.map(({ icon: Icon, name, meta, amount, credit }) => (
						<div
							key={name}
							className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0">
							<div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600">
								<Icon size={15} />
							</div>
							<div className="flex-1">
								<p className="text-xs font-medium">{name}</p>
								<p className="text-[10px] text-slate-400">{meta}</p>
							</div>
							<p
								className={`text-xs font-semibold tabular-nums ${credit ? "text-emerald-600" : ""}`}>
								{amount}
							</p>
						</div>
					))}
				</div>
			</div>

			<div className="flex justify-around border-t border-slate-200 bg-white pb-5 pt-3 text-slate-400">
				<Home size={19} className="text-[#0092DD]" />
				<Wallet size={19} />
				<TrendingUp size={19} />
				<User size={19} />
			</div>
		</div>
	);
}

export default function Hero() {
	return (
		<section className="overflow-hidden bg-white pb-16 pt-28 sm:pt-36 lg:pb-24">
			<div className="mx-auto max-w-7xl px-5 sm:px-8">
				<div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
					<div>
						<p className="text-sm font-semibold text-[#0077B6]">
							Now on iOS and Android
						</p>

						<h1 className="mt-4 text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0A1B2E] sm:text-6xl lg:text-[4.25rem]">
							Smart finance.
							<br />
							Real growth.
						</h1>

						<p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
							Budget, save, borrow and turn assets into cash in one app. FinCare
							is your personal finance companion, built for the way you live.
						</p>

						<div className="mt-9 flex flex-col gap-3 sm:flex-row">
							<a
								href="https://apps.apple.com/app/fincare"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0A1B2E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#15304F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0092DD]">
								<Apple size={18} />
								Download on App Store
							</a>
							<a
								href="https://play.google.com/store/apps/details?id=com.fincare"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center justify-center gap-2.5 rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-[#0A1B2E] transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0092DD]">
								<Play size={16} className="fill-current" />
								Get it on Google Play
							</a>
						</div>

						<dl className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">
							{trust.map(({ icon: Icon, title, text }) => (
								<div key={title}>
									<Icon size={20} className="text-[#0092DD]" />
									<dt className="mt-3 text-sm font-semibold text-[#0A1B2E]">
										{title}
									</dt>
									<dd className="mt-1 text-sm text-slate-500">{text}</dd>
								</div>
							))}
						</dl>
					</div>

					<figure className="relative">
						<div className="relative flex justify-center rounded-[2rem] bg-[#EAF5FC] py-10 sm:py-12">
							<div className="relative h-[600px] w-[292px] rounded-[3rem] bg-[#111418] p-[9px] shadow-[0_40px_70px_-30px_rgba(10,27,46,0.5)] ring-1 ring-black/10">
								<div className="absolute left-1/2 top-[18px] z-10 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />
								<div className="h-full w-full overflow-hidden rounded-[2.5rem] bg-white">
									{APP_SCREENSHOT ? (
										<img
											src={APP_SCREENSHOT}
											alt="FinCare mobile app"
											className="h-full w-full object-cover object-top"
										/>
									) : (
										<AppScreen />
									)}
								</div>
							</div>

							<div className="absolute right-1 top-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-[0_16px_40px_-12px_rgba(10,27,46,0.25)] sm:right-6">
								<div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
									<TrendingUp size={18} />
								</div>
								<div>
									<p className="text-xs text-slate-500">Daily return</p>
									<p className="text-sm font-semibold tabular-nums text-[#0A1B2E]">
										+₦3,420.00
									</p>
								</div>
							</div>
						</div>
						<figcaption className="mt-3 text-center text-xs text-slate-400">
							App screen and figures are illustrative.
						</figcaption>
					</figure>
				</div>
			</div>
		</section>
	);
}
