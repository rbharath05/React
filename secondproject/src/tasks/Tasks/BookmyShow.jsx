function BookmyShow(){

    let tickets = [
    { seat: 1, price: 200 },
    { seat: 2, price: 200 },
    { seat: 3, price: 200 },
    { seat: 4, price: 200 },
    { seat: 5, price: 200 },
    { seat: 6, price: 200 },
    { seat: 7, price: 200 },
    { seat: 8, price: 200 },
    { seat: 9, price: 200 },
    { seat: 10, price: 200 }
    ];
    
    // const [seat, setSeat] = useState(0);
    function seatbtn(i){
        let btn = document.getElementsByClassName("btns");
        
    }



    return(
        <>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"></link>
        <style>
            {`
                .parentdiv {
                    border: 2px solid;
                    height: 40vh;
                    width: 70%;
                    display: grid;
                    grid-template-columns: repeat(5, 1fr);
                    gap: 10px;
                    padding: 50px;
                }

                .btns {
                    background-color: red;
                    border: none;
                    height: 50px;
                    width: 50px;
                    border-radius: 5px;
                }
            `}
        </style>

            <h3>Book Tickets Now</h3>
            <div className="parentdiv">
                {
                    tickets.map((x,index)=>(
                        <button className="btns" key={index} onClick={()=>{seatbtn(index)}}>{x.tickets}<i class="fa-solid fa-couch"></i></button>
                    ))
                }
            </div>
        </>
    )
}

export default BookmyShow;