export default function AboutPage(){
  return (
    <section className="card">
      <div className="cardInner">
        <div className="kicker">PR / 免責</div>
        <h1 className="h2" style={{fontSize: 34}}>広告表記と免責事項</h1>
        <p className="p">
          当サイトはアフィリエイトプログラム（広告）を利用しています。リンク経由で購入が発生した場合、
          運営者が紹介料を受け取ることがあります（PR/広告）。
        </p>
        <div className="hr" />
        <h2 className="h2">情報の正確性について</h2>
        <p className="p">
          掲載情報は作成時点のものです。最新の価格・在庫・仕様は各販売ページでご確認ください。
        </p>
        <div className="hr" />
        <h2 className="h2">外部リンクについて</h2>
        <p className="p">
          外部サイトで生じた損害について、当サイトは責任を負いません。
        </p>
      </div>
    </section>
  );
}
