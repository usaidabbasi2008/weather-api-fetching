const apiKey = "8d86be893d2f42a188d131751260905";

let weather = async () => {

    let input = document.getElementById("city-input").value;

    const weatherUrl =
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${input}`;



    let result = await fetch(weatherUrl);
    let data = await result.json();

    console.log(data);

    if(input === "") {
    swal.fire({
    icon: "warning",
    title: "Please enter a city name",
    text: "City name cannot be empty",
    confirmButtonText: "OK"
});
    return;
}

    // Show API data
    document.getElementById("city-name").innerHTML =
        data.location.name;

    document.getElementById("temperature").innerHTML =
        data.current.temp_c + "°C";

    // Flip Card
    document.querySelector(".card").style.transform =
        "rotateY(180deg)";

// Back button
document.getElementById("back").addEventListener("click", () => {
    document.querySelector(".card").style.transform =
        "rotateY(0deg)";

        
});




if (result.status === 200) {
     swal.fire({
     icon: "success",
     title: "City found",
     text: `Weather data for ${input} retrieved successfully`,
     confirmButtonText: "OK"
 });
 
}
}




