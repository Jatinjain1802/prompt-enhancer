document.getElementById("enhanceBtn").addEventListener("click", async () => {
  const prompt = document.getElementById("promptInput").value;
  if (!prompt.trim()) return alert("Please enter a prompt");

  document.getElementById("result").innerText = "⏳ Enhancing prompt...";
  try {
    const response = await fetch("http://localhost:5000/enhance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();

    if (data.enhanced_prompt) {
      document.getElementById("result").innerHTML = `
        <b>✨ Enhanced Prompt:</b><br>${data.enhanced_prompt}<br><br>
        <b>📊 Score:</b> ${data.score ?? "N/A"} / 100<br>
        <b>💬 Review:</b> ${data.reason || "No review available."}
      `;
    } else {
      document.getElementById("result").innerText = "⚠️ Enhancement failed.";
    }
  } catch (err) {
    console.error(err);
    document.getElementById("result").innerText =
      "❌ Error connecting to server.";
  }
});
