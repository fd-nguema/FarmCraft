const parent = document.querySelector("field-parts")
const tools = document.querySelector("tools")
const tool = document.querySelectorAll("tool")


function generateFields(){
    for (i=0; i<25; ++i){
        const element = document.createElement("field-part")
        element.classList.add("grass")
        parent.appendChild(element)
    }
}
window.addEventListener("load", generateFields)

function attachToolsEvent(e) {
    console.log(e.target)
    tool.forEach(tl => {
        if(e.target == tl){
            tl.classList.add("active")
        }
        else{
            tl.classList.remove('active');
        }
    })
}

tools.addEventListener("click", attachToolsEvent)


function labourer(e){
    if (tool[0].classList.value == "active"){
        for (const field of parent.children){
            if (e.target == field && e.target.classList.value == "grass"){
                field.classList.remove("grass")
                field.classList.add("farmland")
            }
        }
    }
}

parent.addEventListener("click", labourer)

function arroser(e){
    if (tool[1].classList.value == "active"){
        for (const field of parent.children){
            if (e.target == field && e.target.classList.value == "farmland"){
                field.classList.add("hydrated")
            }
        }
    }
}

parent.addEventListener("click", arroser)

function semer(e){
    if (tool[2].classList.value == "active"){
        for (const field of parent.children){
            if (e.target == field && (e.target.classList.value == "farmland" || e.target.classList.value == "farmland hydrated") && (!field.dataset.seed || field.dataset.seed == 0)){
                field.dataset.seed = 1
            }
        }
    }
}

parent.addEventListener("click", semer)

const wheat = document.querySelector("#stock-wheat")

function moissonner(e){
    if (tool[3].classList.value == "active"){
        for (const field of parent.children){
            if (e.target == field && (0 <= e.target.dataset.seed && e.target.dataset.seed < 7))
                field.dataset.seed = 0
            else if (e.target == field && field.dataset.seed == 7){
                field.dataset.seed = 0
                wheat_number = Number(wheat.textContent)
                console.log(wheat_number)
                wheat_number += 1
                wheat.textContent = wheat_number
            }
        }
    }
}

parent.addEventListener("click", moissonner)

function grow(){
    for (const field of parent.children){
        if (field.dataset.seed){
            if (1 <= field.dataset.seed && field.dataset.seed < 7){
                seed = Number(field.dataset.seed)
                console.log(seed)
                seed += 1
                field.dataset.seed = seed
            }
        }
    }
}

function activeFunction(probability, callback){
    const random = Math.random()
    if (random < probability){
        callback()
    }
}


setInterval(grow, 1000)





