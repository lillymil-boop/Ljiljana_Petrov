async function dohvatiVrijeme() {
   
    document.getElementById('temp').innerText = "Učitavam...";

    try {
        
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=44.8683&longitude=13.8481&current_weather=true');
        
        const data = await response.json();
        console.log("Cijeli podaci iz API-ja:", data);

        const temperatura = data.current_weather.temperature;
        document.getElementById('temp').innerText = temperatura;

    } catch (error) {
      
        console.log("Greška kod očitavanja temperature: ", error);
        document.getElementById('temp').innerText = "Greška";
    }
}


document.getElementById('btn-provjera').addEventListener('click', dohvatiVrijeme);
