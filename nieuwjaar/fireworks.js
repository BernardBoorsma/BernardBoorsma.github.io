// Bron: Fireworks by ha2297 on p5js https://editor.p5js.org/ha2297/sketches/2CeK5WBov

// Declare an array to store firework objects

let fireworks = [],
w = 700,
h = 500,
maxFireworks = 10,
particleCount = 300;

function fireworksSetup() {
    w = windowWidth;
    h = windowHeight;
    createCanvas(w, h);  // Create a canvas with a width of 700 pixels and a height of 500 pixels
    colorMode(HSB, 100);     // Set the color mode to HSB (Hue, Saturation, Brightness) with a maximum value of 100
    frameRate(60);
    generateFireworks()
}

function draw() {
    background('rgba(0,0,0, 0.05)'); // Set the background with low opacity to create a trailing effect (fade out)
    
    for (let i = fireworks.length - 1; i >= 0; i--) { // Loop through the fireworks array in reverse order
        fireworks[i].update();                          // Update the properties of each firework
        if (!fireworks[i].alive) {                      // Check if the firework is no longer alive, and if so, remove it from the array
            fireworks.splice(i, 1);
        }
    }
}

function mousePressed() {                      // Create a new Firework object at the mouse position and add it to the fireworks array
    let firework = new Firework(mouseX, mouseY, particleCount); // new fire work start at mouse x, y position
    fireworks.push(firework);
}

function generateFireworks() {
    let num = random(maxFireworks)
    let framerate = frameRate()
    console.log(fireworks.length, framerate)
    if (framerate < 20) {
        setTimeout(generateFireworks,10000)
        if (maxFireworks == 10) {
            maxFireworks = 5
            console.log(`framerate ${framerate} too low, setting maxFireworks to ${maxFireworks}`)
        } else {
            particleCount /= 2
            console.log(`framerate ${framerate} too low, setting particleCount to ${particleCount}`)
        }
        return
    }
    for (let i = 0; i < num; i++) {
        let x = random(w)
        let firework = new Firework(x,h, particleCount)
        fireworks.push(firework)
    }
    setTimeout(generateFireworks,random(500,2000))
}