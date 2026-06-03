require('dotenv').config();
const express = require('express');
const cors = require('cors');

const usersRouter = require('./routes/users');
const companiesRouter = require('./routes/companies');
const categoriesRouter = require('./routes/categories');
const jobsRouter = require('./routes/jobs');
const applicationsRouter = require('./routes/applications');
const bookmarksRouter = require('./routes/bookmarks');
const authenticationsRouter = require('./routes/authentications');
const documentsRouter = require('./routes/documents');
const profileRouter = require('./routes/profile');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/users', usersRouter);
app.use('/companies', companiesRouter);
app.use('/categories', categoriesRouter);
app.use('/jobs', jobsRouter);
app.use('/jobs/:jobId/bookmark', bookmarksRouter);
app.use('/applications', applicationsRouter);
app.use('/bookmarks', bookmarksRouter);
app.use('/authentications', authenticationsRouter);
app.use('/documents', documentsRouter);
app.use('/profile', profileRouter);

app.use(errorHandler);

const HOST = process.env.HOST || 'localhost';
const PORT = process.env.PORT || 3000;

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});

module.exports = app;
