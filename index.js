const buttonEL = document.getElementById("btn-el");
const secCont = document.getElementById("share");

// Click the first button to show the social media links
buttonEL.addEventListener("click", function (event) {
   // Automatically adds "share" if missing, removes it if present
   secCont.classList.toggle("share");
});

// Use event delegation to catch clicks on the second button (#bts-el)
window.addEventListener("click", function (event) {
  // If the clicked element or its parent is the back button
  if (!secCont.contains(event.target)) {
    secCont.classList.remove("share");
  } 
});