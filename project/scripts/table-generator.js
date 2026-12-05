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
        url: "https://www.zoom.com/"
    },
    {
        time: "02:00 PM - 03:30 PM",
        day: "Monday 14",
        month: "December",
        host: "Sofia Mendoza",
        location: "Auditorium B",
        url: "https://www.zoom.com/"
    },
    {
        time: "10:00 AM - 11:00 AM",
        day: "Thursday 17",
        month: "December",
        host: "David Chen",
        location: null,
        url: "https://www.zoom.com/"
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
        url: "https://www.zoom.com/"
    }
]

schedulesAvailable.forEach(data =>{
    displayRow(data);
})


function displayRow(data){
    let dataHtml = `
    <tr>
        <td><span class="legend">Time: </span>${data.time}</td>
        <td><span class="legend">Day: </span>${data.day}</td>
        <td><span class="legend">Month: </span>${data.month}</td>
        <td><span class="legend">Host: </span>${data.host}</td>
        <td><span class="legend">Location: </span>${data.location||"&#128187;"}</td>
        <td><span class="legend">Url(virtual): </span>${data.url ? `<a href="${data.url}" target="_blank">Join</a>`:"<span>Not available</span>"}</td>
    </tr>`
    tableSchedule.innerHTML += dataHtml;
}