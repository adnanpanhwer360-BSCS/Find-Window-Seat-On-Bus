// Window Seat Finder: simple math
//
// Seats are numbered row by row, from left to right:
//   2+2 bus:  1 2 | 3 4      -> window seats: 1, 4, 5, 8, 9 ...
//   2+1 bus:  1 2 | 3        -> window seats: 1, 3, 4, 6 ...
//   2+3 bus:  1 2 | 3 4 5    -> window seats: 1, 5, 6, 10 ...
//
// Rule: if  seat % perRow == 1  -> left window (door side)
//       if  seat % perRow == 0  -> right window

const layoutEl = document.getElementById("layout");
const totalEl  = document.getElementById("total");
const seatEl   = document.getElementById("seat");
const resultEl = document.getElementById("result");
const listEl   = document.getElementById("list");

function windowSide(seat, perRow) {
  const r = seat % perRow;
  if (r === 1) return "left";
  if (r === 0) return "right";
  return null; // middle or aisle seat
}

function update() {
  const perRow = Number(layoutEl.value);
  const total  = Number(totalEl.value);
  const seat   = Number(seatEl.value);

  // list of all window seats
  listEl.innerHTML = "";
  for (let s = 1; s <= total; s++) {
    const side = windowSide(s, perRow);
    if (side) {
      const box = document.createElement("span");
      box.textContent = s;
      box.className = side + (s === seat ? " mine" : "");
      listEl.appendChild(box);
    }
  }

  // check the user's seat
  resultEl.className = "result";
  if (!seatEl.value) {
    resultEl.textContent = "Enter your seat number to check.";
  } else if (seat < 1 || seat > total) {
    resultEl.className = "result err";
    resultEl.textContent = `Seat must be between 1 and ${total}.`;
  } else {
    const side = windowSide(seat, perRow);
    const row  = Math.ceil(seat / perRow);
    if (side) {
      resultEl.className = "result yes";
      resultEl.textContent = `✅ Seat ${seat} is a WINDOW seat (${side} side, row ${row})`;
    } else {
      // nearest window seat in the same row
      const left  = (row - 1) * perRow + 1;
      const right = Math.min(row * perRow, total);
      resultEl.className = "result no";
      resultEl.textContent = `❌ Seat ${seat} is not a window seat. Try ${left} or ${right} (row ${row}).`;
    }
  }
}

layoutEl.addEventListener("change", update);
totalEl.addEventListener("input", update);
seatEl.addEventListener("input", update);
update();
