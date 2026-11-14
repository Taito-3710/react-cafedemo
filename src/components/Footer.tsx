type FooterProps = {
    setPage: React.Dispatch<React.SetStateAction<string>>
};

function Footer({ setPage }: FooterProps) {
    return (
        <footer>
            <section id="foot" className="footer-container">

                <div className="container flex pop">

                    {/* ロゴ */}
                    <div className="footer-logo">
                        <img src="/images/logo.png" alt="Cafe A" />
                    </div>

                    {/* ナビゲーション */}
                    <nav>
                        <ul className="footer-list flex">

                            <li>
                                <button onClick={() => setPage("home")}>
                                    Home
                                </button>
                            </li>

                            <li>
                                <button onClick={() => setPage("menu")}>
                                    Menu
                                </button>
                            </li>

                        </ul>

                    </nav>
                </div>
            </section>
        </footer>
    );
}

export default Footer;