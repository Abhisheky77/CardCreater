let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");
let main = document.querySelector("#main ");

form.addEventListener("submit", function(event) {
    event.preventDefault();  // form ko submit hone se rokta hai
    //console.log(inputs);     // saare input fields ka NodeList print hoga

    // Agar tumhe value chahiye:
    // console.log(inputs[0].value,
    //             inputs[1].value,
    //             inputs[2].value);

            let card = document.createElement("div");
            card.classList.add("card");

            let profile = document.createElement("div");
            profile.classList.add("profile");

            let img = document.createElement("img");
            img.setAttribute("src",inputs[0].value);

            let h2 = document.createElement("h2");
            h2.textContent = "First Name : " + inputs[1].value;

            let h3 = document.createElement("h3");
            h3.textContent = "Last Name : " + inputs[2].value;

            let h4 = document.createElement("h4");
            h4.textContent = "PhoneNo : " + inputs[3].value;

            let p = document.createElement("p");
            p.textContent ="Info : " + inputs[4].value;
            
            profile.appendChild(img);
            card.appendChild(profile);

            card.appendChild(h2);
            card.appendChild(h3);
            card.appendChild(h4);
            card.appendChild(p);

            // main.appendChild(card);
            document.body.appendChild(card); // 👈 form ke andar append karne ki jagah body me append kiya

            inputs.forEach(function(inp){
                if(inp.type !== "submit")
                {
                    inp.value = "";
                }
                
            });
});