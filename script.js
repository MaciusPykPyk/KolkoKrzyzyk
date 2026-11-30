$(function() {

    let plansza = ["", "", "", "", "", "", "", "", ""];

    let aktualnyGracz = "X";

    let imieX = "";
    let imieO = "";

    let rozpoczynajacyGracz = "X";

    let graTrwa = false;

    const kombinacjeWygranej = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ];

    let wygraneX = 0;
    let wygraneO = 0;
    let remisy = 0;
    
    $(".pole").on("click", function() {
        
        if (!graTrwa) {
            return;
        }

        let indeks = Number($(this).attr("data-index"));

        //zajetego pola nie mozna nadpisac
        if (plansza[indeks] !== "") {
            return;
        }

        plansza[indeks] = aktualnyGracz;

        $(this).text(aktualnyGracz);

        if (aktualnyGracz === "X") {
            $(this).addClass("x");
        } else {
            $(this).addClass("o");
        }

        if(sprawdzWygrana()) {
            zakonczGre();
            return;
        }

        //jesli nie ma pustych pól to remis
        if (!plansza.includes("")) {
            zakonczRemis();
            return;
        }

        if (aktualnyGracz === "X") {
            aktualnyGracz = "O";
        } else {
            aktualnyGracz = "X";
        }

        pokazTure();
    });

    function pokazTure() {

        let imie;

        if (aktualnyGracz === "X") {
            imie = imieX;
        } else {
            imie = imieO;
        }

        $("#komunikat").text(
            "Ruch gracza: " + imie + " (" + aktualnyGracz + ")"
        );

    }
    
    function sprawdzWygrana() {

        for (let i = 0; i < kombinacjeWygranej.length; i++) {

            let linia = kombinacjeWygranej[i];

            let pole1 = linia[0];
            let pole2 = linia[1];
            let pole3 = linia[2];

            if (
                plansza[pole1] !== "" &&
                plansza[pole1] === plansza[pole2] &&
                plansza[pole2] === plansza[pole3]
            ) {

                $(".pole").eq(pole1).addClass("wygrana");
                $(".pole").eq(pole2).addClass("wygrana");
                $(".pole").eq(pole3).addClass("wygrana");

                return true;
            }
        }

        return false;
    }

    $("#rozpocznij").on("click", function() {

        imieX = $("#imieX").val().trim();
        imieO = $("#imieO").val().trim();

        $("#blad").text("");

        if (imieX === "" || imieO === "") {
            $("#blad").text("Wpisz imiona obu graczy!");
            return;
        }

        $("#imieX").prop("disabled", true);
        $("#imieO").prop("disabled", true);
        $("#rozpocznij").prop("disabled", true);

        $("#nowaRunda").prop("disabled", true);
        $("#resetWynikow").prop("disabled", false);

        rozpocznijRunde();
    });

    function rozpocznijRunde() {

        plansza = ["", "", "", "", "", "", "", "", ""];

        aktualnyGracz = rozpoczynajacyGracz;

        graTrwa = true;

        $(".pole")
            .text("")
            .removeClass("x o wygrana");

        pokazTure();

         $("#nowaRunda").prop("disabled", true);
    }

    function zakonczGre() {

        graTrwa = false;

        let zwyciezca;

        if (aktualnyGracz === "X") {

            wygraneX++;
            zwyciezca = imieX;

        } else {

            wygraneO++;
            zwyciezca = imieO;

        }

        $("#komunikat").text("Wygrywa " + zwyciezca + "!");
        $("#nowaRunda").prop("disabled", false);

        aktualizujWyniki();
    }

    function zakonczRemis() {

        graTrwa = false;

        remisy++;

        $("#komunikat").text("Remis");
        $("#nowaRunda").prop("disabled", false);

        aktualizujWyniki();
    }

    function aktualizujWyniki() {

        $("#nazwaX").text(imieX + ": " + wygraneX);

        $("#nazwaO").text(imieO + ": " + wygraneO);

        $("#remisy").text("Remisy: " + remisy);

    }

    $("#nowaRunda").on("click", function() {

        if (rozpoczynajacyGracz === "X") {
            rozpoczynajacyGracz = "O";
        } else {
            rozpoczynajacyGracz = "X";
        }

        rozpocznijRunde();

    });

    $("#resetWynikow").on("click", function() {

        wygraneX = 0;
        wygraneO = 0;
        remisy = 0;

        aktualizujWyniki();

        rozpoczynajacyGracz = "X";

        rozpocznijRunde();

    });

});
