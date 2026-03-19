let response = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ message: prompt })
});

let data = await response.json();
let aiReply = data.choices[0].message.content;}
let mode = "chat";

function setMode(selectedMode) {
    mode = selectedMode;
    document.getElementById("chatBox").innerHTML = "";
}

async function sendMessage() {
    let inputField = document.getElementById("input");
    let input = inputField.value;
    let chatBox = document.getElementById("chatBox");

    if (!input) return;

    chatBox.innerHTML += `<p class="user"><b>You:</b> ${input}</p>`;

    let prompt = "";

    if (mode === "chat") {
        prompt = input;
    }
    else if (mode === "script") {
        prompt = "Write a YouTube script about: " + input;
    }
    else if (mode === "game") {
        prompt = "Give Free Fire pro tips for: " + input;
    }

    chatBox.innerHTML += `<p class="ai"><b>AI:</b> Thinking...</p>`;

    try {
        let response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: prompt })
        });

        let data = await response.json();
        let aiReply = data.choices[0].message.content;

        // Replace "Thinking..." with real reply
        chatBox.lastChild.innerHTML = `<b>AI:</b> ${aiReply}`;

    } catch (error) {
        chatBox.lastChild.innerHTML = `<b>AI:</b> Error connecting to server`;
    }

    inputField.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}