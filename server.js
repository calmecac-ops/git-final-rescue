const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Calmecac Ops API Active'));

// WIP: Cambios rápidos en main sin revisar
const PORT = process.env.PORT || 3000;
app.listen(PORT);
