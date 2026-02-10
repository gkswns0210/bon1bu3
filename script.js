const rules = {
  4: { d: 3, p: 1 },
  8: { d: 6, p: 2 },
  16:{ d:12, p: 4 }
};

function generate() {
  const size = Number(document.getElementById("size").value);
  const input = document.getElementById("partyInput").value.trim();
  const chars = [...input];

  if (chars.length !== size) {
    alert("인원 수가 맞지 않습니다.");
    return;
  }

  const d = chars.filter(c => c === "ㄷ").length;
  const p = chars.filter(c => c === "ㅍ").length;
  const rule = rules[size];

  if (d !== rule.d || p !== rule.p) {
    alert(`딜 ${rule.d} / 폿 ${rule.p} 조건이 맞지 않습니다.`);
    return;
  }

  let result = "";
  let baseParty = [...chars];

  for (let r = 0; r < size; r++) {
    for (let b = 0; b < size; b++) {
      const party = [...baseParty];
      party[b] = `(본)${party[b]}`;
      result += `${r + 1}-${b + 1} ${party.join("")}\n`;
    }
    baseParty.push(baseParty.shift());
  }

  document.getElementById("result").textContent = result;
}

function copyResult() {
  navigator.clipboard.writeText(
    document.getElementById("result").textContent
  );
  alert("복사 완료!");
}

function randomParty() {
  const names = ["본1부3출발", "빠른버스", "노사사", "숙련팟"];
  document.getElementById("randomResult").textContent =
    "파티명: " + names[Math.floor(Math.random() * names.length)];
}

function randomPassword() {
  document.getElementById("randomResult").textContent +=
    " / 비번: " + Math.floor(1000 + Math.random() * 9000);
}
