const destination = document.getElementById("destination")
const normalname = document.getElementById("name")
const science = document.getElementById("smart-name")
const category = document.getElementById("category")
const exposition = document.getElementById("exposition")
const quantity = document.getElementById("quantity")
const price = document.getElementById("price")
const image = document.getElementById("image")
const submit = document.getElementById("submit-btn")
const cancel = document.getElementById("cancel-btn")
const add = document.getElementById("add-btn")
const form = document.getElementById("add-form")
const filtercategory = document.getElementById("filter-category")
const modifybtn = document.getElementById("modify")
const deletebtn = document.getElementById("delete")
const empty = document.getElementById("empty")
const reference = document.getElementById("reference")
const stock = document.getElementById("stock")
const value = document.getElementById("value")
const search = document.getElementById("search")
const tri = document.getElementById("tri")
const resetbtn = document.getElementById("resetbtn")
const namealrt = document.getElementById("name-alert")
const sciencealrt = document.getElementById("science-alert")
const quantityalrt = document.getElementById("quantity-alert")
const pricealrt = document.getElementById("price-alert")
const linkalrt = document.getElementById("link-alert")
const displaysection = document.getElementById("display-section")
const weather = document.getElementById("weather")
const city = document.getElementById("city")
const heat = document.getElementById("heat")
const wind = document.getElementById("wind")
const observation = document.getElementById("observation")
const errormsg = document.getElementById("error")

let plants = []
let categories = []
let expositions = []
let nameregex = /^[a-zA-ZÀ-ÿ ]{3,}$/
let numberregex = /^\d+(\.\d+)?$/
let linkregex = /^https?:\/\/.+/
let boolean = false
let modnum
let citychoice
let citystate

async function getAll() {
    try {
        const response = await fetch("data.json")
        const result = await response.json()
        return result.plants
    } catch (error) {
        throw (error)
    }
}

if (!localStorage.getItem("plants")) {
    const plantlist = await getAll()
    localStorage.setItem("plants", JSON.stringify(plantlist))
}
plants = JSON.parse(localStorage.getItem("plants"))

async function weaterkeep() {
    if (localStorage.getItem("city")) {
        citychoice = JSON.parse(localStorage.getItem("city"))
        await weatherget()
        weathershow()
    }else{
        citychoice = ""
        weatherlocation()
    }
}

display(plants)
getcategories(plants)
getexpositions(plants)
// weatherlocation()
weaterkeep()



function display(array) {
    if (array.length == 0) {
        destination.textContent = ""
        destination.style.display = "none"
        displaysection.style.justifyContent = "center"
        empty.removeAttribute("hidden")
        dashboardupdate(plants)
        return
    }
    empty.setAttribute("hidden", "true")
    destination.textContent = ""
    for (let i = 0; i < array.length; i++) {
        const div1 = document.createElement("div")
        const img = document.createElement("img")
        const div2 = document.createElement("div")
        const div3 = document.createElement("div")
        const p1 = document.createElement("p")
        const p2 = document.createElement("p")
        const p3 = document.createElement("p")
        const div4 = document.createElement("div")
        const p4 = document.createElement("p")
        const p5 = document.createElement("p")
        const div5 = document.createElement("div")
        const p6 = document.createElement("p")
        const p7 = document.createElement("p")
        const div6 = document.createElement("div")
        const btn1 = document.createElement("button")
        const btn2 = document.createElement("button")

        div1.className = "affichage-card"
        img.className = "img"
        div2.className = "affichage-info"
        div3.className = "flex-it justify"
        p1.className = "affichage-card-name"
        p2.className = "affichage-card-state"
        p3.className = "affichage-card-smart"
        div4.className = "flex-it gap marg"
        p4.className = "genre"
        p5.className = "genre"
        div5.className = "flex-it justify"
        if (array[i].quantity < 5) {
            p6.className = "stock-rupture"
        } else {
            p6.className = "stock"
            p2.setAttribute("hidden", "true")
        }
        p7.className = "price"
        div6.className = "flex-it justify gap marg"
        btn1.className = "modify"
        btn1.setAttribute("id", "modify")

        btn1.addEventListener("click", (e) => {
            e.preventDefault()
            form.showModal()
            modifyplant(array[i].id)
        })

        btn2.className = "delete"
        btn2.setAttribute("id", "delete")

        btn2.addEventListener("click", (e) => {
            e.preventDefault()
            deleteplant(array[i].id)
        })

        if (array[i].image != "") {
            img.setAttribute("src", `${array[i].image}`)
        } else {
            img.setAttribute("src", "assets/placeholder.png")
        }
        p1.textContent = array[i].name
        p2.textContent = "Stock critique"
        p3.textContent = array[i].scientificName
        p4.textContent = array[i].category
        p5.textContent = array[i].exposition
        p6.textContent = array[i].quantity + " en stock"
        p7.textContent = array[i].price + " DH"
        btn1.textContent = "Modifier"
        btn2.textContent = "Supprimer"

        div6.append(btn1, btn2)
        div5.append(p6, p7)
        div4.append(p4, p5)
        div3.append(p1, p2)
        div2.append(div3, p3, div4, div5, div6)
        div1.append(img, div2)
        destination.append(div1)
    }
    dashboardupdate(plants)
}

