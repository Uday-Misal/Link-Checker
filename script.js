function checkLink() {
    const input = document.getElementById("urlInput").value;
    const result = document.getElementById("result");

    let score = 0;

    let url;

    try {
        url = new URL(input);
    } catch {
        result.innerText = "❌ Invalid URL";
        return;
    }

    const hostname = url.hostname;

    // HTTPS check
    if (url.protocol === "http:") score += 2;

    // Suspicious TLD
    if ([".xyz", ".tk", ".ml"].some(t => hostname.endsWith(t))) {
        score += 2;
    }

    // Too many subdomains
    if (hostname.split(".").length > 3) score += 2;

    // IP address
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) score += 3;

    // Numbers in URL
    if ((input.match(/\d/g) || []).length > 6) score += 1;

    // Phishing keywords
    if (["login", "verify", "secure"].some(k => input.includes(k))) {
        score += 1;
    }

    // Final decision
    if (score >= 6) {
        result.innerText = "⚠️ High Risk Scam!";
        result.style.color = "red";
    } else if (score >= 3) {
        result.innerText = "⚠️ Suspicious";
        result.style.color = "orange";
    } else {
        result.innerText = "✅ Safe";
        result.style.color = "lightgreen";
    }
}