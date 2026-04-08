function ToggleMode() {
  const html = document.documentElement

  console.log("clicou")
   
   html.classList.toggle("light")

   const img = document.querySelector("#profile img")

  if(html.classList.contains('light')){
    img.setAttribute("src", "./assets/avatar_light_png.png")
  } else {
    img.setAttribute("src", "./assets/Desktop/avatar.png")
  }
   

}
