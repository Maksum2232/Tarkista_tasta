// Словник слів і відповідних картинок
const dictionary = {
    run: "images/bla.png",
    eat: "images/eat.png",
    sleep: "images/Yuri.png ",
    aavistus: "images/aavistus.png",
    ahdistaa: "images/ahdistaa.png",
    ahdistua: "images/ahdistua.png",
    ahkera: "images/ahkera.png",
    ahdistunut: "images/ahdistunut.png",
    ahkera: "images/ahkera.png",
    aihe: "images/aihe.png",
    aiheuttaa: "images/aiheuttaa.png",
    aiheutua: "images/aiheutua.png",
    aika: "images/aika.png",
    aikoa: "images/aikoa.png",
    aikomus: "images/aikomus.png",
    ajatella: "images/ajatella.png",
    ajatus: "images/ajatus.png",
    alapuolella: "images/alapuolella.png",
    alapuolelta: "images/alapuolella.png",
    alapuolelle: "images/alapuolella.png",
    alentaa: "images/alentaa.png", // ASETTUA ON 2 KUVAT!!!!!!!!!!!!
    alentua: "images/alentua.png",
    alitse: "images/alitse.png",
    alistaa: "images/alistaa.png",
    alistua: "images/alistua.png",
    alkaa: "images/alkaa.png",
    alkaen: "images/alkaen.png",
    alla: "images/alla.png",
    alta: "images/alla.png",
    alle: "images/alla.png",
    allerginen: "images/allerginen.png",
    aloittaa: "images/aloittaa.png",
    altistaa: "images/altistaa.png",
    altistua: "images/altistua.png",
    alussa: "images/alussa.png",
    alusta: "images/alussa.png",
    alkuun: "images/alussa.png",
    ankara: "images/ankara.png",
    anoa: "images/anoa.png",
    antaa: "images/antaa.png",
    antelias: "images/antelias.png",
    apu: "images/apu.png",
    apuraha: "images/apuraha.png",
    arka: "images/arka.png",
    arvoinen: "images/arvoinen.png",
    arvostaa: "images/arvostaa.png",
    arvostelu: "images/arvostelu.png",
    asenne: "images/asenne.png",
    asennoitua: "images/asennoitua.png",
    asentaa: "images/asentaa.png",
    asettaa: "images/asettaa.png",
    asettua: "images/asettua.png",
    asti: "images/asti.png",
    astua: "images/astua.png",
    asua: "images/asua.png",
    auttaa: "images/auttaa.png",
    avoin: "images/avoin.png",
    avomielinen: "images/avomielinen.png",
    avulla: "images/avulla.png",
    avustaa: "images/avustaa.png",
        

    






    
};

const input = document.getElementById("searchInput");
const button = document.getElementById("searchButton");
const resultContainer = document.getElementById("result");

const showResult = () => {
    const word = input.value.toLowerCase().trim();

    if(dictionary[word]){
        resultContainer.innerHTML = `<img src="${dictionary[word]}" alt="${word}" class="result-img">`;
    }
     else {
        resultContainer.innerHTML = `<p>Такого слова не існує ;(</p>`;

    }
};

// Натискання кнопки
button.addEventListener("click", showResult);

// Натискання Enter у полі вводу
input.addEventListener("keypress", (event) => {
    if(event.key === "Enter"){   // перевіряємо, чи натиснуто Enter
        showResult();            // викликаємо ту ж функцію, що й для кнопки
    }
});


