const URL = "https://www.thecolorapi.com/scheme"

const seedColor = document.querySelector("#seed-color")
const colorSchemeMode = document.querySelector("#color-scheme-mode")
const getSchemeBtn = document.querySelector("#get-scheme")
const main = document.querySelector("main")
const footer = document.querySelector("footer")
const colorCopy = document.querySelectorAll(".color-copy")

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
            colorBoxes += `<div class="color" id="${color.hex.value}" style="background-color: ${color.hex.value};"></div>`
            hexLabels += `<div class="hex" id="${color.hex.value}">${color.hex.value}</div>`
        })

        main.innerHTML = colorBoxes
        footer.innerHTML = hexLabels

    } catch (err) {
        console.error(err.message)
    }
}

function copyHexColor(e) {
    navigator.clipboard.writeText(e.target.id).then(() => {
        alert(`Copied ${e.target.id}`)
    }).catch(err => {
        console.log(`Could not copy HEX ${e.target.id} : ${err}`)
    })
}

colorCopy.forEach(element => {
    element.addEventListener("click", copyHexColor)
})