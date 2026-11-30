$(function() {

    let plansza = ["", "", "", "", "", "", "", "", ""];

    let aktualnyGracz = "X";

    let rozpoczynajacyGracz = "X";

    let graTrwa = true;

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


    pokazTure();
    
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
            $("#komunikat").text("Koniec - wygrał: " + aktualnyGracz);
            graTrwa = false;
            return;
        }

        //jesli nie ma pustych pól to remis
        if (!plansza.includes("")) {
            $("#komunikat").text("Remis");
            graTrwa = false;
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

        $("#komunikat").text(
            "Ruch gracza: " + aktualnyGracz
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
});
