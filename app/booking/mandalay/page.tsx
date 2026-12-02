

const selectedTime = [
    {
        id : 1,
        time : "6 AM",
        meal : "Breakfast"
    },
       {
        id : 2,
        time : "7 AM",
        meal : "Breakfast"
    },
       {
        id : 3,
        time : "8 AM",
        meal : "Breakfast"
    },
       {
        id : 4,
        time : "10 AM",
        meal : "Lunch"
    },
       {
        id : 5,
        time : "11 AM",
        meal : "Lunch"
    },
       {
        id : 6,
        time : "12 AM",
        meal : "Lunch"
    },
       {
        id : 7,
        time : "5 PM",
        meal : "Dinner"
    },
       {
        id : 9,
        time : "6 PM",
        meal : "Dinner"
    },
       {
        id : 0,
        time : "7 PM",
        meal : "Dinner"
    },
]

export default function MandalayBooking(){
    return(
        <div className ="branch-container">
            <img 
            src="/mandalay-header.png"
            alt = "mandalay-palace"
            className = "branch-header-img"
            /> 
            <h1 className = "branch-title">မန္တလေးဆိုင်ခွဲ တွင် စားပွဲဝိုင်း Booking လုပ်နိုင်ရန် 
                အောက်ပါအချိန်များကို ရွေးချယ်နိုင်သည်</h1>

           <div className="branch-time">
            {selectedTime.map(a=>
                <div key={a.id} className="branch-each-time"> 
                    <h6>{a.time}</h6>
                    <p>{a.meal}</p>
                </div>
            )}
           </div>
            
        </div>
    )
}