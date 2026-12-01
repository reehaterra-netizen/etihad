
const canvas = document.getElementById("cardCanvas");
const ctx = canvas.getContext("2d");
const nameInput = document.getElementById("name");

let selectedDesign = 1;

// Background images and text colours
const designs = {
    1: {
        image: "images/national-pride.png",
        text: "#ffffff",
        accent: "#f5d68a",
        startY: 340
    },
    2: {
        image: "images/golden-emirates.png",
        text: "#f5d68a",
        accent: "#e4bd65",
        startY: 200
    },
    3: {
        image: "images/emirati-heritage.png",
        text: "#57351e",
        accent: "#79502d",
        startY: 280
    }
};

// Load all three background images
const backgrounds = {};

Object.keys(designs).forEach(key => {
    const img = new Image();

    backgrounds[key] = img;

    img.onload = () => {
        if (selectedDesign === Number(key)) {
            drawCard();
        }
    };

    img.onerror = () => {
        if (selectedDesign === Number(key)) {
            drawCard();
        }
    };

    img.src = designs[key].image;
});

// Draw the personalised greeting card
function drawCard() {

    const design = designs[selectedDesign];
    const background = backgrounds[selectedDesign];
    const name = nameInput.value.trim() || "Your Name";
    const y = design.startY;

    ctx.clearRect(0, 0, 1080, 1080);
    ctx.textAlign = "center";

    // Wait until the background is ready
    if (!background.complete || !background.naturalWidth) {
        ctx.fillStyle = "#eeeeee";
        ctx.fillRect(0, 0, 1080, 1080);

        ctx.fillStyle = "#333333";
        ctx.font = "30px Arial";
        ctx.fillText(
            "Loading background or check image filename",
            540, 540, 950
        );
        return;
    }

    // Display the background image
    ctx.drawImage(background, 0, 0, 1080, 1080);

    // National Day date
    ctx.fillStyle = design.accent;
    ctx.direction = "ltr";
    ctx.font = "bold 25px Arial";
    ctx.fillText("2 DECEMBER · UAE", 540, y);

    // Arabic greeting
    ctx.fillStyle = design.text;
    ctx.direction = "rtl";
    ctx.font = "bold 76px Arial";
    ctx.fillText("عيد اتحاد سعيد", 540, y + 110, 720);

    // English greeting
    ctx.direction = "ltr";
    ctx.font = "bold 60px Georgia";
    ctx.fillText("Happy Eid Al Etihad", 540, y + 195, 760);

    // Decorative line
    ctx.strokeStyle = design.accent;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(360, y + 235);
    ctx.lineTo(720, y + 235);
    ctx.stroke();

    // Additional wishes
    ctx.font = "28px Arial";
    ctx.fillText(
        "Celebrating unity, pride and heritage",
        540, y + 290, 700
    );

    ctx.direction = "rtl";
    ctx.font = "32px Arial";
    ctx.fillText("دام عزك يا وطن", 540, y + 340);

    // Personalised name
    ctx.direction = "ltr";
    ctx.fillStyle = design.accent;
    ctx.font = "22px Arial";
    ctx.fillText("BEST WISHES FROM", 540, y + 410);

    ctx.direction = "inherit";
    ctx.fillStyle = design.text;
    ctx.font = "bold 48px Arial";
    ctx.fillText(name, 540, y + 470, 700);
}

// Switch between designs
function changeDesign(number) {

    selectedDesign = number;

    document.querySelectorAll(".design").forEach(
        (button, index) => {
            button.classList.toggle(
                "active", index + 1 === number
            );

            button.setAttribute(
                "aria-pressed", index + 1 === number
            );
        }
    );

    drawCard();
}

// Update the name instantly
nameInput.addEventListener("input", drawCard);

// Download the personalised PNG
function downloadCard() {

    const img = backgrounds[selectedDesign];

    if (!img.complete || !img.naturalWidth) {
        alert("Please check that the background image is loaded.");
        return;
    }

    try {
        const link = document.createElement("a");

        link.download = "Eid-Al-Etihad-Card.png";
        link.href = canvas.toDataURL("image/png");

        document.body.appendChild(link);
        link.click();
        link.remove();

    } catch (error) {
        alert("Please open the website using a local web server.");
    }
}

// Show the first design automatically
changeDesign(1);
