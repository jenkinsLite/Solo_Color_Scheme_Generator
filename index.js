const URL = "https://www.thecolorapi.com/scheme"

const seedColor = document.querySelector("#seed-color")
const colorSchemeMode = document.querySelector("#color-scheme-mode")
const getSchemeBtn = document.querySelector("#get-scheme")
const main = document.querySelector("main")
const footer = document.querySelector("footer")

getSchemeBtn.addEventListener("click", () => {
    const url = `${URL}?hex=${seedColor.value.slice(1)}&mode=${colorSchemeMode.value}`
    getScheme(url)
})

async function getScheme(url) {

    let colorBoxes = ""
    let hexLabels = ""

    try {
        const res = await fetch(url)
        if(!res.ok) {
            throw new Error(`Response status: ${res.status}`)
        }

        const result = await res.json()
        result.colors.forEach(color => {
            colorBoxes += `<div class="color" style="background-color: ${color.hex.value};"></div>`
            hexLabels += `<div class="hex">${color.hex.clean}</div>`
        })

        main.innerHTML = colorBoxes
        footer.innerHTML = hexLabels

    } catch (err) {
        console.error(err.message)
    }
}