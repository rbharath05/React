import { Component } from "react";

class Class extends Component{
    render(){

// Storing the prop(data) in third variable is called as props distruction.
        // let name = this.props.n;
        // name = "Sai";

// Storing multiple props in multiple variables.
        let {n:n1,c:c1,companycode:cc} = this.props;

        return(
            <>
            <h1>Hello {n1}</h1>
            <p>company {c1}</p>
            <p>company code {cc}</p>
            </>
        )
    }
}

export default Class;