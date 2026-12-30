import "../../../global_styles.css";
import "./404.css";
import Footer from "../../general_components/footer/footer.jsx";
import TopMenu from "../../general_components/top_menu/top_menu.jsx";

const Error404 = () => {
    return (
        <>
            <TopMenu />
            <main className="error-page">
                <section className="error-card" aria-labelledby="error-title">
                    <p className="error-code">Błąd 404 · Nie znaleziono strony</p>
                    <h1 id="error-title">Nie możemy znaleźć tej strony</h1>
                    <p className="error-description">
                        Wygląda na to, że ten adres jest nieaktualny albo strona została przeniesiona.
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

export default Error404;

