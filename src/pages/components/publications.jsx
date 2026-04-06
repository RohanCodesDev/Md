import { ScrollText } from "lucide-react";

export default function Publications() {
	const cards = Array.from({ length: 6 });

	return (
		<section id="publications" className="publications-section" aria-labelledby="publications-title">
			<header className="publications-header">
				<ScrollText className="publications-icon" size={30} strokeWidth={1.9} aria-hidden="true" />
				<h2 id="publications-title" className="publications-title">
					Publications
				</h2>
				<input
					type="search"
					className="publications-search"
					placeholder="Search by publications"
					aria-label="Search by publications"
				/>
			</header>

			<div className="publications-marquee" aria-label="Featured publication cards">
				<div className="publications-track">
					{cards.map((_, index) => (
						<article key={`card-a-${index}`} className="pub-card" aria-hidden="true">
							<div className="imge">
								<div className="Usericon" />
								<p className="UserName" />
								<p className="Id" />
							</div>
							<div className="Description" />
							<div className="social-media" />
						</article>
					))}

					{cards.map((_, index) => (
						<article key={`card-b-${index}`} className="pub-card" aria-hidden="true">
							<div className="imge">
								<div className="Usericon" />
								<p className="UserName" />
								<p className="Id" />
							</div>
							<div className="Description" />
							<div className="social-media" />
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