function regexdisplay() {
    if (!nameregex.test(normalname.value.trim())) {
        namealrt.removeAttribute("hidden")
        normalname.classList.add("alert-border")
        // return
    } else {
        namealrt.setAttribute("hidden", "true")
        normalname.classList.remove("alert-border")
    }
    if (!nameregex.test(science.value.trim())) {
        sciencealrt.removeAttribute("hidden")
        science.classList.add("alert-border")
        // return
    } else {
        sciencealrt.setAttribute("hidden", "true")
        science.classList.remove("alert-border")
    }
    if (!numberregex.test(quantity.value.trim())) {
        quantityalrt.removeAttribute("hidden")
        quantity.classList.add("alert-border")
        // return
    } else {
        quantityalrt.setAttribute("hidden", "true")
        quantity.classList.remove("alert-border")
    }
    if (!numberregex.test(price.value.trim())) {
        pricealrt.removeAttribute("hidden")
        price.classList.add("alert-border")
        // return
    } else {
        pricealrt.setAttribute("hidden", "true")
        price.classList.remove("alert-border")
    }
    if (image.value != "") {
        if (!linkregex.test(image.value)) {
            linkalrt.removeAttribute("hidden")
            image.classList.add("alert-border")
            // return
        } else {
            linkalrt.setAttribute("hidden", "true")
            image.classList.remove("alert-border")
        }
    }
}

function addtolist() {
    if (normalname.value == "" && science.value == "" && quantity.value == "" && price.value == "") {
        namealrt.removeAttribute("hidden")
        normalname.classList.add("alert-border")
        sciencealrt.removeAttribute("hidden")
        science.classList.add("alert-border")
        quantityalrt.removeAttribute("hidden")
        quantity.classList.add("alert-border")
        pricealrt.removeAttribute("hidden")
        price.classList.add("alert-border")
        return
    } else if (!nameregex.test(normalname.value.trim())) {
        namealrt.removeAttribute("hidden")
        normalname.classList.add("alert-border")
        return
    } else if (!nameregex.test(science.value.trim())) {
        sciencealrt.removeAttribute("hidden")
        science.classList.add("alert-border")
        return
    } else if (!numberregex.test(quantity.value.trim())) {
        quantityalrt.removeAttribute("hidden")
        quantity.classList.add("alert-border")
        return
    } else if (!numberregex.test(price.value.trim())) {
        pricealrt.removeAttribute("hidden")
        price.classList.add("alert-border")
        return
    } else if (image.value != "") {
        if (!linkregex.test(image.value)) {
            linkalrt.removeAttribute("hidden")
            image.classList.add("alert-border")
            return
        }
    }

    if (boolean == false) {
        let temp = {
            category: category.value,
            exposition: exposition.value,
            image: image.value,
            name: normalname.value,
            price: price.value,
            quantity: quantity.value,
            scientificName: science.value
        }
        plants.splice(0, 0, temp)
        // plants.push(temp)
        clean()
        form.close()
    } else if (boolean == true) {
        savemodify(modnum)
        boolean = false
    }

    localStorage.setItem("plants", JSON.stringify(plants))
}

function clean() {
    image.value = ""
    normalname.value = ""
    price.value = ""
    quantity.value = ""
    science.value = ""
}

function regexclean() {
    normalname.classList.remove("alert-border")
    science.classList.remove("alert-border")
    quantity.classList.remove("alert-border")
    price.classList.remove("alert-border")
    image.classList.remove("alert-border")

    namealrt.setAttribute("hidden", "true")
    sciencealrt.setAttribute("hidden", "true")
    quantityalrt.setAttribute("hidden", "true")
    pricealrt.setAttribute("hidden", "true")
    linkalrt.setAttribute("hidden", "true")
}

