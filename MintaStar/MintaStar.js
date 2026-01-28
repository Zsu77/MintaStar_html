
let quotes = new Array();
quotes[0] = "Szeretem a szemedet, mint Winehaus a szereket!";
quotes[1] = "Az élet szép, de szeretem. Kár lett volna diszidálni!";
quotes[2] = "A pizza egy olyan üzemanyag, ami olcsó!";
quotes[3] = "Ich habe eine Banane, und die Banane ist Gelb!";
quotes[4] = "Porsche, Szerelem, Száguldás!";
quotes[5] = "Az álmaid határozzák meg, milyen messzire jutsz!";
quotes[6] = "A csillagok között a helyem, és oda tartok!";
quotes[7] = "Amikor fényes vagy, nincs szükséged mások árnyékára!";

function quote(){
    quotenum = Math.floor(Math.random() *9);
    document.getElementById("quoteholder").innerText = quotes[quotenum];
}

mintaStar = new Object();
mintaStar.favoriteColor = "kék";
mintaStar.hobby = "zongorázás";
mintaStar.birthPlace = "CSillagváros";
mintaStar.name = "Amara Star";

function getAmaraAttributes(){
    var list = document.getElementById("amara-list-group");
    document.getElementById("hobbi").innerText += mintaStar.hobby;
    document.getElementById("favorite-color").innerText += mintaStar.favoriteColor;
}