import "../../global_styles.css";
import "./permbanned.css";
import Footer from "../general_components/footer/footer.jsx";

const PermBannedPage = () => {
    const logout = () => {
        fetch("/api/logout", {
            method: "GET",
            credentials: "include"
        }).catch(() => {});

        window.location.replace("/pages/home.html");
    }

    return (
        <>
            <main className="banned-page">
                <section className="banned-card" aria-labelledby="banned-title">
                    <p className="banned-code">Dostęp zablokowany</p>
                    <h1 id="banned-title">Permanentny ban</h1>
                    <p className="banned-description">
                        Twoje konto lub adres IP został trwale zablokowany. Nie masz już wjazdu do tej strony —
                        brama pozostaje zamknięta, jakby ktoś powiedział: „Precz z moich oczu!”
                    </p>
                    <p className="banned-description">
                        Jeśli uznajesz, że blokada została nałożona przez pomyłkę, skontaktuj się z administracją
                        i podaj szczegóły pozwalające potwierdzić tożsamość.
                    </p>
                    <div className="banned-actions">
                        <button className="redirect-btn" type="button" onClick={logout}>Wyloguj się</button>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default PermBannedPage;
