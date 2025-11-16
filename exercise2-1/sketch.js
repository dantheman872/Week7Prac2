let night, day;

function preload(){

    night = loadImage("assets/night-sky.jpg")
    day = loadImage("assets/blue-sky.jpg")    
}

function setup(){

    createCanvas(day.width, day.height)
}

function draw(){

    image(night, 0, 0)
    image(day, 0, 0)

    day.loadPixels();
    let totalPixels = day.width * day.height * 4;
    for(let i = 0; i < totalPixels; i += 1){   
    
        day.pixels[i] += -1        
    }
    day.updatePixels();
}