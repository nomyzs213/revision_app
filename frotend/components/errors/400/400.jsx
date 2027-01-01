import "../../../global_styles.css";
import "./400.css";
import Footer from "../../general_components/footer/footer.jsx";
import TopMenu from "../../general_components/top_menu/top_menu.jsx";

const Error400 = () => {
	return (
		<>
			<TopMenu />
			<main className="error-page">
				<section className="error-card" aria-labelledby="error-title">
					<p className="error-code">Błąd 400 · Nieprawidłowe żądanie</p>
					<h1 id="error-title">Nie możemy przetworzyć tego żądania</h1>
					<p className="error-description">
						Sprawdź adres strony i spróbuj ponownie albo wróć na stronę główną.
					</p>
					<div className="error-actions">
						<a className="redirect-btn" href="/pages/home.html">Wróć na stronę główną</a>
					</div>
				</section>
			</main>
			<Footer />
		</>
	)
}

export default Error400;

