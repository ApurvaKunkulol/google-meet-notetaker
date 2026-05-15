const notesArea = document.getElementById("notes");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

function loadNotes() {
  chrome.storage.local.get(["meetNotes"], (result) => {
    notesArea.value = result.meetNotes || "";
  });
}

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(notesArea.value);
  alert("Notes copied!");
});

clearBtn.addEventListener("click", () => {
  chrome.storage.local.set({ meetNotes: "" }, () => {
    notesArea.value = "";
  });
});

loadNotes();

setInterval(loadNotes, 2000);