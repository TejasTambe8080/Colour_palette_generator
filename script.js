
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}


function generatePalette() {
  const palette = document.getElementById("palette");
  const count = parseInt(document.getElementById("colorCount").value);

 
  if (isNaN(count) || count < 2 || count > 12) {
    alert(" Please enter a number between 2 and 12");
    return;
  }

  palette.innerHTML = ""; 

  for (let i = 0; i < count; i++) {
    const color = getRandomColor();
    const box = document.createElement("div");
    box.className = "color-box";
    box.style.background = color;
    box.innerText = color;

    
    box.onclick = () => {
      navigator.clipboard.writeText(color);
      alert(` Copied ${color} to clipboard!`);
    };

    palette.appendChild(box);
  }
}
