function addMessage(text, sender) {
    const chatbox = document.getElementById("chatbox");
    const msg = document.createElement("div");
    msg.className = sender;
    msg.innerText = text;
    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const userText = input.value.trim();
    if (userText === "") return;

    addMessage("You: " + userText, "user");
    input.value = "";

    setTimeout(() => {
        const reply = astroBrain(userText);
        addMessage("Astro: " + reply, "bot");
    }, 500);
}

function astroBrain(question) {
    question = question.toLowerCase();

    if (question.includes("mercury"))
        return "Mercury is the closest planet to the Sun and has extreme temperature swings.";

    if (question.includes("venus"))
        return "Venus is covered in thick clouds and is the hottest planet in the solar system.";

    if (question.includes("earth"))
        return "Earth is the only known planet with life and liquid water on its surface.";

    if (question.includes("mars"))
        return "Mars is a cold desert world and home to Olympus Mons, the largest volcano.";

    if (question.includes("jupiter"))
        return "Jupiter is the largest planet and has a massive storm called the Great Red Spot.";

    if (question.includes("saturn"))
        return "Saturn is famous for its beautiful rings made of ice and rock.";

    if (question.includes("uranus"))
        return "Uranus rotates on its side, making its seasons extremely unusual.";

    if (question.includes("neptune"))
        return "Neptune is the windiest planet, with storms faster than 1,000 mph.";

    if (question.includes("pluto"))
        return "Pluto is a dwarf planet in the Kuiper Belt with a heart-shaped glacier.";

    return "I’m Astro! Ask me about any planet or space topic.";
}