// Dark theme toggle
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if(document.body.classList.contains("dark")) {
    document.body.style.background = "linear-gradient(180deg,#111827,#1f2937)";
    document.body.style.color = "#f9fafb";
  } else {
    document.body.style.background = "linear-gradient(180deg,#f6f7fb,#eef2ff)";
    document.body.style.color = "#0f172a";
  }
});

// Download HTML
document.getElementById("downloadHTML").addEventListener("click", () => {
  const htmlContent = document.documentElement.outerHTML;
  const blob = new Blob([htmlContent], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "badges.html";
  a.click();
  URL.revokeObjectURL(url);
});
