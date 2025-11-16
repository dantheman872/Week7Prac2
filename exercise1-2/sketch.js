let sky, plane;

function preload(){

    sky = loadImage("assets/blue-sky.jpg")
    plane = loadImage("assets/plane.png")
}

function setup(){

    createCanvas(sky.width, sky.height)
}

let x1 = 0
let y1 = 100
let x2 = 0
let y2 = 300

function draw(){

    image(sky, 0, 0)

    if(x1 < width){

        x1 += 0.3
    } else {

        x1 = -20
    }

    if(x2 < width){

        x2++
    } else{

        x2 = -20
    }

    image(plane, x1, y1, 100, plane.height/5)
    image(plane, x2, y2, 220, plane.height/2)
}