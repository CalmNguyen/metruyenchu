const express = require("express");
const admin = require("./firebase");

const app = express();
app.use(express.json());

app.post("/verify-token", async (req, res) => {
    const { idToken } = req.body;

    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        return res.json({ message: "Authenticated", user: decodedToken });
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token", error });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));
