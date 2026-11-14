import MenuCard from "../components/MenuCard";

function Menu() {
    return (
        <main>

            {/* HERO */}
            <section id="hero2" className="container pop fadeUp">

                <div className="hero2-inner">
                    <h2>OUR RECOMMENDATION</h2>
                    <p>こだわりの味、こだわりの一杯</p>
                </div>

            </section>

            <section id="food" className="container pop">

                <div className="foods">

                    <h5 className="menu-logo">Food</h5>

                    <div className="food-menu fadeUp">

                        <MenuCard
                          image="/images/アボカドと生ハムのオープントースト.png"
                          title="アボカドと生ハムのオーブントースト"
                          price="￥800"
                        />

                         <MenuCard
                          image="/images/きのことベーコンのクリーミーカルボナーラ.png"
                          title="きのことベーコンのクリーミーカルボナーラ"
                          price="￥900"
                        />

                         <MenuCard
                          image="/images/ハーブチキンのレモンクリームプレート.png"
                          title="ハーブチキンのレモンクリームプレート"
                          price="￥860"
                        />

                         <MenuCard
                          image="/images/ハムとチーズのトーストサンド.png"
                          title="ハムとチーズのトーストサンド"
                          price="￥760"
                        />

                    </div>

                </div>
            </section>

            {/* DRINK */}
            <section id="drink" className="container pop">

                <div className="drinks">

                    <h5 className="menu-logo">Drink</h5>

                    <div className="drink-menu fadeUp">

                        <MenuCard
                          image="/images/アイスコーヒー.png"
                          title="コーヒー"
                          type="ice / hot"
                          price="￥500"
                        />

                        <MenuCard
                          image="/images/カフェラテ.png"
                          title="カフェラテ"
                          type="ice / hot"
                          price="￥540"
                        />  

                        <MenuCard
                          image="/images/カフェモカ.png"
                          title="カフェモカ"
                          type="ice / hot"
                          price="￥600"
                        />  

                        <MenuCard
                          image="/images/ココア.png"
                          title="ココア"
                          type="ice / hot"
                          price="￥600"
                        />  

                    </div>

                </div>
            </section>

            {/* DESERT */}
            <section id="desert" className="container pop">

                <div className="deserts">

                    <h5 className="menu-logo">Dessert</h5>

                    <div className="desert-menu fadeUp">

                        <MenuCard
                          image="/images/ベイクドチーズケーキ.png"
                          title="ベイクドチーズケーキ"
                          price="￥660"
                        />

                         <MenuCard
                          image="/images/カスタードプリン.png"
                          title="カスタードプリン"
                          price="￥640"
                        />

                         <MenuCard
                          image="/images/パンケーキ.png"
                          title="パンケーキ"
                          price="￥660"
                        />

                         <MenuCard
                          image="/images/ティラミス.png"
                          title="ティラミス"
                          price="￥720"
                        />

                    </div>

                </div>
            </section>

        </main>
    );
}

export default Menu;