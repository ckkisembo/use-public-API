// import the relevant packages
import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

let API_URL = "https://restcountries.com/v3.1";

// use public folder to access the styles.css file
app.use(express.static("public"));

// middleware function to retrieve information submitted the client side
app.use(bodyParser.urlencoded({ extended: true }));

// create a route to invite clients to use the rest country API when seeking 
// country specific data

app.get("/", (req, res) => {
    res.render("index.ejs", { showTable: false });
});

// create a route to handle clients who enter region specific data based on a common denominator like language

app.get("/common", (req, res) => {
    res.render("common.ejs", {showResults: false});
});

// create a route to display on the home page the retrieved additional information on the  country 
app.post("/", async(req, res) => {           

    try {
        const searchTerm = req.body.search.trim();       
        let countryData = null;

        // Try searching by country name first
        try {
            const response = await axios.get(`${API_URL}/name/${searchTerm}`, {
                params: {
                    fields: "name,capital,cca3,population,timezones,latlng,area,languages,subregion,region,currencies,flags,maps",
                    fullText: false
                }
            });
            countryData = response.data[0]; // Get first match
        } catch (nameError) {
            // If name search fails, try by capital
            try {
                const response = await axios.get(`${API_URL}/capital/${searchTerm.toUpperCase()}`, {
                    params: {
                        fields: "name,capital,cca3,population,timezones,latlng,area,languages,subregion,region,currencies,flags,maps",
                    }
                });
                countryData = response.data[0];
            } catch (capitalError) {
                // If capital fails, try by country code
                const response = await axios.get(`${API_URL}/alpha/${searchTerm.toUpperCase()}`, {
                    params: {
                        fields: "name,capital,cca3,population,timezones,latlng,area,languages,subregion,region,currencies,flags,maps",
                    }
                });
                countryData = response.data;
            }
        }

        res.render("index.ejs", {
            country: countryData,
            showTable: true,
            autoRefresh: true 
        });

    } catch (error) {
        console.error("Error fetching data:", error);
        res.render("index.ejs", {
            error: "Country not found. Please try again.",
            showTable: false 
         });
    }      
});

// create a route to display on the region page the retrieved additional information on the region 
app.post("/common", async(req, res) => {        
    
    try  {
        const commonType = req.body.commonType;
        const commonValue = req.body.commonValue; 
        
        let results = [];
        let endpoint = "";
        
        // Determine which API endpoint to use
        switch(commonType) {
            case "currency":
                endpoint = `${API_URL}/currency/${commonValue}`;
                break;
            case "language":
                endpoint = `${API_URL}/lang/${commonValue}`;
                break;
            case "region":
                endpoint = `${API_URL}/region/${commonValue}`;
                break;
            case "subregion":
                endpoint = `${API_URL}/subregion/${commonValue}`;
                break;
            default:
                throw new Error("Invalid search type");
        }

        const response = await axios.get(endpoint, {
            params: {
                fields: "name,capital,population,maps,flags"
            }
        });
        
        results = response.data;
        
        res.render("common.ejs", {
            results: results,
            commonType: commonType,
            commonValue: commonValue,
            count: results.length,
            showResults: true
        });
    } catch (error) {
        console.error("Error fetching data:", error);
        res.render("common.ejs", {
            error: "No countries found. Please try again.",
            showResults: false
        });
    }    
});

app.listen(port, () => {
    console.log(`The server is running at port: ${port}`);
});