document.querySelector("#chat-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.querySelector("#chat-form input");
    const message = input.value.trim();

    if (message) {
        addMessage("user", message);
        input.value = "";

        setTimeout(() => {
            addMessage("assistant", "Laissez-moi lire votre avenir... 🔮");

            setTimeout(() => {
                const responses = [
                    "Je vois une grande réussite dans votre avenir ! 🌟",
                    "Un voyage passionnant vous attend bientôt. ✈️",
                    "Vous allez rencontrer quelqu'un de spécial très bientôt. 💖",
                    "Votre avenir est rempli de bonheur et de prospérité. 🌈",
                    "Je vois des défis à venir, mais vous les surmonterez avec brio ! 💪"
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage("assistant", randomResponse);
            }, 2000);
        }, 500);
    }
});

const addMessage = (sender, text, isError = false) => {
    const chatBox = document.querySelector("#chat-box");

    if (chatBox) {
        const lineElem = document.createElement("div");
        lineElem.classList.add("line", sender);
        const messageElem = document.createElement("div");
        messageElem.classList.add("message");
        messageElem.textContent = text.trim();

        if (isError) {
            messageElem.style.color = "red";
        }

        chatBox.appendChild(lineElem);
        lineElem.appendChild(messageElem);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};

window.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector("#background-video")) {
        document.querySelector("#background-video").playbackRate = 0.5;
    }
    addMessage("assistant", "Bienvenue dans l'oracle, posez votre question et laissez-moi lire votre avenir. 🔮");
});