const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.onresize = resize;
resize();

let stars = [];
const numStars = 250;
let currentConstellation = null;

// 1. Star Class
class Star {
    constructor() {
        this.baseX = Math.random() * canvas.width;
        this.baseY = Math.random() * canvas.height;
        this.x = this.baseX;
        this.y = this.baseY;
        this.targetX = this.x;
        this.targetY = this.y;
        this.size = Math.random() * 2 + 0.5;
    }

    update() {
        // Smooth "Vibe" movement: move 5% of the distance each frame
        this.x += (this.targetX - this.x) * 0.07;
        this.y += (this.targetY - this.y) * 0.07;
    }

    draw() {
        ctx.fillStyle = "white";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "white";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 2. The Full Constellation Map
const constellationData = {
    orion: {
        name: "Orion",
        description: "The Hunter. The three central stars form his famous belt, while the outer four form his shoulders and knees.",
        // Points: [Left Shoulder, Right Shoulder, Belt 1, Belt 2, Belt 3, Left Knee, Right Knee, Sword]
        points: [
            {x: 0.45, y: 0.3}, {x: 0.55, y: 0.32}, // Shoulders
            {x: 0.48, y: 0.5}, {x: 0.5, y: 0.5}, {x: 0.52, y: 0.5}, // Belt
            {x: 0.44, y: 0.75}, {x: 0.56, y: 0.72}, // Knees
            {x: 0.5, y: 0.6} // Sword
        ],
        links: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 7], [2, 5], [4, 6]]
    },
    ursaMajor: {
        name: "Ursa Major",
        description: "The Great Bear. The most recognizable part is the 'Big Dipper'—the seven stars forming a ladle shape.",
        // Points: [Handle Start, Handle Bend, Handle Joint, Cup Top-Left, Cup Bottom-Left, Cup Bottom-Right, Cup Top-Right]
        points: [
            {x: 0.3, y: 0.4}, {x: 0.4, y: 0.38}, {x: 0.48, y: 0.45}, // Handle
            {x: 0.5, y: 0.6}, {x: 0.65, y: 0.65}, {x: 0.68, y: 0.5}, {x: 0.52, y: 0.48} // Cup
        ],
        links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 2]]
    },
    cassiopeia: {
        name: "Cassiopeia",
        description: "The Queen. Known for her distinct 'W' shape in the sky.",
        points: [{x:0.3, y:0.3}, {x:0.4, y:0.5}, {x:0.5, y:0.3}, {x:0.6, y:0.5}, {x:0.7, y:0.3}],
        links: [[0,1], [1,2], [2,3], [3,4]]
    },
    scorpius: {
        name: "Scorpius",
        description: "The Scorpion. Antares marks its bright red heart.",
        points: [{x:0.7, y:0.2}, {x:0.65, y:0.3}, {x:0.65, y:0.45}, {x:0.7, y:0.6}, {x:0.8, y:0.65}, {x:0.85, y:0.55}],
        links: [[0,1], [1,2], [2,3], [3,4], [4,5]]
    },
    cygnus: {
        name: "Cygnus",
        description: "The Swan. Also known as the Northern Cross.",
        points: [{x:0.5, y:0.1}, {x:0.5, y:0.4}, {x:0.5, y:0.8}, {x:0.3, y:0.4}, {x:0.7, y:0.4}],
        links: [[0,1], [1,2], [1,3], [1,4]]
    },
    lyra: {
        name: "Lyra",
        description: "The Lyre. Home to Vega, one of the brightest stars.",
        points: [{x:0.4, y:0.2}, {x:0.45, y:0.3}, {x:0.55, y:0.3}, {x:0.6, y:0.2}, {x:0.5, y:0.1}],
        links: [[0,1], [1,2], [2,3], [3,4], [4,0]]
    }
};

// 3. Functions
function init() {
    stars = [];
    for (let i = 0; i < numStars; i++) { stars.push(new Star()); }
}

function formConstellation(key) {
    resetStars(); // Clear existing lines first
    currentConstellation = key;
    const data = constellationData[key];
    
    stars.forEach((star, i) => {
        if (i < data.points.length) {
            star.targetX = data.points[i].x * canvas.width;
            star.targetY = data.points[i].y * canvas.height;
        }
    });

    const info = document.getElementById('infoBox');
    document.getElementById('constName').innerText = data.name;
    document.getElementById('constDesc').innerText = data.description;
    info.style.display = 'block';
}

function resetStars() {
    currentConstellation = null;
    document.getElementById('infoBox').style.display = 'none';
    stars.forEach(star => {
        star.targetX = star.baseX;
        star.targetY = star.baseY;
    });
}

function drawLines() {
    if (!currentConstellation) return;
    const data = constellationData[currentConstellation];
    ctx.strokeStyle = "rgba(0, 242, 255, 0.6)";
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#00f2ff";

    data.links.forEach(link => {
        const s1 = stars[link[0]];
        const s2 = stars[link[1]];
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.stroke();
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => { s.update(); s.draw(); });
    drawLines();
    requestAnimationFrame(animate);
}
// Function to hide the info (The fix for your close button)
function closeInfo() {
    const info = document.getElementById('infoBox');
    info.style.display = 'none';
}

init();
animate();