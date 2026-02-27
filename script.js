fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => {
    data.forEach(element => {
      let card = document.createElement('div')
      card.style.border = "2px solid black"
      card.style.margin = "10px"
      card.innerHTML = `<h2>${element.title}</h2>`
      document.body.appendChild(card)
    })
  })
  
  const searchInput = document.querySelector("#search")

let allProducts = []

fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => {
      allProducts = data
      generator(allProducts)
  })

function generator(massiv) {


    document.querySelectorAll(".card").forEach(card => card.remove())

    massiv.forEach(element => {

        let card = document.createElement("div")
        card.classList.add("card")

        card.innerHTML = `
            <img src="${element.image}">
            <h2>${element.title}</h2>
            <p>${element.price} $</p>
        `

        document.body.appendChild(card)
    })
}

searchInput.addEventListener("input", () => {

    let value = searchInput.value.toLowerCase()

    let filtered = allProducts.filter(item =>
        item.title.toLowerCase().includes(value)
    )

    generator(filtered)
})