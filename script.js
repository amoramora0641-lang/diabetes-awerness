document.addEventListener('DOMContentLoaded', function() {
    const riskForm = document.getElementById('riskForm');
    const resultBox = document.getElementById('result-box');

    if (riskForm) {
        riskForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const age = document.getElementById('age').value;
            const family = document.getElementById('family').value;
            const activity = document.getElementById('activity').value;

            let riskScore = 0;

            if (age === 'yes') riskScore += 1;
            if (family === 'yes') riskScore += 1;
            if (activity === 'no') riskScore += 1;

            resultBox.style.display = 'block';

            if (riskScore >= 2) {
                resultBox.className = 'alert-warning';
                resultBox.innerHTML = 'Moderate to High Risk Factors Detected. Consider consulting a healthcare professional for a routine checkup and maintaining an active lifestyle.';
            } else {
                resultBox.className = 'alert-success';
                resultBox.innerHTML = 'Lower Risk Indicators. Keep up the great work by maintaining a balanced diet and staying physically active!';
            }
        });
    }
});