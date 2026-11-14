type MenuCardProps = {
    image: string;
    title: string;
    price: string;
    // ※そのまま表示するだけなので、stringで大丈夫。計算したいなら、numberにする必要がある。
    
    type?: string;   
    // ※?はこの型がなくてもOKという意味。今回はDrinkにだけice / hotといったtypeがあるが、FoodやDesertにはないので、このような書き方がいい。
};

function MenuCard({
    image,
    title,
    price,
    type,
}: MenuCardProps) {

    // propsからimageのなどを取り出して、MenuCardが受け取ってる。
    // ここもpropsと毎回書くのが面倒だから、このように直接取り出してる。
    // }:MenuCardProps はこのpropsはMenuCardProps型という意味。

    return (
        <div className="menus">

            {/* 画像 */}
            <div className="menu-photo">
                <img src={image} alt={title} />
            </div>

            {/* 商品名 */}
            <h6>{title}</h6>

            {/* ice/hotなど */}
            {type && <p>{type}</p>}

            {/* 値段 */}
            <p>{price}</p>

        </div>
    );
}

export default MenuCard;