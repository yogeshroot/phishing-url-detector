document.getElementById("checkBtn").addEventListener("click", function () {

    let url = document.getElementById("urlInput").value;
    url = url.trim();

if (url === "") {
    document.getElementById("result").style.color = "red";
    document.getElementById("result").innerText = "Please enter a URL.";
    document.getElementById("score").innerText = "0%";
    document.getElementById("progressBar").style.width = "0%";
    document.getElementById("reasons").innerHTML = "Enter a valid URL to start analysis.";
    return;
}

    let riskScore = 0;
    let reasons = [];

    // HTTPS Check
    if (!url.startsWith("https://")) {
        riskScore += 20;
        reasons.push("HTTPS not found");
    }

    // @ Symbol Check
    if (url.includes("@")) {
        riskScore += 25;
        reasons.push("@ symbol detected");
    }

    // URL Length Check
    if (url.length > 75) {
        riskScore += 15;
        reasons.push("URL is too long");
    }
    // IP Address Check

    let ipPattern = /\d+\.\d+\.\d+\.\d+/;

    if (ipPattern.test(url)) {
    riskScore += 30;
    reasons.push("IP address detected");
    }
    // Suspicious Keywords

    let keywords = [
    "login",
    "verify",
    "update",
    "secure",
    "bank",
    "account"
    ];

for (let word of keywords) {

    if (url.toLowerCase().includes(word)) {

        riskScore += 10;

        reasons.push("Suspicious keyword: " + word);
    }
    }
    if (reasons.length === 0) {
    reasons.push("No suspicious signs found");
    }
    // Limit risk score to 100%
if (riskScore > 100) {
    riskScore = 100;
}

    // Final Result
    let result = "";

    if (riskScore < 20) {
        result = "Safe URL";
    }
    else if (riskScore < 50) {
        result = "Suspicious URL";
    }
    else {
        result = "Potential Phishing URL";
    }
    let resultElement = document.getElementById("result");

if (riskScore < 20) {
    resultElement.style.color = "green";
}
else if (riskScore < 50) {
    resultElement.style.color = "orange";
}
else {
    resultElement.style.color = "red";
}

    resultElement.innerText = result;
    document.getElementById("score").innerText = riskScore + "%";
    let progressBar = document.getElementById("progressBar");

progressBar.style.width = riskScore + "%";

if (riskScore < 20) {
    progressBar.style.backgroundColor = "green";
}
else if (riskScore < 50) {
    progressBar.style.backgroundColor = "orange";
}
else {
    progressBar.style.backgroundColor = "red";
}
    document.getElementById("reasons").innerHTML = reasons.join("<br>");

});

document.getElementById("clearBtn").addEventListener("click", function () {

    document.getElementById("urlInput").value = "";

    document.getElementById("result").innerText = "Waiting for input...";
    document.getElementById("score").innerText = "0%";
    document.getElementById("progressBar").style.width = "0%";
    document.getElementById("reasons").innerText = "-";

    document.getElementById("result").style.color = "#1e3c72";

});
