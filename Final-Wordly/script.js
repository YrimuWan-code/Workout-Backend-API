// Global variable to keep track of the word currently displayed
let currentWord = "";

// Initialize app: setup event listeners
const init = () => {
    loadSaved(); // Render saved words immediately on load
    
    // Listen for form submission
    document.getElementById("word-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const word = document.getElementById("input").value.trim();
        if (word) fetchWord(word);
    });

    // Save word button listener
    document.getElementById("save-btn").addEventListener("click", saveWord);
    
    // Click event delegation: If a user clicks a saved word, look it up again
    document.getElementById("saved-list").addEventListener("click", (e) => {
        if (e.target.tagName === "LI") fetchWord(e.target.textContent);
    });
};

// API fetching logic
const fetchWord = async (word) => {
    currentWord = word.toLowerCase();
    hideElements(); // Clean UI before showing new data

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!response.ok) throw new Error("Word not found.");

        const data = await response.json();
        const entry = data[0];
        const meaning = entry.meanings[0];
        
        // Extract data fields
        const def = meaning.definitions[0]?.definition;
        const synonyms = meaning.synonyms || []; // Array of synonyms
        const audio = entry.phonetics.find((p) => p.audio)?.audio; // Find first valid audio

        // Pass all data to the display function
        showResults(entry.word, meaning.partOfSpeech, def, synonyms, audio);
        document.getElementById("save-btn").style.display = "block";
    } catch (error) {
        showError(error.message);
    }
};

// UI rendering function
const showResults = (word, pos, definition, synonyms, audioUrl) => {
    const results = document.getElementById("results");
    
    // Build audio button html only if URL exists
    const audioHtml = audioUrl ? `<button class="audio-btn" onclick="new Audio('${audioUrl}').play()">🔊 Play Pronunciation</button>` : "";
    
    // Build synonyms list html only if they exist
    const synonymsHtml = synonyms.length > 0 
        ? `<div class="synonyms"><span>Synonyms:</span> ${synonyms.slice(0, 5).join(", ")}</div>` 
        : "";

    // Insert dynamic HTML into the results div
    results.innerHTML = `
        <h2>${word}</h2>
        <div class="pos">Part of Speech: ${pos}</div>
        ${audioHtml}
        <div class="definition">${definition}</div>
        ${synonymsHtml}
    `;
    results.style.display = "block";
};

// Error handling
const showError = (msg) => {
    const err = document.getElementById("error");
    err.textContent = msg;
    err.style.display = "block";
};

// UI reset function
const hideElements = () => {
    document.getElementById("error").style.display = "none";
    document.getElementById("results").style.display = "none";
    document.getElementById("save-btn").style.display = "none";
};

// LocalStorage logic
const saveWord = () => {
    let saved = JSON.parse(localStorage.getItem("savedWords") || "[]");
    if (!saved.includes(currentWord)) {
        saved.unshift(currentWord); // Add new to start
        localStorage.setItem("savedWords", JSON.stringify(saved.slice(0, 100))); // Limit to 100
        loadSaved();
    }
};

// Refresh the saved words list in the UI
const loadSaved = () => {
    const saved = JSON.parse(localStorage.getItem("savedWords") || "[]");
    document.getElementById("saved-list").innerHTML = saved.map(w => `<li>${w}</li>`).join("");
};

// Run init function when DOM content is ready
document.addEventListener("DOMContentLoaded", init);