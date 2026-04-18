const express = require('express'); 
const path = require('path');
const app = express();
const PORT = 3000;

// 1. API RUTA - za testiranje u postmenu (localhost:3000/info-pula)
app.get('/info-pula', (req, res) => {
    res.json({
        grad: "Pula",
        drzava: "Hrvatska",
        opis: "Projekt: Šetajmo Pulom - API i Express test"
    });
});

// 2. STATIČKE DATOTEKE - Da bi tvoja stranica (index.html, java.js) radila
app.use(express.static(__dirname));

app.listen(PORT, () => {
    console.log(`Server pokrenut na http://localhost:${PORT}`);
    console.log(`Za Postman test otvori: http://localhost:${PORT}/info-pula`);
});