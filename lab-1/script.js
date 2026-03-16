document.getElementById("loadBtn").addEventListener("click", loadData);

function loadData() {

    const container = document.getElementById("cards-container");
    container.innerHTML = "<p>Loading latest news...</p>";

    fetch("https://api.spaceflightnewsapi.net/v4/articles/?limit=6")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(function(data) {
            renderData(data.results);  // Important: data is inside 'results'
        })
        .catch(function(error) {
            container.innerHTML = "<p>Failed to load data.</p>";
            console.error(error);
        });
}

function renderData(articles) {

    const container = document.getElementById("cards-container");
    container.innerHTML = "";

    articles.forEach(function(article) {

        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = article.title;

        const summary = document.createElement("p");
        summary.textContent = article.summary;

        const date = document.createElement("small");
        date.textContent = "Published: " + new Date(article.published_at).toDateString();

        card.appendChild(title);
        card.appendChild(summary);
        card.appendChild(date);

        container.appendChild(card);
    });
}