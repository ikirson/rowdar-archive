const msg_pubnub = new PubNub({
    publishKey: 'pub-c-d74e9373-363d-4e45-bd09-11494127ecba',
    subscribeKey: 'sub-c-ff6bde46-4074-4994-a07f-465a219a354a',
    uuid: 'web-tracker'
});

const SPLIT_STRING = "~%|/~*;";

function selectBoat() {
    document.getElementById("message_container").style.display = "flex";
    const text = document.getElementById("messageInput").value;

    document.getElementById("finalTextBox").innerHTML = "\""+text+"\"";
}

function publish(message, channel) {
    msg_pubnub.publish({
        channel: channel,
        message: { text: message }
    }, function(status, response) {
        if (status.error) {
            console.log("Error publishing: " + status.message);
        } else {
            console.log("Message sent: " + message);
        }
    });
}

function confirmationMessage() {
    const messageElement = document.getElementById("sentContainer");
    
    const delay = ms => new Promise(res => setTimeout(res, ms));
    const displayMsg = async () => {
        messageElement.style.transition = "0s";
        messageElement.style.opacity = "100%";
        await delay(2000);
        messageElement.style.transition = "0.5s";
        messageElement.style.opacity = "0%";
    };
    displayMsg();
}

function sendMessage() {
    var selectedBoats = [];
    for (let i = 0; i<BOATS; i++) {
        if (document.getElementById("boat"+(i+1)).checked === true)
            selectedBoats.push(i+1)
    }
    const text = document.getElementById("messageInput").value;
    var message = "";
    selectedBoats.forEach((boat) => {
        message += boat+",";
    });
    message += SPLIT_STRING+text;
    publish(message, "messages");
    
    document.getElementById("messageInput").value = "";
    var sendButton = document.getElementById("sendButton")
    sendButton.style.pointerEvents = "none";
    sendButton.style.opacity = "50%";

    confirmationMessage();
}

button = document.getElementById("sendButton");
button.onclick = selectBoat
