import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Delete() {
    const [datas, setDatas] = useState([]);
    const [year, setYear] = useState("II");
    const [section, setSection] = useState("C");

    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get(`http://localhost:8080/api/users/${year}/${section}`)
            .then((response) => {
                setDatas(response.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            });
    }, [year, section,datas]);

    const handleDelete = (id) => {
        axios
            .delete(`http://localhost:8080/api/users/${id}`)
            .then((response) => {
                console.log("User deleted successfully:", response.data);
                setDatas(datas.filter(user => user._id !== id));
                navigate('/'); // Redirect to the home page after deletion
            })
            .catch((error) => {
                console.error("There was an error deleting the user!", error);
            });
    };

    return (
        <div>
            <h1>Delete User</h1>
            <label htmlFor="year">Year:</label>
            <select id="year" name="year" onChange={(e) => setYear(e.target.value)}>
                <option value="II">II</option>
                <option value="III">III</option>
                <option value="IV">IV</option>
            </select>
            <label htmlFor="section">Section:</label>
            <select id="section" name="section" onChange={(e) => setSection(e.target.value)}>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
            </select>

            <ul>
                {datas.map(user => (
                    <li key={user._id}>
                        {user.name} - {user.Registernumber}
                        <button onClick={() => handleDelete(user.Registernumber)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default Delete;