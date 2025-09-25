function hello() {
  alert("Hello how are you doing?");
}

function showtime() {
  var now = new Date();
  alert(now);
}

function goToSection(event, sectionId) {
  event.preventDefault(); // Prevent the default anchor behavior
  const section = document.getElementById(sectionId); // Get the target section by ID
  if (section) {
      section.scrollIntoView({ behavior: 'smooth' }); // Scroll to the section smoothly
  }
}


     

   //  function openYouTube(event) {
    //     event.preventDefault(); // Prevent the form from submitting
      //   window.open('https://www.youtube.com', '_blank'); // Open YouTube in a new tab
   //  }
   