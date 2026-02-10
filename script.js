let selectedRating = 0;

function setRating(rating) {
    selectedRating = rating;
    alert("You selected rating: " + rating);
}

function submitFeedback() {
    let name = document.getElementById("studentName").value;
    let subject = document.getElementById("subject").value;
    let messageBox = document.getElementById("message");
    let dashboard = document.getElementById("dashboard");

    if (name === "" || subject === "" || selectedRating === 0) {
        messageBox.style.color = "red";
        messageBox.innerHTML = "⚠ Please fill all fields and select rating!";
        return;
    }

    messageBox.style.color = "green";
    messageBox.innerHTML = "✅ Feedback submitted successfully!";

    dashboard.innerHTML = `
        <h4>Last Submission</h4>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Rating:</strong> ${selectedRating}</p>
    `;

    document.getElementById("studentName").value = "";
    document.getElementById("subject").value = "";
    selectedRating = 0;
      }
