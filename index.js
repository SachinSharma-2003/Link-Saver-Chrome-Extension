let myLeads = JSON.parse(localStorage.getItem("myLeads")) || [];
const inputEl = document.getElementById("input-el");
const titleEl = document.getElementById("title-el");
const inputBtn = document.getElementById("input-btn");
const ulEl = document.getElementById("ul-el");
const deleteBtn = document.getElementById("delete-btn");
const tabBtn = document.getElementById("tab-btn");
const searchEl = document.getElementById("search-el");
const themeToggle = document.getElementById("theme-toggle");

function saveLeads() {
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
}

function renderLeads(filteredLeads = myLeads) {
    ulEl.innerHTML = "";

    filteredLeads.forEach((lead, index) => {
        const li = document.createElement("li");
        li.className = "link-card";

        const infoDiv = document.createElement("div");
        infoDiv.className = "link-info";

        const title = document.createElement("strong");
        title.textContent = lead.title || "Untitled";

        const link = document.createElement("a");
        link.href = lead.url;
        link.target = "_blank";
        link.textContent = lead.url;

        infoDiv.append(title, link);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "link-actions";

        // COPY BUTTON
        const copyBtn = document.createElement("button");
        copyBtn.title = "Copy";
        copyBtn.textContent = "📋";
        copyBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(lead.url);
            alert("Link copied to clipboard!");
        });

        // EDIT BUTTON
        const editBtn = document.createElement("button");
        editBtn.title = "Edit";
        editBtn.textContent = "✏️";
        editBtn.addEventListener("click", () => {
            const newUrl = prompt("Edit the URL:", lead.url);
            const newTitle = prompt("Edit the Title:", lead.title || "");
            if (newUrl) {
                myLeads[index] = { title: newTitle, url: newUrl };
                saveLeads();
                renderLeads();
            }
        });

        // DELETE BUTTON
        const delBtn = document.createElement("button");
        delBtn.title = "Delete";
        delBtn.textContent = "🗑️";
        delBtn.addEventListener("click", () => {
            myLeads.splice(index, 1);
            saveLeads();
            renderLeads();
        });

        actionsDiv.append(copyBtn, editBtn, delBtn);
        li.append(infoDiv, actionsDiv);
        ulEl.appendChild(li);
    });
}

// Save manually entered link
inputBtn.addEventListener("click", () => {
    const url = inputEl.value.trim();
    if (url) {
        myLeads.push({ title: titleEl.value.trim(), url });
        saveLeads();
        renderLeads();
        inputEl.value = "";
        titleEl.value = "";
    }
});

// Save current tab link
tabBtn.addEventListener("click", () => {
    if (typeof chrome !== "undefined" && chrome.tabs) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            myLeads.push({ title: tabs[0].title, url: tabs[0].url });
            saveLeads();
            renderLeads();
        });
    } else {
        alert("Save Tab works only inside Chrome extension.");
    }
});

// Delete all
deleteBtn.addEventListener("click", () => {
    if (confirm("Delete all saved links?")) {
        myLeads = [];
        saveLeads();
        renderLeads();
    }
});

// Search filter
searchEl.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = myLeads.filter(
        (lead) =>
            lead.url.toLowerCase().includes(term) ||
            (lead.title && lead.title.toLowerCase().includes(term))
    );
    renderLeads(filtered);
});

// Theme toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
});

// Load saved theme on startup
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

renderLeads();

