function addUser() {
    var player1_name = document.getElementById("player1_name_input").value.trim();
    var player2_name = document.getElementById("player2_name_input").value.trim();

    if (player1_name == "") {
        player1_name = "Player 1";
    }
    if (player2_name == "") {
        player2_name = "Player 2";
    }

    localStorage.setItem("player1_name", player1_name);
    localStorage.setItem("player2_name", player2_name);
    window.location = "game_page.html";
}
