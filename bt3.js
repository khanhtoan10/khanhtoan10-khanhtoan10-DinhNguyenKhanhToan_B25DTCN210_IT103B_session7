let players = [];

let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

function printTeamRoster() {
    console.log("===== DANH SÁCH ĐỘI BÓNG =====");

    for (let i = 0; i < players.length; i++) {

        let parts = players[i].split("-");

        let id = parts[0];
        let name = parts[1];
        let position = parts[2];

        console.log((i + 1) + ". Mã: " + id +
                    " | Tên: " + name +
                    " | Vị trí: " + position);
    }
}

function pushPlayer(id, name, position) {

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        if (parts[0] === id) {
            return false;
        }
    }

    let newPlayer = id + "-" + name + "-" + position;

    players.push(newPlayer);
    return true;
}

let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

while (isNaN(n) || n <= 0) {
    n = parseInt(prompt("Vui lòng nhập số nguyên dương:"));
}

for (let i = 0; i < n; i++) {

    let id = prompt("Nhập mã cầu thủ thứ " + (i + 1) + ":");

    let name = prompt("Nhập tên cầu thủ:");

    while (name.trim() === "") {
        name = prompt("Tên không được để trống. Nhập lại:");
    }

    let posChoice = parseInt(prompt(
        "Chọn vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"
    ));

    while (isNaN(posChoice) || posChoice < 1 || posChoice > 4) {
        posChoice = parseInt(prompt("Chọn lại (1-4):"));
    }

    let position = positions[posChoice - 1];

    let result = pushPlayer(id, name, position);

    if (!result) {
        alert("Mã cầu thủ đã tồn tại! Nhập lại.");
        i--;
    }
}

printTeamRoster();