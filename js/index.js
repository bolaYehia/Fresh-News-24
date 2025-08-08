//*HTML Elements
var containerNews = document.querySelector(".containerNews")
var links = document.querySelectorAll("ul a")
//^app variables

var currentCategory;
//~ function
 async function getNews(category){
        const proxy = "https://cors-anywhere.herokuapp.com/";

var response = await fetch(`${proxy}https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=13a79692cacc49b1bedeb15309f4d893
    `)
    var data = await response.json()
    console.log(data);
displayData(data.articles)


}
function displayData(arr) {
    containerNews.innerHTML = "";
    for (let i = 0; i < arr.length; i++) {
        containerNews.innerHTML += `
      <article class="col-md-4 d-flex p-2 ">
      <div class="card  shadow w-100 d-flex flex-column h-100">
          <img src="${arr[i].urlToImage || 'https://tse3.mm.bing.net/th/id/OIP.uF4xhcEH4QKRB9cX8sMSeAHaFA?pid=Api&P=0&h=220'}" class="card-img-top" alt="">
          <div class="card-body d-flex flex-column">
          <h5 class="card-title">${arr[i].title || 'No title available'}</h5>
          <p class="card-text flex-grow-1">${arr[i].description || 'No description available'}</p>
          <a href="${arr[i].url}" target="_blank" class="btn btn-danger mt-auto">Read More</a>
          </div>
          </div>
          </article>
          `;
        }
    }
    
//! events

for(i=0;i<links.length;i++){
    links[i].addEventListener("click",function(e){
        var active = document.querySelector(".active")
        active.classList.remove("active");
        e.target.classList.add("active");
        currentCategory = e.target.getAttribute("data-category") 
        getNews(currentCategory) ;
        
        
    })
}
getNews("business");
