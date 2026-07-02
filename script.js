const apiKey = "60ca442820f6360297de2aa693229976";

async function getWeather(){

const city = document.getElementById("city").value;

if(city===""){
alert("Enter city name");
return;
}

try{

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

document.getElementById("result").innerHTML=`
<h3>${data.name}</h3>
<p>🌡 Temperature: ${data.main.temp} °C</p>
<p>💧 Humidity: ${data.main.humidity}%</p>
<p>🌬 Wind: ${data.wind.speed} m/s</p>
`;

}catch(error){

document.getElementById("result").innerHTML=
`<p>${error.message}</p>`;

}

}