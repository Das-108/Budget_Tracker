import express from 'express';

const app = express()
const PORT= 8000

//middleware
app.use(express.json())

app.get("/", (_req, res) => {
    res.send("Budget Tracker API is running");
});

const startServer = () => {
    try { 
        app.listen(PORT, () => {
            console.log(`Server is lietening on ${PORT}`)
        });
    }catch (error) {
        console.error("error starting server:" , error)
    }
}

startServer()