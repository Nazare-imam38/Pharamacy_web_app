const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');


const app = express();
const port = 3031;

app.use(express.static(__dirname));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({
    secret: 'labaik1234',
    resave: true,
    saveUninitialized: true
}));

const Highnoons = "HIGHNOON's";
const encodedDbName = encodeURIComponent(Highnoons);
const connectionString = `postgresql://postgres:labaik1234@localhost:5432/${encodedDbName}`;

const pool = new Pool({
    connectionString: connectionString,
    max: 300,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

app.get("/form", (req, res) => {
    res.sendFile(__dirname + "/CONTACT US.html");
});

app.get("/products", (req, res) => {
    res.sendFile(__dirname + "/products(2).html");
});

app.get("/home", (req, res) => {
    if (!req.session.user) {
        
        res.redirect("/form");
    } else {
        res.sendFile(__dirname + "/home.html");
    }
});

app.post("/register", async (req, res) => {
    const { Name, Username, email, Password } = req.body;
console.log('Parsed data for registration:', { Name, Username, email, Password });


    console.log('Registration request received:', { Name, Username, email, Password });
    const client = await pool.connect();

    try {
        // Check if the username or email is already taken
        const checkUserQuery = 'SELECT * FROM "Register/login" WHERE "Username" = $1 OR "email" = $2';
        const checkUserValues = [Username, email];
        const userExists = await client.query(checkUserQuery, checkUserValues);

        if (userExists.rows.length > 0) {
            return res.status(400).send('Username or email already exists.');
        }

        // Hash the password before storing it in the database
        const hashedPassword = await bcrypt.hash(Password, 10);
        // Insert the new user into the database
        const insertUserQuery = 'INSERT INTO "Register/login" ("Name", "Username", "email", "Password") VALUES ($1, $2, $3, $4)';
        const insertUserValues = [Name, Username, email, hashedPassword];
        await client.query(insertUserQuery, insertUserValues);

        // Redirect to login after successful registration
        res.redirect("/form");
    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).send('Error during registration.');
    } finally {
        client.release();
    }
});

app.post("/login", async (req, res) => {
    const { loginUsername, loginPassword } = req.body;

    const client = await pool.connect();

    try {
        // Retrieve the user from the database based on the username or email
        const getUserQuery = 'SELECT * FROM "Register/login" WHERE "Username" = $1 OR "email" = $2';
        const getUserValues = [loginUsername, loginUsername]; // Check both username and email
        const user = await client.query(getUserQuery, getUserValues);

        if (user.rows.length === 0) {
            return res.status(401).send('Invalid username or password.');
        }

        // Compare the provided password with the hashed password from the database
        const isPasswordValid = await bcrypt.compare(loginPassword, user.rows[0].Password);

        if (!isPasswordValid) {
            return res.status(401).send('Invalid username or password.');
        }

        // Set a session variable to indicate the user is logged in
        req.session.user = user.rows[0].Username;

        // Redirect to home after successful login
        res.redirect("/home");
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).send('Error during login.');
    } finally {                           
        client.release();
    }
});


app.post("/products/search", async (req, res) => {
    const { productName } = req.body;

    const client = await pool.connect();

    try {
        const searchProductsQuery = `
            SELECT * FROM products
            WHERE LOWER("name") LIKE $1
               OR LOWER("manufacturer") LIKE $1
               OR LOWER("composition") LIKE $1
               OR LOWER("dosage_form") LIKE $1
        `;

        const searchProductsValues = [`%${productName.toLowerCase()}%`];
        const searchResults = await client.query(searchProductsQuery, searchProductsValues);

        res.json(searchResults.rows);
    } catch (error) {
        console.error('Error during product search:', error);
        res.status(500).send('Error during product search.');
    } finally {
        client.release();
    }
});
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.post('/add-to-cart', async (req, res) => {
    const { title, price } = req.body;

    // Assuming you have a 'cart' table with columns 'title' and 'price'
    const query = 'INSERT INTO cart (title, price) VALUES ($1, $2)';
    
    try {
        await pool.query(query, [title, price]);
        res.status(200).json({ success: true, message: 'Item added to cart successfully' });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});