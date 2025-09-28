require('dotenv').config();
const express = require("express");
const connect = require("./Database/connect.js");
const schema = require("./Database/schema.js");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "./Frontend")));
app.use(cors()); //Allow any website to use database

connect();

//Send index.html to website
app.get("/", (inp, out) =>
{
    out.sendFile(path.join(__dirname, "./Frontend/index.html"));
});

//Get/Create data
app.post("/data", async (inp, out) =>
{
    const { n, a, p } = inp.body; //Turn input json body into separate vars

    try
    {
        let data = await schema.findOne({ _name: n, _age: a, _pass: p });

        if (!data)
        {
            let newData = await schema.create({ _name: n, _age: a, _pass: p });
            await newData.save();

            console.log("Created new data!");
            return out.json({ exists: false });
        }

        console.log("Found existing data!");
        return out.json({ exists: true });
    }
    catch (err)
    {
        console.error(`Error with loading database: ${err}`);
        out.status(500).json({ error: "Error with loading database" });
    }

    return out.json({ exists: false }); //Just incase
});

app.listen(3000, "0.0.0.0", () => console.log("Server running!"));