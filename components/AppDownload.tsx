import { Gift, Smartphone } from "lucide-react";
import DownloadButtons from "./DownloadButtons";

// Set to true only once every figure below matches your store listings and records.
const SHOW_STATS = false;

const stats = [
	{ value: "4.9 ★", label: "Average rating from 10,000+ users" },
	{ value: "120K+", label: "Active users" },
	{ value: "₦8.4B+", label: "Saved via FinCare" },
	{ value: "24,000+", label: "Auctions closed" },
];

export default function AppDownload() {
	return (
		<section id="download" className="bg-white py-16 sm:py-24">
			<div className="mx-auto max-w-7xl px-5 sm:px-8">
				<div className="rounded-[2rem] bg-[#0077B6] px-6 py-14 text-white sm:px-14 sm:py-20">
					<div className="mx-auto flex max-w-2xl flex-col items-center text-center">
						<h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl">
							Download FinCare. Take control today.
						</h2>
						<p className="mt-5 text-lg leading-relaxed text-white/90">
							Budget smarter, save faster, borrow safely and bid in live
							auctions. Get started in under 2 minutes.
						</p>

						<div className="mt-9 flex justify-center">
							<DownloadButtons variant="light" size="lg" />
						</div>

						<ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/90">
							<li className="flex items-center gap-2">
								<Smartphone size={16} />
								iOS 14+ and Android 8+
							</li>
							<li className="flex items-center gap-2">
								<Gift size={16} />
								Free forever plan
							</li>
						</ul>
					</div>

					{SHOW_STATS && (
						<dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/20 pt-10 text-center lg:grid-cols-4">
							{stats.map(({ value, label }) => (
								<div key={label} className="flex flex-col-reverse">
									<dt className="mt-1 text-sm text-white/85">{label}</dt>
									<dd className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
										{value}
									</dd>
								</div>
							))}
						</dl>
					)}
				</div>
			</div>
		</section>
	);
}
