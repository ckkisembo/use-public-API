# Using the Rest Countries RESTFUL API 
## About 
This project is built with the Express/Node.js platform, it uses the axios HTTP client to help any user to extract additional information from the rest Countries RESTFUL API about any country if the Country's alpha3code, full country name or capital city is known.</p>

It can also help a user determine the number and some additional information on countries that share an official language or use the same currency or fall within the same region or sub region.

# Table of Contents

## Features
- Search for any country by name, capital city, or alpha3code
- View additional information about country (population, capital, languages, etc.)
- Responsive design with Bootstrap
- Data powered by the REST Countries API

## Prerequisites
- Node.js (version 24.0.0 or higher)
- npm

## Installation

- Clone the repository
- Install dependencies e.g. 
```bash
    npm install
```
- Set up environment variables by creating .env file in the project's root directory and add all variables that should not be accessible to users of your app
 
# Usage
## Development mode
run the application in development mode using 
```bash
    nodemon index.js
```    

The server will start at [http://localhost:3000]

## API Reference
This application uses the [REST Countries API] [https://restcountries.com/] to fetch country data.

### API Endpoints Used

- `GET https://restcountries.com/v3.1/name/{name}` - Search country by name
- `GET https://restcountries.com/v3.1/all` - Get all countries
- `GET https://restcountries.com/v3.1/alpha/{code}` - Get country by code

**Note:**
I am using the Rest Countries RESTFUL API which is a public API that does not require user authorization or authentication 

For complete API documentation, visit: [https://restcountries.com/]

## Project Structure
29-capstone/
└── use-public-API/
    ├── node_modules/
    ├── public/
    │   ├── bootstrap.min.css
    │   └── styles.css
    ├── views/
    │   ├── partials/
    │   │   ├── footer.ejs
    │   │   └── header.ejs
    │   ├── common.ejs
    │   └── index.ejs
    ├── index.js
    ├── package-lock.json
    ├── package.json
    └── README.md

Technologies Used
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **EJS** - Template engine
- **Bootstrap** - CSS framework
- **REST Countries API** - Country data source

Contributions
Contributions are welcome!

- Fork the project
- Create your feature branch (git checkout -b feature/AmazingFeature)
- Commit your changes (git commit -m 'Add some AmazingFeature')
- Push to the branch (git push origin feature/AmazingFeature)
- Open a Pull Request

## Contact
- Kisembo Caroline:- ckisembo@gmail.com
- project link:- 

## Acknowledgements
UDEMY: Full Stack Development Course by Dr. Angela Yu