const tableSchedule = document.querySelector(".schedules-data");

const schedulesAvailable = [
    {
        time: "09:00 AM - 09:45 AM",
        day: "Friday 11",
        month: "December",
        host: "Elena Rostova",
        location: "Room 302",
        url: null
    },
    {
        time: "2:00 PM - 03:30 PM",
        day: "Friday 11",
        month: "December",
        host: "Marcus Vance",
        location: null,
        url: "https://example.com"
    },
    {
        time: "02:00 PM - 03:30 PM",
        day: "Monday 14",
        month: "December",
        host: "Sofia Mendoza",
        location: "Auditorium B",
        url: "https://example.com"
    },
    {
        time: "10:00 AM - 11:00 AM",
        day: "Thursday 17",
        month: "December",
        host: "David Chen",
        location: null,
        url: "https://example.com"
    },
    {
        time: "04:00 PM - 05:00 PM",
        day: "Thursday 17",
        month: "December",
        host: "Camila Paredes",
        location: "Practice Hall 1",
        url: null
    },
    {
        time: "06:30 PM - 07:30 PM",
        day: "Tuesday 22",
        month: "December",
        host: "Julian Mercer",
        location: null,
        url: "https://example.com"
    }
]

schedulesAvailable.forEach(data =>{
    displayRow(data);
})


function displayRow(data){
    let dataHtml = `
    <tr>
        <td>${data.time}</td>
        <td>${data.day}</td>
        <td>${data.month}</td>
        <td>${data.host}</td>
        <td>${data.location||"&#128187;"}</td>
        <td>${data.url ? `<a href="${data.url}" target="_blank">Join</a>`:"<span>Not available</span>"}</td>
    </tr>`
    tableSchedule.innerHTML += dataHtml;
}