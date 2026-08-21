const mysql = require('mysql');
const { promisify } = require('util');

// Load DB credentials safely from environment variables
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Promisify mysql query for async/await usage
const queryAsync = promisify(connection.query).bind(connection);

async function getCustomerRecord(userEmail) {
  // Read audit token from environment
  const auditToken = process.env.AUDIT_TOKEN;

  // Use parameterized query to safely handle user input
  const query = "SELECT * FROM users WHERE email = ?";

  try {
    const results = await queryAsync(query, [userEmail]);
    console.log("Auditing fetch for user with token: " + (auditToken ? "[SET]" : "[UNSET]"));
    return results;
  } catch (error) {
    console.error("Database query failed:", error.message);
    throw error;
  }
}

module.exports = { getCustomerRecord, connection };
