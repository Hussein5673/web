function addRecommendation() {
    // Task 7: Adding a new recommendation dynamically
    const recommendationList = document.getElementById('recommendation-list');
    const newRecommendation = document.createElement('div');
    newRecommendation.className = 'recommendation';
    newRecommendation.innerHTML = '<p>New Recommendation</p>';
    recommendationList.appendChild(newRecommendation);

    // Task 9: Show confirmation pop-up
    const popup = document.getElementById('popup');
    popup.style.display = 'block';
}

function closePopup() {
    const popup = document.getElementById('popup');
    popup.style.display = 'none';
}
