const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Calmecac Ops API Active'));

// Parche oficial de producción
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log('Running on production port'));
