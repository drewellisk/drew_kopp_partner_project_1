const randomButton = document.getElementById("randomButton");

const articlesArray = ["tie.html", "plane.html", "html-tutorial.html"];

randomButton.addEventListener("click", randomArticle);

function randomArticle() {
    const currentPage = window.location.pathname.split("/").pop();

    console.log(currentPage)

    let randomArticleElement = articlesArray[Math.floor(Math.random() * articlesArray.length)];

    while (currentPage == randomArticleElement) {
        randomArticleElement = articlesArray[Math.floor(Math.random() * articlesArray.length)];
    }

    window.open(randomArticleElement, "_self");
}