type HeaderProps = {
    setPage: React.Dispatch<React.SetStateAction<string>>;
};

function Header({ setPage }: HeaderProps) {
    return (
        <header>
            <div className="container flex pop">

                {/* ロゴ */}
                <div className="logo">
                    <img src="/images/logo.png" alt="Cafe A" />
                </div>

                {/* ナビゲーション */}
                <nav>
                    <ul className="header-list flex">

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
        </header>
    );
}

export default Header;