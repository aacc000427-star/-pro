const locations = {

"基隆市":[25.1276,121.7392],
"臺北市":[25.0330,121.5654],
"新北市":[25.0169,121.4628],
"桃園市":[24.9936,121.3010],
"新竹市":[24.8138,120.9675],
"新竹縣":[24.8387,121.0177],
"苗栗縣":[24.5602,120.8214],
"臺中市":[24.1477,120.6736],
"彰化縣":[24.0685,120.5575],
"南投縣":[23.9609,120.9719],
"雲林縣":[23.7092,120.4313],
"嘉義市":[23.4801,120.4491],
"嘉義縣":[23.4518,120.2555],
"臺南市":[22.9997,120.2270],
"高雄市":[22.6273,120.3014],
"屏東縣":[22.5519,120.5487],
"宜蘭縣":[24.7570,121.7530],
"花蓮縣":[23.9872,121.6015],
"臺東縣":[22.7583,121.1444],
"澎湖縣":[23.5712,119.5793],
"金門縣":[24.4321,118.3186],
"連江縣":[26.1602,119.9517]

};

const city = document.getElementById("city");

for(let c in locations){

city.innerHTML +=
`<option>${c}</option>`;

}

const map =
L.map("map").setView([23.8,121],7);

L.tileLayer(
"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
).addTo(map);

let marker;

async function getWeather(){

const selected =
city.value;

const [lat,lon] =
locations[selected];

map.setView([lat,lon],10);

if(marker){

map.removeLayer(marker);

}

marker =
L.marker([lat,lon])
.addTo(map);

const response =
await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&timezone=auto`
);

const data =
await response.json();

temp.innerHTML =
Math.round(
data.current.temperature_2m
)+"°";

wind.innerHTML =
"💨 風速 "+
Math.round(
data.current.wind_speed_10m
)+" km/h";

humidity.innerHTML =
"💧 濕度 "+
data.current.relative_humidity_2m
+"%";

sunrise.innerHTML =
"🌅 "+
data.daily.sunrise[0]
.split("T")[1];

sunset.innerHTML =
"🌇 "+
data.daily.sunset[0]
.split("T")[1];

forecast.innerHTML="";

for(let i=0;i<7;i++){

forecast.innerHTML +=

`<div class="day">

${i+1}天

<br>

${Math.round(data.daily.temperature_2m_max[i])}°

/

${Math.round(data.daily.temperature_2m_min[i])}°

</div>`;

}

}

let scale = 1;

function zoomIn(){

scale += 0.1;

glass.style.transform =
`scale(${scale})`;

}

function zoomOut(){

scale -= 0.1;

if(scale < 0.5)
scale = 0.5;

glass.style.transform =
`scale(${scale})`;

}

function toggleDark(){

document.body.classList.toggle("dark");

}

// 啟動時查詢一次
getWeather();

// 每60秒更新一次
setInterval(() => {
    getWeather();
}, 60000);const now = new Date();

document.getElementById("updateTime").innerHTML =
"🕒 更新時間 " +
now.toLocaleTimeString("zh-TW");