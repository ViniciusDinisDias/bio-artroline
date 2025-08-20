console.log("cade");
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("nav ul li a");
  const currentPage = window.location.pathname.split("/").pop(); 
  // pega só o nome do arquivo, ex: "curiosos.html"
console.log("Links encontrados:", links);
  links.forEach(link => {
    if (link.getAttribute("href").includes(currentPage)) {
        link.classList.add("active");
}
  });
});
