
import { useState, useEffect } from "react";

function useListLogic() {

    const [data, setData] = useState(() => {
        return JSON.parse(localStorage.getItem("students")) || [];
    });

    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(data));
    }, [data]);

    function change(event) {
        event.preventDefault();

        let name = document.getElementById("stdname").value;
        let phno = document.getElementById("number").value;
        let em = document.getElementById("mail").value;

        let d = {
            name: name,
            phno: phno,
            em: em
        };

        setData([...data, d]);

        event.target.reset();
    }

    function del(i) {
        const update = data.filter((x, index) => index !== i);
        setData(update);
    }

    return { data, change, del };
}

export default useListLogic;
