import "../../../global_styles.css";
import "./401.css";
import Footer from "../../general_components/footer/footer.jsx";
import TopMenu from "../../general_components/top_menu/top_menu.jsx";

const Error401 = () => {
    return (
        <>
            <TopMenu />
            <main className="error-page">
                <section className="error-card" aria-labelledby="error-title">
                    <p className="error-code">Błąd 401 · Brak autoryzacji</p>
                    <h1 id="error-title">Nie masz dostępu do tej strony</h1>
                    <p className="error-description">
                        Zaloguj się na swoje konto, aby przejść dalej, albo wróć na stronę główną.
                    </p>
                    <div className="error-actions">
                        <a className="redirect-btn" href="/pages/login.html">Przejdź do logowania</a>
                        <a className="home-link" href="/pages/home.html">Wróć na stronę główną</a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default Error401;