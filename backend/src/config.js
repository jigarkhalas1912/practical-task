import dotenv from "dotenv-safe";

dotenv.config({
    path: "./.config/.env",
    example: "./.env.example",
    allowEmptyValues: true
})

const config = {
    PORT: process.env.PORT , 
    DB_URL : process.env.DB_URL
}

export default config;