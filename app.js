const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Listing = require("./Models/listing.js");
const { title } = require("process");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


main().
    then(()=>{
        console.log("Connected to DB")
    }).
    catch((err)=>{
        console.log(err);
    })

async function main() {
    await mongoose.connect(MONGO_URL);
}

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));


app.get("/listings", async(req,res)=>{
    const allListings = await Listing.find({});
    res.render("./listings/index.ejs",{allListings});
})

app.get("/listing/:id",async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    console.log(listing);
    res.render("./listings/show.ejs",{listing});    
})

// app.get("/testListing",async(req,res)=>{
//     let sampleListing = new Listing({
//         title: "My new Vila",
//         description:"Villa on a SunSet Beach",
//         price:1200,
//         location:"Calangut, Goa",
//         country:"INDIA",  
//     })

//     await sampleListing.save();
//     console.log("Sample was Saved");
//     res.send("Sussfull Testing");
// });

app.get("/", (req,res)=>{
    res.send("Working");
});

app.listen(port,()=>{
    console.log(`Listening to Port:${port}`);
});