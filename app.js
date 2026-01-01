let input = document.querySelector("input");
let btn = document.getElementById("searchBtn");
let tempcH = document.getElementById("temp-c");
// let tempfH = document.getElementById("temp-f");
let feelsTemp = document.getElementById("feels-like");
let kphH = document.getElementById("kph");
let mphH = document.getElementById("mph");
let humidityH = document.getElementById("humidity");
let img = document.querySelector("img");
document.querySelector(".weather-card").style.display = "none";
const requestOptions = {
  method: "GET",
  redirect: "follow"
};

const fetchData = async () => {
let cityName = input.value;
document.getElementById("err").innerText = ""
if(cityName=="") return

else{
try{
document.querySelector(".weather-card").style.display = "block";
let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: `https://api.weatherapi.com/v1/current.json?key=e367caa73007462eb9d134751252311&q=${cityName}\n`,
  headers: { }
};

let response = await axios.request(config)
console.log(response.data.current)
 tempcH.innerText = response.data.current.temp_c;
//  tempfH.innerText = response.data.current.temp_f;
 humidityH.innerText = response.data.current.humidity; 
 img.src = `https:${response.data.current.condition.icon}`;

 kphH.innerText = response.data.current.wind_kph;
 mphH.innerText = response.data.current.wind_mph;
 feelsTemp.innerText = response.data.current.feelslike_c;
console.log(feelsTemp)


}
catch(err){
document.querySelector(".weather-card").style.display = "none";
document.getElementById("err").innerText = "Invalid City Name";
}
}


}
btn.addEventListener("click",fetchData)
document.addEventListener("keydown",(key)=>{
    if(key.key == "Enter") fetchData()
})
