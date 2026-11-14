type HomeProps = {
    setPage: React.Dispatch<React.SetStateAction<string>>;
};

// ※HomeはsetPageを受けとる

function Home({ setPage }: HomeProps) {
    // ※propsから直接setPageを取り出す。
    // 本来はfunction Home(props: HomeProps){ と書けるが、毎回props.を書くのが面倒だから、直接取り出してる。
    // 毎回書くというのは、例えば<button onClick={() => props.setPage("menu")}>というように書かなければいけないが、
    // Reactではpropsをよく使うから、propsの中からsetPageだけを取り出すようにするのがいい。
    return (
        <main>

            {/* HERO */}
            <section id="hero" className="container pop fadeUp">
                <div className="hero-inner">
                    <h2>Cafe A へようこそ</h2>
                    <p>心休まるひとときを、あなたに</p>
                </div>
            </section>

            {/* コンセプト */}
            <section id="concept" className="container">

                <div className="heading">Relax</div>

                <h3 className="title pop">Concept</h3>

                <h4>日常を忘れる、やすらぎのひとときを</h4>

                <div className="flex">

                    <div className="column-2">
                        <p className="text">

                            当店は、光が差し込む開放的な空間で、
                            ゆったりとした時間を過ごしていただけるカフェです。

                            <br />
                            <br />

                            白を基調とした明るい店内と
                            木の温もりが調和した空間は、
                            日常の喧騒を忘れさせ、
                            心を落ち着かせてくれます。

                            <br />
                            <br />

                            こだわりのコーヒーは
                            一杯いっぱい丁寧に抽出し、
                            素材にこだわったスイーツや軽食とともに
                            ご提供しています。

                            <br />
                            <br />

                            お客様一人ひとりの時間を大切にし、
                            「また来たい」と思っていただけるような、
                            やさしく居心地の良い場所を目指しています。

                        </p>
                    </div>

                    <div className="column-2 concept-img fadeLeft"></div>

                </div>
            </section>

            {/* メニュー紹介 */}
            <section id="menu" className="container">

                <h3 className="title pop">Mwnu</h3>

                <div className="menu-inner flex">

                    <div className="column-30 fadeRight">
                        <img src="/images/menu.png" width="100%" alt="" />
                    </div>

                    <div className="column-20">

                        <div className="heading">Flavor</div>

                        <h4>あなたのための、くつろぎの一杯</h4>

                        <p className="text">
                            厳選した素材と丁寧なテ仕事から生まれる、
                            こだわりのメニューをご用意しています。

                            <br />
                            <br />

                            一杯のコーヒーとともに、
                            日常を少しだけ特別にするひとときを
                            お楽しみください。
                        </p>

                        <button className="btn" onClick={() => setPage("menu")}>
                            メニューへ  
                        </button>

                    </div>

                </div>

            </section>

            {/* インフォメーション */}
            <section id="info" className="container">

                <h3 className="title pop">Information</h3>

                <div className="info-inner flex">

                    <div className="column-40 pop">
                        <ul>
                            <li>○○市○○区○-○-○○</li>
                            <li>TEL ○○○-○○○○-○○○○</li>
                            <li>○○駅から徒歩○○分</li>
                        </ul>
                    </div>

                    <div className="column-55 fadeLeft">
                        <img src="/images/cafe-outside.png" width="100%" alt="" />
                    </div>

                </div>
            </section>

            {/* 締め */}
            <div className="greet pop">

                <div className="word">
                    We look forward to welcoming you.
                </div>

            </div>

        </main>
    );
}

export default Home;