function addRecommendation() {
  let recommendation = document.getElementById("new_recommendation");

  if (recommendation.value && recommendation.value.trim() !== "") {
    console.log("New recommendation added");

    // Create a new recommendation element
    var element = document.createElement("div");
    element.setAttribute("class", "recommendation");
    element.innerHTML = `<span>&#8220;</span>${recommendation.value}<span>&#8221;</span>`;

    // Append the new recommendation to the container
    document.getElementById("all_recommendations").appendChild(element);

    // Clear the input field and show popup
    recommendation.value = "";
    showPopup(true);
  }
}





