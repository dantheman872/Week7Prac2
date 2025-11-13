function setup(){

    createCanvas(512,410)
}
let cat;
function preload(){

    let cat = loadImage("assets/palla_cat.jpg")
}

function draw(){

    imageMode(CENTER)
    image(cat, width/2, height/2)
}