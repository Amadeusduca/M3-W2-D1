
const sectionCards = document.querySelector(".sec-cards .row")
const arrowRight = document.querySelector(".arrow-right")
const arrowLeft = document.querySelector(".arrow-left")
const btnGo = document.querySelector(".div-input button")
const homeSection = document.querySelector("#home")
const homeAncor = document.querySelector(".div-ancor a:nth-of-type(1)")
const main = document.querySelector(".main")
const input = document.querySelector(".div-input input")
const bandName = document.querySelectorAll(".card p:first-of-type")
const array = []
const contactAncor = document.querySelector(".div-ancor a:nth-of-type(2)")
const contactSection = document.querySelector("#contact")


arrowRight.addEventListener("click", () => {
    sectionCards.scrollBy({
        left: 1600,
        behavior: 'smooth'
    })
})


arrowLeft.addEventListener("click", () => {
    sectionCards.scrollBy({
        left: -1600,
        behavior: 'smooth'
    })
})

for (let i = 0; i < bandName.length; i++) {
    array.push(bandName[i].textContent.toLowerCase())
}

function searchBand() {
    const inptValue = input.value.toLowerCase()
    if(array.includes(inptValue)){
        console.log("incluso")
        sectionCards.classList.add("hidden")
    }
}
btnGo.addEventListener("click", () => {
    searchBand()
})

