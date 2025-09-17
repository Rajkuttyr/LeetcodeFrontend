import { useState, useEffect, use } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Hello.css";

function Hello() {
  // const CSE_B_NameList = ["Rajadurai", "Faisal", "prithviraj", "Pradeep"];
  // const CSE_B_RegisterNumber = [
  //   814723104120,
  //   814723104089,
  //   814723104116,
  //   814723104111,
  // ];
  // const CSE_B_user_name = [
  //   "Rajkutty_Raj",
  //   "mhd-faisal-46",
    
    
  // ];
  
  const [datas, setDatas] = useState([]);
  const [year, setYear] = useState("II");
  const [section, setSection] = useState("C");
  const [easy,setEasy] = useState(0);
  const [medium,setMedium] = useState(0);
  const [hard,setHard] = useState(0);

  const [lastSubmission, setLastSubmisson] = useState([]);
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const knowdetail = (id) => {
    console.log(id);
  };
  useEffect(() => {
    axios
      .get(`https://h616zxwx-8080.inc1.devtunnels.ms/api/users/${year}/${section}`)
      .then((response) => {
        setDatas(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [year, section]);

  const CSE_B_NameList = datas.map((item) => item.name);
  const CSE_B_RegisterNumber = datas.map((item) => item.Registernumber);
  const CSE_B_user_name = datas.map((item) => item.username);

  console.log(CSE_B_NameList, CSE_B_RegisterNumber, CSE_B_user_name);

  useEffect(() => {
    Promise.all(
      CSE_B_user_name.map((username) =>
        axios.get(`https://h616zxwx-3000.inc1.devtunnels.ms/userProfile/${username}`)
      )
    )
      .then((responses) => {
        const solvedCounts = responses.map((res) => res.data.totalSolved);
        const last = responses.map((res) => res.data.recentSubmissions[0]);
        setData(solvedCounts);
        setLastSubmisson(last);
        setEasy(responses.map((res) => res.data.easySolved));
        setMedium(responses.map((res) => res.data.mediumSolved));
        setHard(responses.map((res) => res.data.hardSolved));
      })
      .catch((err) => {
        console.error(err);
      });
  }, [datas]);

  // Combine all relevant data into a single array, including easy/medium/hard solved
  const combinedData = CSE_B_user_name.map((username, index) => ({
    username,
    name: CSE_B_NameList[index],
    regNo: CSE_B_RegisterNumber[index],
    solved: data[index] ?? 0,
    lastSub: lastSubmission[index],
    easySolved: easy[index] ?? 0,
    mediumSolved: medium[index] ?? 0,
    hardSolved: hard[index] ?? 0,
  }));

  // Sort by problems solved in descending order
  const sortedData = [...combinedData].sort((a, b) => b.solved - a.solved);

  return (
    <>
    
      <h1>SRM TRP ENGINEERING COLLEGE</h1>
      <h1>CSE LEETCODE DASHBOARD</h1>
      <label for="year">Year:</label>
      <select id="year" name="year" onChange={(e) => setYear(e.target.value)} defaultValue={"II"}>
        <option value="II">II</option>
        <option value="III">III</option>
        <option value="IV">IV</option>
      </select>
      <label for="section">Section:</label>
      <select id="section" name="section" onChange={(e) => setSection(e.target.value)} defaultValue={"C"}>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
      </select>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Register Number</th>
            <th>Problems Solved</th>
            <th>Last Submission</th>
            <th>Status</th>
            <th>Easy Solved</th>
            <th>Medium Solved</th>
            <th>Hard Solved</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item, index) => {
            const submissionDate = item.lastSub?.timestamp
              ? new Date(item.lastSub.timestamp * 1000)
              : null;

            const isToday = (() => {
              if (!submissionDate) return false;

              const today = new Date();
              console.log(today)
              const todayStr = today.toLocaleDateString("en-CA");
              console.log(todayStr) // YYYY-MM-DD
              const submissionStr = submissionDate.toLocaleDateString("en-CA");
              console.log(submissionStr)
              return todayStr === submissionStr;
            })();

            const isAccepted = item.lastSub?.statusDisplay === "Accepted";

            const rowClass = (!isToday || !isAccepted )? "highlight-red" : "";

            return (
              <tr key={item.username} className={rowClass}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.regNo}</td>
                <td>{item.solved}</td>
                <td>
                  {submissionDate
                    ? submissionDate.toDateString()
                    : "Loading..."}
                </td>
                <td>{item.lastSub?.statusDisplay ?? "Loading..."}</td>
                <td>{item.easySolved}</td>
                <td>{item.mediumSolved}</td>
                <td>{item.hardSolved}</td>
               
                <td>
                  <button
                    onClick={() => {
                      knowdetail(item.username);
                      navigate("/detailspage", {
                        state: {
                          username: item.username,
                        },
                      });
                    }}
                  >
                    Know more
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button
        onClick={() => {
          navigate("/adduser");
        }}
      >
        Add User
      </button>
      <button
        onClick={() => {
          navigate("/updateuser");
        }}
      >
        Update User
      </button>
      <button
        onClick={() => {
          navigate("/deleteuser");
        }}
      >
        Delete User
      </button> 
    </>
  );
}

export default Hello;