function getcategories(array) {
    let x = []
    for (let i = 0; i < array.length; i++) {
        x.push(array[i].category)
        categories = [...new Set([...x])]
        categories = categories.sort()
    }
    category.textContent = ""
    // filtercategory.textContent = ""
    for (let i = 0; i < categories.length; i++) {
        let option = document.createElement("option")
        option.textContent = categories[i]
        option.setAttribute("value", `${categories[i]}`)
        category.append(option)
    }
    for (let i = 0; i < categories.length; i++) {
        let option = document.createElement("option")
        option.textContent = categories[i]
        option.setAttribute("value", `${categories[i]}`)
        filtercategory.append(option)
    }
}

function getexpositions(array) {
    let x = []
    for (let i = 0; i < array.length; i++) {
        x.push(array[i].exposition)
        expositions = [...new Set([...x])]
        expositions = expositions.sort()
    }
    exposition.textContent = ""
    for (let i = 0; i < expositions.length; i++) {
        let option = document.createElement("option")
        option.textContent = expositions[i]
        option.setAttribute("value", `${expositions[i]}`)
        exposition.append(option)
    }
}

function modifyplant(id) {
    boolean = true
    for (let i = 0; i < plants.length; i++) {
        if (plants[i].id == id) {
            category.value = plants[i].category
            exposition.value = plants[i].exposition
            image.value = plants[i].image
            normalname.value = plants[i].name
            price.value = plants[i].price
            quantity.value = plants[i].quantity
            science.value = plants[i].scientificName
            modnum = i
        }
    }
}

function savemodify(id) {
    plants[id].category = category.value
    plants[id].exposition = exposition.value
    plants[id].image = image.value
    plants[id].name = normalname.value
    plants[id].price = price.value
    plants[id].quantity = quantity.value
    plants[id].scientificName = science.value

    localStorage.setItem("plants", JSON.stringify(plants))

    clean()
    form.close()
}

function deleteplant(id) {
    const confirmation = confirm("êtes vous sure?")
    if (!confirmation) {
        return
    }
    for (let i = 0; i < plants.length; i++) {
        if (plants[i].id == id) {
            plants.splice(i, 1)
            display(plants)
        }
    }

    localStorage.setItem("plants", JSON.stringify(plants))
}

function dashboardupdate(array) {
    let count = array.filter(item => item.quantity > 0)
    reference.textContent = count.length

    let total = array.reduce((T, plant) => T + Number(plant.quantity), 0)
    stock.textContent = total

    let inventory = array.reduce((T, plant) => T + (Number(plant.quantity) * Number(plant.price)), 0)
    value.textContent = inventory + " DH"
}

function precisedisplay() {
    destination.style.display = "grid"
    let searchvalue = search.value.toLowerCase().trim()
    let searchresult = plants.filter(item => item.name.toLowerCase().includes(searchvalue)
        || item.scientificName.toLowerCase().includes(searchvalue))

    if (filtercategory.value != "") {
        searchresult = searchresult.filter(item => item.category == filtercategory.value)
    }
    let triresult = searchresult
    if (tri.value != "") {
        if (tri.value == "az") {
            triresult = triresult.sort((a, b) => a.name.localeCompare(b.name))
            display(triresult)
        }
        if (tri.value == "za") {
            triresult = triresult.sort((a, b) => b.name.localeCompare(a.name))
            display(triresult)
        }
        if (tri.value == "prixcroissant") {
            prixcroissant(triresult)
            display(triresult)
        }
        if (tri.value == "prixdecroissant") {
            prixdecroissant(triresult)
            display(triresult)
        }
        if (tri.value == "quantitycroissant") {
            quantitycroissant(triresult)
            display(triresult)
        }
        if (tri.value == "quantitydecroissant") {
            quantitydecroissant(triresult)
            display(triresult)
        }
        return
    }

    display(searchresult)
}

