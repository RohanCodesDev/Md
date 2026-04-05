import { BookOpenText, FlaskConical, Mail, ScrollText } from "lucide-react";

export default function Navbar() {
	return (
		<nav className="nav">
			<div className="nav-links">
				<a href="#about" aria-label="About">
					<BookOpenText className="nav-icon" size={16} strokeWidth={1.9} />
					<span className="nav-label">About</span>
				</a>
				<a href="#research" aria-label="Research">
					<FlaskConical className="nav-icon" size={16} strokeWidth={1.9} />
					<span className="nav-label">Research</span>
				</a>
				<a href="#publications" aria-label="Publications">
					<ScrollText className="nav-icon" size={16} strokeWidth={1.9} />
					<span className="nav-label">Publications</span>
				</a>
				<a href="#contact" aria-label="Contact">
					<Mail className="nav-icon" size={16} strokeWidth={1.9} />
					<span className="nav-label">Contact</span>
				</a>
			</div>

			<span className="indicator" />
		</nav>
	);
}
