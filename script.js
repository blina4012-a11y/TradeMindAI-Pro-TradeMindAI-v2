function previewImage(event) {
    const image = document.getElementById("preview");
    image.src = URL.createObjectURL(event.target.files[0]);
    image.style.display = "block";
}

async function analyze() {
    const result = document.getElementById("result");

    result.innerHTML = `
        <h2>Analyzing Chart...</h2>
        <p>Please wait...</p>
    `;

    // Real AI analysis will be connected here.
}