function prixcroissant(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let temp
            if (arr[i].price > arr[j].price) {
                temp = arr[i]
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
}

function prixdecroissant(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let temp
            if (arr[i].price < arr[j].price) {
                temp = arr[i]
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
}

function quantitycroissant(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let temp
            if (arr[i].quantity > arr[j].quantity) {
                temp = arr[i]
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
}

function quantitydecroissant(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let temp
            if (arr[i].quantity < arr[j].quantity) {
                temp = arr[i]
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
}

function filterreset() {
    tri.value = ""
    filtercategory.value = ""
    search.value = ""
}

async function weatherlocation() {
    if (weather.value.trim() == "") {
        heat.textContent = "- °C"
        wind.textContent = " - "
        observation.textContent = "Saisissez une ville à vérifier"
        return
    }
    let url = "https://geocoding-api.open-meteo.com/v1"
    let response
    const instance = axios.create({
        baseURL: url,
        timeout: 5000,
    })
    try {
        const reponse = await instance.get(`search?name=${weather.value.toLowerCase()}&count=10&language=en&format=json`)
        response = reponse
    } catch (error) {
        if (error.response) {
            throw new Error("Problème de serveur, réessayez plus tard.")
        }
        if (error.request) {
            throw new Error("Erreur d'internet, vérifiez votre connexion.")
        }
        throw error
    }


    city.textContent = ""
    let ref = await response.data.results
    for (let i = 0; i < ref.length; i++) {
        let option = document.createElement("option")
        option.setAttribute("value", `${ref[i].name}`)
        option.textContent = `${ref[i].name}`
        city.append(option)
    }
    citychoice = await response.data.results[0]
    localStorage.setItem("city", JSON.stringify(citychoice))
}

async function weatherget() {
    let url = "https://api.open-meteo.com/v1"
    const instance = axios.create({
        baseURL: url,
        timeout: 5000
    })
    let response
    try {
        const reponse = await instance.get(`forecast?latitude=${citychoice.latitude}&longitude=${citychoice.longitude}&current=apparent_temperature,wind_speed_10m,wind_direction_10m,precipitation,rain,cloud_cover,showers&forecast_days=1`)
        response = reponse
    } catch (error) {
        if (error.response) {
            throw new Error("Problème de serveur, réessayez plus tard.")
        }
        if (error.request) {
            throw new Error("Erreur d'internet, vérifiez votre connexion.")
        }
        throw error
    }
    // const response = await instance.get(`forecast?latitude=${citychoice.latitude}&longitude=${citychoice.longitude}&current=apparent_temperature,wind_speed_10m,wind_direction_10m,precipitation,rain,cloud_cover`)

    citystate = response.data
}

function weathershow() {
    console.log(citystate.current)
    let cloudmeter
    let rain

    heat.textContent = `${citystate.current.apparent_temperature} °C`

    if (citystate.current.cloud_cover == 0) {
        cloudmeter = "Ciel dégagé"
    } else if (citystate.current.cloud_cover < 50) {
        cloudmeter = "Un peu nuageux"
    } else if (citystate.current.cloud_cover > 50) {
        cloudmeter = "trop nuageux"
    }

    wind.textContent = `${cloudmeter} · Vent ${citystate.current.wind_speed_10m} km/h · Précip. ${citystate.current.precipitation} mm`

    if (citystate.current.rain == 0) {
        rain = "Pas de pluie aujourd'hui ; respectez le calendrier d'arrosage."
    } else if (citystate.current.rain > 0) {
        rain = "De légères pluies sont attendues."
    } else if (citystate.current.rain > 11) {
        rain = "Des pluies extrêmes sont attendues, veuillez preparer accordement."
    }

    observation.textContent = `${rain}`
}

add.addEventListener("click", () => {
    form.showModal()
})

submit.addEventListener("click", (e) => {
    e.preventDefault()
    regexclean()
    addtolist()
    display(plants)
})

cancel.addEventListener("click", () => {
    regexclean()
    clean()
    form.close()
})

normalname.addEventListener("input", () => {
    regexdisplay()
})
science.addEventListener("input", () => {
    regexdisplay()
})
quantity.addEventListener("input", () => {
    regexdisplay()
})
price.addEventListener("input", () => {
    regexdisplay()
})
image.addEventListener("input", () => {
    regexdisplay()
})

search.addEventListener("input", precisedisplay)

filtercategory.addEventListener("change", precisedisplay)

tri.addEventListener("change", precisedisplay)

resetbtn.addEventListener("click", (e) => {
    e.preventDefault()
    destination.style.display = "grid"
    filterreset()
    display(plants)
})

weather.addEventListener("input", async () => {
    await weatherlocation()
})

weather.addEventListener("change", async () => {
    try {
        await weatherget()
        weathershow()
    } catch (error) {
        if (error.response || error.request) {
            errormsg.textContent = error
        }
    }
})
