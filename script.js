let key = "fdc5d565f2ed49afbe7fc4db8e39ae3c";   
let url = "https://newsapi.org/v2/everything?q=tesla&language=es&sortBy=publishedAt&apiKey=fdc5d565f2ed49afbe7fc4db8e39ae3c";   
let mostrar_noticias = document.getElementById("noticias");
let botton = document.getElementById("btn-actualizar");

function cargarNoticias() {
    mostrar_noticias.innerHTML = "<p>Cargando noticias...</p>";      

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            let noticias = data.articles.slice(0, 5);

            mostrar_noticias.innerHTML = "";
            
            noticias.forEach(function(numero){
                let div = document.createElement("div");
                div.innerHTML = `<br>
                                <img style="max-width: 800px" src="${numero.urlToImage}"><br>
                                <h1>${numero.title}</h1>
                                <h2>${numero.description}</h2>
                                <h3><a href="${numero.url}" target="_blank">${numero.url}</a></h3>
                                `;
                mostrar_noticias.appendChild(div);
            });
        })
.catch(error => console.error(error));
}

botton.addEventListener("click", cargarNoticias);   

cargarNoticias();