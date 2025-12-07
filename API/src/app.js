const express = require('express');
const casesRoutes = require('./v1/routes/casesRoutes');

const app = express();

const cors = require('cors');


app.use(express.json());
app.use(cors());

app.use('/api/v1/cases', casesRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});