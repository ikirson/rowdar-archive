const BOATS = 4;

const COLORS = [
    "189, 53, 53",
    "160, 189, 53",
    "53, 189, 98",
    "53, 148, 189",
    "135, 53, 189",
];

var colors = COLORS.slice();
var boats = [];

const container = document.getElementById("boats_container");

// Add all boats to front page
for (let i = 0; i<BOATS; i++) {
    if (colors.length===0) colors = COLORS.splice();
    color_index = Math.floor(Math.random()*colors.length);

    boats.push(colors[color_index]);

    let identifier = "";
    if (i>0) identifier += i;

    const boatDiv = document.createElement("div");
    boatDiv.className = "boat_control";
    boatDiv.innerHTML = `
        <section class="boat_container">
            <div class="boat_header">
                <h2 style="margin-right: 0.5rem; color: rgb(${colors[color_index]})">●</h2><h2 class="bold">Boat ${i+1}</h2>
            </div>
            <audio controls autoplay preload="metadata" class="audio">
                <source src="http://ec2-54-237-63-127.compute-1.amazonaws.com:8000/live${identifier}.mp3" type="audio/mpeg">
            </audio>
        </section>
    `;
    colors.splice(color_index, 1);
    container.appendChild(boatDiv);
}

// Make send button available only if there is text
var text = document.getElementById("messageInput");
function checkTextBox() {
    var sendButton = document.getElementById("sendButton")
    if (text.value.length > 0) {
        sendButton.style.pointerEvents = "initial";
        sendButton.style.opacity = "100%";
    }
    else {
        sendButton.style.pointerEvents = "none";
        sendButton.style.opacity = "50%";
    }
}
text.addEventListener("input", (event) => checkTextBox());

// Set select all behavior

const messageContainer = document.getElementById("message_container");

function checkAll() {
    let allOff = true;
    let allTrue = true;
    for (let j = 0; j<BOATS; j++) {
        if (document.getElementById("boat"+(j+1)).checked === true) 
            allOff = false;
        else allTrue = false;
    }
    let sendButton = document.getElementById("secondSendButton");
    if (allOff) sendButton.classList.add("hideButton");
    else sendButton.classList.remove("hideButton");

    if (allTrue) document.getElementById("select_all").checked = true;
}

// Add all boat options
for (let i = 0; i<boats.length; i++) {
    function setSelection(index) {
        let checkBox = document.getElementById("boat"+(index+1));
        if (checkBox.checked === true) {
            document.getElementById("select_all").checked = false;
        }
        checkBox.checked = !checkBox.checked;
    }
    const boatDiv = document.createElement("button");
    boatDiv.className = "boat_selector";
    boatDiv.innerHTML = `
        <input type="checkbox" class = "boat_checkbox" id="boat${i+1}" name="boat${i+1}" value="send">
        <h3 style="color: rgb(${boats[i]})">Boat ${i+1}</h3>
    `;
    boatDiv.onclick = function() {
        setSelection(i);
        checkAll();
    };
    messageContainer.insertBefore(boatDiv, messageContainer.childNodes[6+i]);
}

// Implement the select all boats function
function selectAll() {
    const checked = document.getElementById("select_all").checked;
    for (let i = 0; i<BOATS; i++) {
        document.getElementById("boat"+(i+1)).checked = checked;
    }
    checkAll();
}
const selectAllButton =  document.getElementById("select_all");
selectAllButton.checked = true;
selectAllButton.onclick = selectAll;
document.getElementById("select_all_container").onclick = function() {
    selectAllButton.checked = !selectAllButton.checked;
    selectAll();
};
selectAll();

// Add send button
const sendMsg = document.getElementById("secondSendButton");
sendMsg.onclick = function() {
    document.getElementById("message_container").style.display = "none"
    sendMessage()
}

// Add cancel button
const cancelMsg = document.getElementById("cancelButton");
cancelMsg.onclick = function() {
    document.getElementById("message_container").style.display = "none"
}