let img;
let index = 0

function preload(){
    
    img = loadImage("assets/pallas_cat.jpg")
}

function setup(){

    createCanvas(512, 410)
}



function draw(){
    
    if(index < 820){

        index++
    }
    imageMode(CENTER)
    image(img, width/2, height/2, width + index, height + index)
}