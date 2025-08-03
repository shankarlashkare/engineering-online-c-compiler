// Run C code using Piston API
async function runCode() {
  const code = document.getElementById("codeInput").value;
  const stdin = document.getElementById("stdinInput").value;
  const outputElement = document.getElementById("output");
  outputElement.textContent = "⏳ Running...";

  try {
    const response = await fetch("https://emkc.org/api/v2/piston/execute", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        language: "c",
        version: "10.2.0",
        files: [{ name: "main.c", content: code }],
        stdin: stdin
      })
    });

    const data = await response.json();
    if (data.run && data.run.output) {
      outputElement.textContent = data.run.output;
    } else {
      outputElement.textContent = "⚠️ कोड रन करने में कोई समस्या है।";
    }
  } catch (error) {
    outputElement.textContent = "❌ Compiler API से कनेक्शन नहीं हो पाया।";
    console.error("Compiler API error:", error);
  }
}

// Google login using Firebase
function loginWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider)
    .then(result => {
      const user = result.user;
      alert("✅ लॉग इन सफल: " + user.email);
    })
    .catch(error => {
      console.error("Login Error:", error);
      alert("❌ लॉगिन फेल: " + error.message);
    });
}

// Font size selector
function changeFontSize() {
  const size = document.getElementById("fontSizeSelector").value;
  document.getElementById("codeInput").style.fontSize = size;
  document.getElementById("output").style.fontSize = size;
  document.getElementById("stdinInput").style.fontSize = size;
}

// Theme toggle
function toggleTheme() {
  const body = document.body;
  if (body.classList.contains("dark-theme")) {
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
  } else {
    body.classList.remove("light-theme");
    body.classList.add("dark-theme");
  }
}
