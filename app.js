const button = document.querySelector("#click")

const page = document.querySelector("body")

function darkmode(){
    page.classList.toggle('shadow')
}
 button.addEventListener("click", darkmode)
