


// Third Part- button
document.getElementById('getcolor-btn').addEventListener('click', function(e){
    
    // First Part - Choose a color
    const picker= document.getElementById('colorpicker').value.replace("#", "");
    console.log("Color:", picker)

    
    //Second Part- Choose a color scheme choice
    const scheme =  document.getElementById('scheme').value
    console.log(scheme)

    fetch(`https://www.thecolorapi.com/scheme?hex=${picker}&mode=${scheme}&count=5`)
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('color-container');
    container.innerHTML = data.colors.map(c =>
      `<div class="color-box" style="background:${c.hex.value}">${c.hex.value}</div>
    `).join('');
  });
})



