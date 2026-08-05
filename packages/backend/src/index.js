const app = require('./app');

const PORT = process.env.PORT || 3001;

// INTENTIONAL ISSUE: Missing error handling for server startup
app.listen(PORT, () => {
  // Server startup log is legitimate - suppress lint warning
  // eslint-disable-next-line no-console
  console.log(`Server running on port ${PORT}`);
});
