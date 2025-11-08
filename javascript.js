const apiKey = "698337a684957c142a1edcc0d8a95df1";
const searchBtn = document.getElementById("searchButton");
const cityInput = document.getElementById("cityInput");
const wheatherresult=document.getElementById("weatherresult");


searchBtn.addEventListener("click",() => {
     const city = cityInput.value.trim();
     
    if (city === "") {
    
    console.log("Error");
       cityInput.classList.add("error");
    errorMsg.classList.remove("hidden");
    weatherresult.classList.add("hidden");
    return;
    
    
    
}else{
   errorMsg.classList.add("hidden");
  cityInput.classList.remove("error");
  successMsg.classList.remove("hidden");

  setTimeout(() => {
    successMsg.classList.add("hidden");

  }, 2000);

}
getweather(city);
  
  
});

 async function getweather(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url)
    .then(Response =>{
        if(!Response.ok)throw new Error("city not found");
        return Response.json();
        
    })
    .then(data =>{
        const cityname=data.name;
        const temp =data.main.temp;
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;
        document.getElementById("cityname").textContent =cityname;
        document.getElementById("temperature").textContent =`🌡️ Temperature: ${temp}°C`;
        document.getElementById("description").textContent = `🌥️ ${description}`;
     document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

     wheatherresult.classList.remove("hidden");
     if(Error){
       
        console.log("Done");
        return;  
         


       }
         
         
         
         
         
         
        })
        .catch(Error=>{
            wheatherresult.classList.remove("hidden");
          document.getElementById("cityname").textContent ="";
        document.getElementById("temperature").textContent = "";
      document.getElementById("description").textContent =Error.message;
      document.getElementById("weatherIcon").alt = "";
      
    });
    

    
    
}