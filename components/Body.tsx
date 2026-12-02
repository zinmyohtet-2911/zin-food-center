import Link from 'next/link';

export default function Body() {
  return (
    <div className="body-container">
      <div className="title-grid">
        <h2 className="title-item">ရင်ထဲအထိ .</h2>
        <h2 className="title-item">စွဲထင် .</h2>
        <h2 className="title-item special">အရသာမှာဆို .</h2>
        <h2 className="title-item">ဇင် .</h2>
      </div>

      <p className="body-text">
        ကောင်းမွန်တဲ့ အစားအစာတစ်ခုဟာ ဗိုက်ပြည့်ရုံသက်သက် မဟုတ်ဘဲ စိတ်ကိုပါ
        ကြည်လင်လန်းဆန်းစေတယ်လို့ 'ဇင်' က ယုံကြည်ပါတယ်။ စေတနာ၊ ဂရုစိုက်မှုနဲ့
        အရသာမှန်တွေ ပေါင်းစပ်ထားတဲ့ 'ဇင်' ရဲ့ လက်ရာတွေက မိတ်ဆွေတို့ရဲ့ စိတ်ထဲမှာ
        အမြဲစွဲထင်နေမယ့် အမှတ်တရတစ်ခု ဖြစ်လာပါလိမ့်မယ်။
      </p>

<div className="booking-btn-group">
    <button className="btn-booking">
      <Link href="./booking/mandalay" className="no-underline">မန္တလေး ဆိုင်ခွဲအတွက် စားပွဲဝိုင်း booking လုပ်ရန်</Link>
      </button>

    <button className="btn-booking">
     <Link href="./booking/yangon" className="no-underline"> ရန်ကုန် ဆိုင်ခွဲအတွက် စားပွဲဝိုင်း booking လုပ်ရန်</Link> 
    </button>
  </div>

  <img
          src="/kiwi.png"
          alt="Kiwi Juice"
          className="home-food"
        />

  <div className="quote-card">
    <p className="quote-text">
      "စကားလုံးတွေနဲ့ ဖော်ပြဖို့ မလုံလောက်တဲ့အခါ အစားအသောက်က 
      ချစ်ခြင်းမေတ္တာရဲ့ သင်္ကေတ ဖြစ်လာပါတယ်။"
    </p>
    <p className="quote-author">— အဲလန်ဒီဝုဖ်လတ်</p>
    <button className="btn-menu"> 
      <Link href="/menu" 
    className="no-underline"
    >
      ဆိုင်မှာ မီးနူးများကို ကြည့်ရန်</Link></button>
  </div>

  <img
          src="/homefood.png"
          alt="Malar Xiao Guo"
          className="home-food"
        />

        <div>
          <h2>ဆိုင်လိပ်စာများ</h2>

          <div>
            <h3>မန္တလေး</h3>
            <ul>
              <li>အမှတ် (၉၀၉)</li>
              <li>၁၀၄လမ်း (၆၃လမ်း နှင့် ၆၄လမ်းကြား)</li>
              <li>ရွေနန်းရပ်ကွက်၊ မန္တလေးမြို့</li>
              <li><Link href="/address/mandalay" 
              className="detail-address">အသေးစိတ်ကြည့်ရန်</Link></li>
            </ul>
          </div>

                    <div>
            <h3>ရန်ကုန်</h3>
            <ul>
              <li>အမှတ် (၈၀၈)</li>
              <li>ဧရာဝတီမိုးကောင်းလမ်းမကြီး</li>
              <li>ဗိုလ်စိန်မိုးရပ်ကွက်၊ ကျောက်တံတားမြို့နယ်၊ ရန်ကုန်မြို့</li>
              <li><Link href="/address/yangon" className="detail-address">အသေးစိတ်ကြည့်ရန်</Link></li>
            </ul>
          </div>

        </div>
    </div>
  );
}