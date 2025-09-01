const { Pool, Client } = require('pg');

const Highnoons = "HIGHNOON's";


const encodedDbName = encodeURIComponent(Highnoons);

const connectionString = `postgresql://postgres:labaik1234@localhost:5432/${encodedDbName}`;

const client = new Client({
    connectionString: connectionString,
});

client.connect();

client.query('SELECT * FROM public."customers"', (err, res) => {
    console.log(err, res);
    client.end();
});


