const menuDisplay = [
    {
        name : "ဆိုဒါအမျိုးမျိုး",
        img : "/soda.png",
        price : 7500,
        id :1
    },
    {
        name : "Smoothie အမျိုးမျိုး",
        img : "/smoothie.png",
        price :11000,
        id:2
    },
     {
        id:3,
        name : "ကော်ပြန့်ကြော်အမျိုးမျိုး",
        img : "/kaw-pyan-kyaw.png",
        price: 6000
    },
     {
        id:4,
        name : "‌ရေခဲသုပ်အမျိုးမျိုး",
        img : "/ice-slad.png",
        price : 7500
    },
     {
        id:5,
        name : "Juice အမျိုးအမျိုး",
        img : "/juice.png",
        price :7500
    },
     {
        id:6,
        name : "အကြော်အမျိုးမျိုး",
        img : "/fries.png",
        price :7500
    },
     {
        id:7,
        name : "Falooda",
        img : "/falooda.png",
        price :10000
    },
     {
        id:8,
        name : "Lemon Tea",
        img : "/lemon-tea.png",
        price :7500
    },
     {
        id:9,
        name : "အရွက်ကြော်အမျိုးမျိုး",
        img : "/vegetable.png",
        price :7500
    },
     {
        id:10,
        name : "Chocolate Milk",
        img : "/chocolate-milk.png",
        price : 9500
    },
     {
        id:11,
        name : "Thai Milk Tea",
        img : "/thai-milk-tea.png",
        price :7500
    },
     {
        id:12,
        name : "Milk Green Tea",
        img : "/milk-green-tea.png",
        price :7500
    },
     {
        id:13,
        name : "Mint Chocolate",
        img : "/mint-chocolate.png",
        price :9500
    },
     {
        id:14,
        name : "Peach Tea",
        img : "/peach-tea.png",
        price :7500
    }
]



export default function Menu(){
    return(
        <div className = "menu-container">
            <h1>ဆိုင်နှစ်ဆိုင်စလုံးတွင် ရရှိနိုင်သော စားသောက်ဖွယ်ရာများ</h1>

            <div className = "menu-items-container">
                {menuDisplay.map(a=>
                    <div key={a.id} className = "menu-items">
                        <img src={a.img} className="menu-items-img"/>
                        <p className = "menu-items-name">{a.name}</p>
                        <p className = "menu-items-price">{a.price} ကျပ်</p>
                    </div>
                )}
            </div>
        </div>
    )
}