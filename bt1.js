var playerIds = [];
var playerPositions = [];

var positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

var n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

while (isNaN(n) || n <= 0) {
    n = parseInt(prompt("Vui lòng nhập số nguyên dương:"));
}

for (var i = 0; i < n; i++) {

    var id;
    do {
        id = prompt("Nhập mã cầu thủ thứ " + (i + 1) + ":");
        if (playerIds.includes(id)) {
            alert("Mã đã tồn tại! Nhập lại.");
        }
    } while (playerIds.includes(id));

    playerIds.push(id);

    var posChoice = parseInt(prompt(
        "Chọn vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"
    ));

    while (isNaN(posChoice) || posChoice < 1 || posChoice > 4) {
        posChoice = parseInt(prompt("Chọn lại (1-4):"));
    }

    playerPositions.push(positions[posChoice - 1]);
}

function printTeamRoster() {
    console.log("Đội bóng hiện tại (" + playerIds.length + " cầu thủ):");
    for (var i = 0; i < playerIds.length; i++) {
        console.log((i + 1) + ". " + playerIds[i] + " - " + playerPositions[i]);
    }
}

function findPlayersByPosition(position) {
    var indexes = [];

    for (var i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i);
        }
    }

    return indexes;
}

printTeamRoster();

var searchChoice = parseInt(prompt(
    "Nhập vị trí cần đếm (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"
));

while (isNaN(searchChoice) || searchChoice < 1 || searchChoice > 4) {
    searchChoice = parseInt(prompt("Chọn lại (1-4):"));
}

var searchPosition = positions[searchChoice - 1];
var result = findPlayersByPosition(searchPosition);

console.log("Số cầu thủ ở vị trí " + searchPosition + ": " + result.length);
console.log("Các chỉ số cầu thủ ở vị trí " + searchPosition + ": " + result.join(", "));