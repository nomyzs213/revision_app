import "../../../global_styles.css";
import "./500.css";
import Footer from "../../general_components/footer/footer.jsx";
import TopMenu from "../../general_components/top_menu/top_menu.jsx";

const Error500 = () => {
	return (
		<>
			<TopMenu />
			<main className="error-page">
				<section className="error-card" aria-labelledby="error-title">
					<p className="error-code">Błąd 500 · Błąd serwera</p>
					<h1 id="error-title">Coś poszło nie tak</h1>
					<p className="error-description">
						Wystąpił problem po stronie serwera. Spróbuj ponownie za chwilę albo wróć na stronę główną.
					</p>
					<div className="error-actions">
						<button
							className="redirect-btn"
							type="button"
							onClick={() => window.location.reload()}
						>
							Spróbuj ponownie
						</button>
						<a className="home-link" href="/pages/home.html">Wróć na stronę główną</a>
					</div>
				</section>
			</main>
			<Footer />
		</>
	)
}

export default Error500;

