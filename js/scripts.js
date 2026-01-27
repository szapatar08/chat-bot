const $ = (s) => document.querySelector(s);
const url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyB-cUaxrrhzo_HzO1wiIv00J2aQ6tkmjpI";

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = $("input").value;
  $("input").value = "";
  htmlInjection(input, "user");

  const data = await ai(input);
  htmlInjection(data.candidates[0].content.parts[0].text);
});

function htmlInjection(message, type = "bot") {
  if (type === "bot") {
    $("#text").innerHTML += `
    <p
        class="size-fit bg-black text-white font-bold p-4 rounded-xl mt-4"
    >
      ${message}
    </p>
    `;
  } else {
    $("#text").innerHTML += `
    <p
        class="size-fit bg-white text-black font-bold p-4 rounded-xl text-end mt-4 ml-auto"
    >
      ${message}
    </p>
    `;
  }
}

async function ai(message) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: `Make a short answer of this request, has to be of max 300 characters: ${message}`,
            },
          ],
        },
      ],
    }),
  });

  return await res.json();
}
