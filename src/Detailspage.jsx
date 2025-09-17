import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function DetailsPage() {
    const [datas, setData] = useState({});
    const x = useLocation();
    const username = x.state.username;
    const [recentSubmissions, setRecentSubmissions] = useState([]);
    const [solvedToday, setSolvedToday] = useState(0);
    const [solvedThisWeek, setSolvedThisWeek] = useState(0);
    const [solvedThisMonth, setSolvedThisMonth] = useState(0);

    useEffect(() => {
        axios.get(`https://h616zxwx-3000.inc1.devtunnels.ms/${username}`)
            .then((response) => {
                setData(response.data);
                setRecentSubmissions(response.data.recentSubmissions);

                // Calculate solved today, this week, this month
                const now = new Date();
                let today = 0, week = 0, month = 0;

                response.data.recentSubmissions.forEach((item) => {
                    if (item.statusDisplay === "Accepted") {
                        const subDate = new Date(item.timestamp * 1000);

                        // Today
                        if (
                            subDate.getFullYear() === now.getFullYear() &&
                            subDate.getMonth() === now.getMonth() &&
                            subDate.getDate() === now.getDate()
                        ) {
                            today++;
                        }

                        // This week (ISO week, Monday as first day)
                        const startOfWeek = new Date(now);
                        startOfWeek.setDate(now.getDate() - now.getDay() + 1);
                        startOfWeek.setHours(0, 0, 0, 0);
                        const endOfWeek = new Date(startOfWeek);
                        endOfWeek.setDate(startOfWeek.getDate() + 6);
                        endOfWeek.setHours(23, 59, 59, 999);

                        if (subDate >= startOfWeek && subDate <= endOfWeek) {
                            week++;
                        }

                        // This month
                        if (
                            subDate.getFullYear() === now.getFullYear() &&
                            subDate.getMonth() === now.getMonth()
                        ) {
                            month++;
                        }
                    }
                });

                setSolvedToday(today);
                setSolvedThisWeek(week);
                setSolvedThisMonth(month);
            });
    }, [username]);

    return (
        <>
            <h1>{username}</h1>
            <p>RecentSubmissions</p>
            <table border="1">
                <tr>
                    <th>Tilte</th>
                    <th>Status</th>
                    <th>LanguageUsed</th>
                    <th>Date</th>
                </tr>
                {recentSubmissions.map((item) => (
                    <tr key={item.timestamp + item.title}>
                        <td>{item.title}</td>
                        <td>{item.statusDisplay}</td>
                        <td>{item.lang}</td>
                        <td>{new Date(item.timestamp * 1000).toDateString()}</td>
                    </tr>
                ))}
            </table>
            <h2>Easy Solved: {datas.easySolved}</h2>
            <h2>Medium Solved: {datas.mediumSolved}</h2>
            <h2>Hard Solved: {datas.hardSolved}</h2>
            <h2>Problems Solved Today: {solvedToday}</h2>
            <h2>Problems Solved This Week: {solvedThisWeek}</h2>
            <h2>Problems Solved This Month: {solvedThisMonth}</h2>
        </>
    );
}

export default DetailsPage;