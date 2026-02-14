let selectedPlayer = null;

function selectPlayer(num){

    const p1 = document.getElementById("p1");
    const p2 = document.getElementById("p2");

    // kalau klik player yang sudah dipilih → unselect
    if(selectedPlayer === num){
        selectedPlayer = null;
        p1.classList.remove("selected");
        p2.classList.remove("selected");
        document.getElementById("nextBtn").disabled = true;
        return;
    }

    // reset dulu
    p1.classList.remove("selected");
    p2.classList.remove("selected");

    // set baru
    selectedPlayer = num;

    if(num === 1){
        p1.classList.add("selected");
        localStorage.setItem("player", "Cat");
    }

    if(num === 2){
        p2.classList.add("selected");
        localStorage.setItem("player", "Bunny");
    }

    document.getElementById("nextBtn").disabled = false;
}

function startGame(){
    if(selectedPlayer === null){
        return;
    }

    window.location.href = "pick.html";
}
