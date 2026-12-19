
import useListLogic from "./ListLogic";

function UI() {

    const { data, change, del } = useListLogic();

    const tableStyle = {
        border: "1px solid black",
        borderCollapse: "collapse",
        width: "100%"
    };

    const cellStyle = {
        border: "1px solid black",
        padding: "10px",
        textAlign: "center"
    };

    return (
        <>
            <div>
                <form onSubmit={change}>
                    <label>StudentName:</label>
                    <input type="text" id="stdname" required />

                    <br /><br />

                    <label>Mobile:</label>
                    <input type="number" id="number" required />

                    <br /><br />

                    <label>Email:</label>
                    <input type="email" id="mail" required />

                    <br /><br />

                    <button type="submit">Submit</button>
                </form>
            </div>

            <br /><br />

            {data.length > 0 && (
                <table style={tableStyle}>
                    <thead>
                        <tr>
                            <th style={cellStyle}>Srno</th>
                            <th style={cellStyle}>Student Name</th>
                            <th style={cellStyle}>Mobile Number</th>
                            <th style={cellStyle}>Email</th>
                            <th style={cellStyle}>Delete</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((x, index) => (
                            <tr key={index}>
                                <td style={cellStyle}>{index + 1}</td>
                                <td style={cellStyle}>{x.name}</td>
                                <td style={cellStyle}>{x.phno}</td>
                                <td style={cellStyle}>{x.em}</td>
                                <td style={cellStyle}>
                                    <button onClick={() => del(index)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}

export default UI;
