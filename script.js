// const api =`https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=e8c3b948c049e1ec59d4cc262912ded3`;
const inputForm=document.querySelector('.input');
const inputValue=document.querySelector('#inpValue');
const windspeed=document.querySelector('.windspeed');
const description=document.querySelector('.description');
const Name=document.querySelector('.name');
const temperature=document.querySelector('.temperature');

function input(e){
    e.preventDefault();
    const word =inputValue.value
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${word}&appid=e8c3b948c049e1ec59d4cc262912ded3`)
    .then((res)=>{return res.json()})
    .then((data)=>{
        var cityName =data.name;
        var des      =data.weather[0].description
        var tem     =data.main.temp
        var winS     =data.wind.speed
        Name.innerText =cityName;
        description.innerText =des;
        windspeed.innerText =winS;
        temperature.innerText =tem;
    });
}
inputForm.addEventListener('submit',input)