import { useParams } from 'react-router-dom'

function Display(){
    const {categoryname} = useParams();
    console.log(categoryname);
    
    let data = [];

    if (categoryname=="anime"){
        
    }else if(categoryname=="movies"){

    }else if(categoryname=="series"){
        
    }else if(categoryname=="drama"){
        data = n;
    }

    return(
        <>
            <div>
                <p>hasb</p>
            </div>
        
        </>
    )
}

export default Display