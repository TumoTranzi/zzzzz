const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456789',
  multipleStatements: true
});

const schemaPath = path.join(__dirname, 'schema.sql');
const schemaSql = fs.readFileSync(schemaPath, 'utf8');

const dbName = process.env.NODE_ENV === 'test' ? 'luct_reporting_test' : 'luct_reporting';
const sql = `
DROP DATABASE IF EXISTS ${dbName};
CREATE DATABASE ${dbName};
USE ${dbName};
${schemaSql}
`;

connection.query(sql, (err, results) => {
  if (err) {
    console.error('Error updating schema:', err);
  } else {
    console.log('Database schema updated successfully.');
  }
  connection.end();
});
