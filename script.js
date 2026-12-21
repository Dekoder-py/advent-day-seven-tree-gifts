const firebaseConfig = {
  apiKey: "AIzaSyB75-YGUK63qV6S7GsrO-chemnwAwA5RGQ",
  authDomain: "advent-seven-tree-site.firebaseapp.com",
  databaseURL: "https://advent-seven-tree-site-default-rtdb.firebaseio.com",
  projectId: "advent-seven-tree-site",
  storageBucket: "advent-seven-tree-site.firebasestorage.app",
  messagingSenderId: "594351461500",
  appId: "1:594351461500:web:9148bb9067482b58f8e5f9"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
  const image = document.createElement("img");
  image.src = gift.picture;
  image.className = "gift";
  image.style.left = gift.x + "%";
  image.style.top = gift.y + "%";

  image.addEventListener("click", function () {
    readGift.src = gift.picture;
    readMessage.textContent = gift.message;
    readName.textContent = "From " + gift.name;
    readBox.showModal();
  });

  tree.appendChild(image);

  giftCount += 1;
  count.textContent = giftCount + " messages!";
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
  placing = true;
  tree.classList.add("placing");
  hint.hidden = false;
  hangButton.hidden = true;
  cancelButton.hidden = false;
});

function stopPlacing() {
  placing = false;
  tree.classList.remove("placing");
  hint.hidden = true;
  hangButton.hidden = false;
  cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
  if (!placing) return;

  const box = tree.getBoundingClientRect();
  tapX = Math.round((event.clientX - box.left) / box.width * 100);
  tapY = Math.round((event.clientY - box.top) / box.width * 100);

  stopPlacing();
  writeBox.showModal();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const picture = form.querySelector("input[name='gift]:checked").value;

  notebook.push({
    name: nameInput.value.trim(),
    message: messageInput.value.trim(),
    picture: picture,
    x: tapX,
    y: tapY
  });

  messageInput.value = "";
  writeBox.close();
});

formCancel.addEventListener("click", function () {
  writeBox.close();
});

closeButton.addEventListener("click", function () {
  readBox.close();
});
