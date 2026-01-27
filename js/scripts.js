const $ = (s) => document.querySelector(s);
const url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyB-cUaxrrhzo_HzO1wiIv00J2aQ6tkmjpI";

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  let message = $("input").value;
  const data = await ai(message);
  console.log(data.candidates[0].content.parts[0].text);
  $("input").value = "";
});

async function ai(message) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: message }] }],
    }),
  });

  return await res.json();
}
