import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Add.css"; // ✅ Link to the CSS file

function Add() {
    const [name, setName] = useState("");
    const [registerNumber, setRegisterNumber] = useState("");
    const [year, setYear] = useState("II");
    const [section, setSection] = useState("C");
    const [username, setUsername] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8080/api/users', {
            name: name,
            Registernumber: registerNumber,
            Year: year,
            Section: section,
            username: username
        })
        .then(response => {
            console.log("User added successfully:", response.data);
            navigate('/');
        })
        .catch(error => {
            console.error("There was an error adding the user!", error);
        });
    };

    return (
        <div className="add-container">
            <h1 className="dashboard-title">Welcome to the LeetCode Dashboard</h1>
            <form className="user-form" onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor="registerNumber">Register Number:</label>
                <input
                    type="number"
                    id="registerNumber"
                    name="registerNumber"
                    required
                    onChange={(e) => setRegisterNumber(e.target.value)}
                />

                <label htmlFor="year">Year:</label>
                <select id="year" name="year" onChange={(e) => setYear(e.target.value) }defaultValue={"II"}>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                </select>

                <label htmlFor="section">Section:</label>
                <select
                    id="section"
                    name="section"
                    value={section} // <-- controlled by state
                    onChange={(e) => setSection(e.target.value)}
                >
                    <option value="C">C</option>
                    <option value="B">B</option>
                    <option value="A">A</option>
                </select>

                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    required
                    onChange={(e) => setUsername(e.target.value)}
                />

                <button type="submit" className="submit-button">Submit</button>
            </form>
        </div>
    );
}

export default Add;
