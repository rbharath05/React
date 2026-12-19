function Form(){
    function submit(event){
        event.preventDefault();
        let a = document.getElementById("name").value;
        let b = document.getElementById("email").value;
        let c = document.getElementById("phno").value;
        let d = document.getElementById("addr").value;
        
        console.log(a);
        console.log(b);
        console.log(c);
        console.log(d);

        event.target.reset();
    }

    return(
        <>
        <form onSubmit={submit}>
            <label>Username:</label>
            <input type="text" id="name"/>
            <br></br>
            <br></br>
            <label>Email:</label>
            <input type="email" id="email"/>
            <br></br>
            <br></br>
            <label>Mobileno:</label>
            <input type="number" id="phno"/>
            <br></br>
            <br></br>
            <label>Address</label>
            <input type="text" id="addr"/>
            <br></br>
            <br></br>
            <button type="submit">submit</button>
        </form>

        
        </>
    )
}

export default Form;