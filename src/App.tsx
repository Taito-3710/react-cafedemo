import { useEffect, useState } from "react";
import "./App.css"

// コンポーネント
import Header from "./components/Header";
import Footer from "./components/Footer";

// ページ
import Home from "./pages/Home.tsx"
import Menu from "./pages/Menu.tsx"

function App() {

  // ページ切り替え用
  const [ page, setPage ] = useState("home");
  // ※useState()の()の中身は初期値なので、ブラウザで開いたとき、まずhomeが表示される

  // スクロールアニメーション
  useEffect(() => {
  // ※Reactで後から動かす処理を書く場所

    // 上にフェード
    const targetsUp = document.querySelectorAll(".fadeUp");
    // ※この要素の内容をすべて取得する。

    const observerUp = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("showUp");
        }
      });
    });
    
    // ※new IntersectionObserverは要素が画面に入ったか監視する機能で、今回は.fadeUpを監視してる。その監視機能をobserverUpに保存してる。
    // (entries) => {}はコールバック関数であり、今回は監視結果が変化したら、つまり見えたり、見えなくなったら実行する内容が{}の中に書かれてる。
    // entriesは監視してる要素たちの情報の集まりであり、.fadeUpが見えた、.fadeUpが消えたといった情報が入る。
    // entries.forEach((entry) => {　は、entriesの中の監視対象を１個ずつ取り出し、entryに入れている。
    // if (entry.isIntersecting)はその要素が画面に入ったならという意味。
    // entry.targetは今監視してる要素そのものであり、classList.add("showUp")は、fadeUpに新しくshowUpというクラスを追加してる。

    targetsUp.forEach((target) => {
    observerUp.observe(target);
  });

    // ※targetsUpは.fadeUpを全部まとめて入れた変数のこと。
    // observeUp.observe(target)はtargetを監視開始という意味。


  // 左フェード
    const targetsLeft = document.querySelectorAll(".fadeLeft");

    const observerLeft = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("showLeft");
        }
      });
    });

  targetsLeft.forEach((target) => {
    observerLeft.observe(target);
  });

  // 右フェード 
    const targetsRight = document.querySelectorAll(".fadeRight");

    const observerRight = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("showRight");
        }
      });
    });

  targetsRight.forEach((target) => {
    observerRight.observe(target);
  });

}, [page]);
// ※[]の中身は書かなければ、最初の１回だけ実行する。
// []すら書かないのなら、再描画の度に毎回実行される。
// 今回はpageを入れてるので、pageが変わるたびに実行されるようになっている。

  return (
    <>
      {/* ヘッダー */}
      <Header setPage={setPage} />

      {/* ページ切り替え */}
      {page === "home" && <Home setPage={setPage} />}

      {page === "menu" && <Menu/>} 
      {/* ※homeにはbuttonがあるが、menuにはないためsetPageを付ける必要はない */}

      {/* フッター */}
      <Footer setPage={setPage}/>
    </>
  );
}

export default App;