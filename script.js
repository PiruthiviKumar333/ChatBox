let form = document.getElementById("form")
let content = document.getElementById("content")
let chat = document.getElementById("chat")
let close = document.getElementById("closebtn")
let bottom = document.getElementById("bottom")
let settings = document.getElementById("settings")
let manage = document.getElementById("manage")
let closeSet = document.getElementById("closeSet")

closeSet.addEventListener("click", () => {
  manage.style.display = "none"
})

settings.addEventListener("click", () => {
  manage.style.display = "inline"
})

setTimeout(() => {
  bottom.style.display = "inline"
}, 1000);

close.addEventListener("click", () => {
  bottom.style.display = "none"
})

form.addEventListener("submit", (e) => {
  e.preventDefault()
  bottom.style.display = "none"
  let input = document.getElementById("textarea")
  let message = input.value
  let title = document.getElementById("title")
  let formgroup = document.getElementById("form-group")
  if (message) {
    title.style.display = "none"
    input.value = ""
    chat.innerHTML += `<div class="uservalue">
                        <p>${message}</p>
                       </div>`
    formgroup.style.bottom = "20px"
  }

  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";
  const apiKey = "AIzaSyDFsCmdApnpoX5QIW4AjgQc3v7KQUqxUvs";

  const payload = {
    contents: [
      {
        parts: [
          {
            text: message
          }
        ]
      }
    ]
  };

  async function callGeminiAPI() {
    try {
      const response = await fetch(url, {
        method: "POST", message,
        headers: {
          "Content-Type": "application/json",

          "X-goog-api-key": apiKey
        },

        body: JSON.stringify(payload)
      });



      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }


      const data = await response.json();

      let answer = ("API Response:", JSON.stringify(data.candidates[0].content.parts[0].text));

      console.log(data)
      chat.innerHTML += `<div class="answer">
                            <span>${answer}</span>
                          </div>`

    } catch (error) {
      console.error("Error calling the Gemini API:", error);
    }

  }
  callGeminiAPI();

  chat.scrollTop = chat.scrollHeight

})
