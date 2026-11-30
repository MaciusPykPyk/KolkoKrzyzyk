$(function() {

    let plansza = ["", "", "", "", "", "", "", "", ""];

    let aktualnyGracz = "X";

    let rozpoczynajacyGracz = "X";

    pokazTure();
    
    $(".pole").on("click", function() {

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


        if (aktualnyGracz === "X") {
            aktualnyGracz = "O";
        } else {
            aktualnyGracz = "X";
        }

        pokazTure();
    });

    function pokazTure() {

        $("#komunikat").text(
            "Ruch gracza: " + aktualnyGracz
        );

    }
});
