var divs = document.getElementsByTagName("div");

for (let i = 0; i < divs.length; i++)
{
    if (divs[i].id == "offset") { continue; }

    divs[i].addEventListener("mouseover", function() { this.style.background = "blue"; })
    divs[i].addEventListener("mouseout", function() { this.style.background = "grey"; })
    divs[i].addEventListener("click", function()
    {
        if (window.location.href.includes("index.html")) { window.location.href = "./pg2.html"; }
        if (window.location.href.includes("pg2.html")) { window.location.href = "./index.html"; }
    })
}

async function loadData(n, a, p)
{
    try
    {
        const result = await fetch("/data",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ n, a, p })
        });

        const resultJSON = await result.json();
        return resultJSON.exists;
    }
    catch (err)
    {
        console.error("Error loading DB:", err);
    }

    return false; //Just incase
}

async function makeDiv()
{
    var query = window.location.search;
    const params = new URLSearchParams(query);

    if (params.get("Consent") == null) { return; }

    let dataExists = await loadData(params.get("Name"), Number(params.get("Age")), params.get("Password"));

    var dynamicDiv = document.createElement("div");
    dynamicDiv.className = "box";
    dynamicDiv.style.left = "100px";
    dynamicDiv.style.top = "300px";
    dynamicDiv.style.width = "200px";
    dynamicDiv.style.height = "300px";

    if (!dataExists)
    {
        dynamicDiv.innerText = `You have consented to a job application
                                You have applied with the age ${params.get("Age")}
                                You are under the name ${params.get("Name")}
                                Your password is... well thats confidental`;
    }
    else
    {
        dynamicDiv.innerText = `You have already consented to a job application!`;
    }

    document.body.appendChild(dynamicDiv);
}

makeDiv();

var consent = document.getElementById("con");
var inputs = [document.getElementById("age"), document.getElementById("passw"), document.getElementById("txt"), document.getElementById("sub")];
consent.addEventListener("change", function()
{
    for (let i = 0; i < 4; i++)
    {
        inputs[i].disabled = !consent.checked;
    }
});