/**
 * SQL Documentation Library - W3Schools Style Content (42 Topics)
 * Maps syntaxes, HTML mock tables, and runnable examples for SQLite, MySQL/MariaDB, and PostgreSQL.
 */

const SQLPracticeDocs = {
  topics: [
    { id: "intro", title: "1. SQL Intro" },
    { id: "select", title: "2. SQL SELECT" },
    { id: "select_distinct", title: "3. SQL SELECT DISTINCT" },
    { id: "where", title: "4. SQL WHERE (Filters)" },
    { id: "and", title: "5. SQL AND Operator" },
    { id: "or", title: "6. SQL OR Operator" },
    { id: "not", title: "7. SQL NOT Operator" },
    { id: "order_by", title: "8. SQL ORDER BY (Sort)" },
    { id: "insert_into", title: "9. SQL INSERT INTO" },
    { id: "update", title: "10. SQL UPDATE" },
    { id: "delete", title: "11. SQL DELETE" },
    { id: "limit", title: "12. SQL LIMIT" },
    { id: "limit_offset", title: "13. SQL LIMIT OFFSET" },
    { id: "between", title: "14. SQL BETWEEN" },
    { id: "in", title: "15. SQL IN" },
    { id: "like", title: "16. SQL LIKE (Wildcards)" },
    { id: "inner_join", title: "17. SQL INNER JOIN" },
    { id: "left_join", title: "18. SQL LEFT JOIN" },
    { id: "right_join", title: "19. SQL RIGHT JOIN" },
    { id: "full_join", title: "20. SQL FULL OUTER JOIN" },
    { id: "group_by", title: "21. SQL GROUP BY" },
    { id: "having", title: "22. SQL HAVING" },
    { id: "count", title: "23. SQL COUNT()" },
    { id: "sum", title: "24. SQL SUM()" },
    { id: "avg", title: "25. SQL AVG()" },
    { id: "min_max", title: "26. SQL MIN() & MAX()" },
    { id: "concat", title: "27. SQL CONCAT()" },
    { id: "string_case", title: "28. SQL UPPER() & LOWER()" },
    { id: "date_format", title: "29. SQL Date Formatting" },
    { id: "case_when", title: "30. SQL CASE WHEN" },
    { id: "row_number", title: "31. SQL ROW_NUMBER()" },
    { id: "rank_dense_rank", title: "32. SQL RANK() & DENSE_RANK()" },
    { id: "lag_lead", title: "33. SQL LAG() & LEAD()" },
    { id: "subquery", title: "34. SQL Subqueries" },
    { id: "exists", title: "35. SQL EXISTS" },
    { id: "union", title: "36. SQL UNION & UNION ALL" },
    { id: "intersect_except", title: "37. SQL INTERSECT & EXCEPT" },
    { id: "transactions", title: "38. SQL Transactions" },
    { id: "create_index", title: "39. SQL Indexes" },
    { id: "constraints", title: "40. SQL Constraints" },
    { id: "create_view", title: "41. SQL Views" },
    { id: "upsert", title: "42. SQL UPSERT (ON CONFLICT)" }
  ],
  content: {
    intro: {
      title: "SQL Introduction & Core Concepts",
      desc: "SQL (Structured Query Language) is the standard language designed for managing data held in a relational database management system (RDBMS). Relational databases organize data into tables consisting of rows and columns, similar to spreadsheets but optimized for millions of records and high speed queries.",
      mockTables: `
        <p>A relational database contains multiple linked tables. Below is our primary sample database structure used throughout the exercises:</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 200px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers</div>
            <table class="sample-table" style="width: 100%; font-size: 0.75rem;">
              <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
                <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
                <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 200px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> products</div>
            <table class="sample-table" style="width: 100%; font-size: 0.75rem;">
              <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
                <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "-- SQLite statements terminate with semicolons\nSELECT * FROM table_name;",
        mysql: "-- MySQL/MariaDB queries use similar syntax\nSELECT * FROM table_name;",
        postgresql: "-- PostgreSQL queries strictly validate types\nSELECT * FROM table_name;"
      },
      example: {
        sqlite: "SELECT * FROM customers;",
        mysql: "SELECT * FROM customers;",
        postgresql: "SELECT * FROM customers;"
      },
      runnable: {
        sqlite: "SELECT * FROM customers;",
        mysql: "SELECT * FROM customers;",
        postgresql: "SELECT * FROM customers;"
      },
      dialectNotes: `
        <p><strong>SQLite:</strong> Serverless, reads directly from a single disk file.</p>
        <p><strong>MySQL / MariaDB:</strong> Networked database server running on standard port 3306.</p>
        <p><strong>PostgreSQL:</strong> Highly typed enterprise-grade database engine.</p>
      `
    },
    select: {
      title: "SQL SELECT Statement",
      desc: "The <code>SELECT</code> statement is used to retrieve rows of data from one or more database tables. You can specify the exact column names you wish to retrieve, which minimizes data load and network traffic.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>contact_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Maria Anders</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo Emparedados</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno Taquería</td><td>Antonio Moreno</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT column1, column2 FROM table_name;",
        mysql: "SELECT column1, column2 FROM table_name;",
        postgresql: "SELECT column1, column2 FROM table_name;"
      },
      example: {
        sqlite: "SELECT customer_name, country FROM customers;",
        mysql: "SELECT customer_name, country FROM customers;",
        postgresql: "SELECT customer_name, country FROM customers;"
      },
      runnable: {
        sqlite: "SELECT customer_name, country FROM customers;",
        mysql: "SELECT customer_name, country FROM customers;",
        postgresql: "SELECT customer_name, country FROM customers;"
      },
      dialectNotes: `<p>All SQL engines support standard column selection identically. Use the wildcard <code>*</code> to select all columns: <code>SELECT * FROM customers;</code>.</p>`
    },
    select_distinct: {
      title: "SQL SELECT DISTINCT",
      desc: "The <code>SELECT DISTINCT</code> statement filters out duplicate rows from your query results, returning only unique values from the specified columns. It is useful for extracting unique identifiers or categories.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 300px;">
          <thead><tr><th>customer_id</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Germany</td></tr>
            <tr><td>2</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Mexico</td></tr>
            <tr><td>4</td><td>UK</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT DISTINCT column_name FROM table_name;",
        mysql: "SELECT DISTINCT column_name FROM table_name;",
        postgresql: "SELECT DISTINCT column_name FROM table_name;"
      },
      example: {
        sqlite: "SELECT DISTINCT country FROM customers;",
        mysql: "SELECT DISTINCT country FROM customers;",
        postgresql: "SELECT DISTINCT country FROM customers;"
      },
      runnable: {
        sqlite: "SELECT DISTINCT country FROM customers;",
        mysql: "SELECT DISTINCT country FROM customers;",
        postgresql: "SELECT DISTINCT country FROM customers;"
      },
      dialectNotes: `<p>DISTINCT applies to the combination of all selected fields. If multiple columns are selected, DISTINCT evaluates unique pairings.</p>`
    },
    where: {
      title: "SQL WHERE Clause",
      desc: "The <code>WHERE</code> clause is used to filter records. It extracts only those rows that satisfy a specified logical condition. The WHERE clause is placed after the FROM clause and before any grouping or sorting clauses.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT column_name FROM table_name WHERE condition;",
        mysql: "SELECT column_name FROM table_name WHERE condition;",
        postgresql: "SELECT column_name FROM table_name WHERE condition;"
      },
      example: {
        sqlite: "SELECT * FROM products WHERE price > 15.00;",
        mysql: "SELECT * FROM products WHERE price > 15.00;",
        postgresql: "SELECT * FROM products WHERE price > 15.00;"
      },
      runnable: {
        sqlite: "SELECT * FROM products WHERE price > 15.00;",
        mysql: "SELECT * FROM products WHERE price > 15.00;",
        postgresql: "SELECT * FROM products WHERE price > 15.00;"
      },
      dialectNotes: `<p>Conditions can compare numbers, dates, or strings. String literals must be enclosed in single quotes (e.g. <code>WHERE country = 'Mexico'</code>).</p>`
    },
    and: {
      title: "SQL AND Operator",
      desc: "The <code>AND</code> operator is used inside the <code>WHERE</code> clause to combine multiple conditions. It filters records that satisfy **all** conditions specified. If any single condition evaluates to false, the row is excluded.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 450px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th><th>stock</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td><td>39</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td><td>17</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td><td>13</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT column_name FROM table_name WHERE cond1 AND cond2;",
        mysql: "SELECT column_name FROM table_name WHERE cond1 AND cond2;",
        postgresql: "SELECT column_name FROM table_name WHERE cond1 AND cond2;"
      },
      example: {
        sqlite: "SELECT * FROM products WHERE price > 10.00 AND stock < 30;",
        mysql: "SELECT * FROM products WHERE price > 10.00 AND stock < 30;",
        postgresql: "SELECT * FROM products WHERE price > 10.00 AND stock < 30;"
      },
      runnable: {
        sqlite: "SELECT * FROM products WHERE price > 10.00 AND stock < 30;",
        mysql: "SELECT * FROM products WHERE price > 10.00 AND stock < 30;",
        postgresql: "SELECT * FROM products WHERE price > 10.00 AND stock < 30;"
      },
      dialectNotes: `<p>You can chain multiple <code>AND</code> operators together to refine your criteria: <code>WHERE cond1 AND cond2 AND cond3</code>.</p>`
    },
    or: {
      title: "SQL OR Operator",
      desc: "The <code>OR</code> operator combines multiple filter conditions inside the <code>WHERE</code> clause, returning rows that satisfy **at least one** of the conditions. If any condition evaluates to true, the row is included.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
            <tr><td>4</td><td>Around the Horn</td><td>UK</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT column_name FROM table_name WHERE cond1 OR cond2;",
        mysql: "SELECT column_name FROM table_name WHERE cond1 OR cond2;",
        postgresql: "SELECT column_name FROM table_name WHERE cond1 OR cond2;"
      },
      example: {
        sqlite: "SELECT * FROM customers WHERE country = 'Germany' OR country = 'Mexico';",
        mysql: "SELECT * FROM customers WHERE country = 'Germany' OR country = 'Mexico';",
        postgresql: "SELECT * FROM customers WHERE country = 'Germany' OR country = 'Mexico';"
      },
      runnable: {
        sqlite: "SELECT * FROM customers WHERE country = 'Germany' OR country = 'Mexico';",
        mysql: "SELECT * FROM customers WHERE country = 'Germany' OR country = 'Mexico';",
        postgresql: "SELECT * FROM customers WHERE country = 'Germany' OR country = 'Mexico';"
      },
      dialectNotes: `<p>Use parentheses when mixing <code>AND</code> and <code>OR</code> operators to enforce operator precedence: <code>WHERE price > 10 AND (category = 'A' OR category = 'B')</code>.</p>`
    },
    not: {
      title: "SQL NOT Operator",
      desc: "The <code>NOT</code> operator is placed before a filter condition to negate it. It returns all rows where the specified condition evaluates to **false**.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT column_name FROM table_name WHERE NOT condition;",
        mysql: "SELECT column_name FROM table_name WHERE NOT condition;",
        postgresql: "SELECT column_name FROM table_name WHERE NOT condition;"
      },
      example: {
        sqlite: "SELECT * FROM customers WHERE NOT country = 'Germany';",
        mysql: "SELECT * FROM customers WHERE NOT country = 'Germany';",
        postgresql: "SELECT * FROM customers WHERE NOT country = 'Germany';"
      },
      runnable: {
        sqlite: "SELECT * FROM customers WHERE NOT country = 'Germany';",
        mysql: "SELECT * FROM customers WHERE NOT country = 'Germany';",
        postgresql: "SELECT * FROM customers WHERE NOT country = 'Germany';"
      },
      dialectNotes: `<p>NOT can be combined with other operators like <code>LIKE</code>, <code>BETWEEN</code>, or <code>IN</code> (e.g. <code>WHERE country NOT IN ('Germany', 'Mexico')</code>).</p>`
    },
    order_by: {
      title: "SQL ORDER BY (Sort)",
      desc: "The <code>ORDER BY</code> clause is used to sort the result-set in ascending or descending order. It sorts results in ascending order (<code>ASC</code>) by default. To sort in descending order, use the <code>DESC</code> keyword.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT columns FROM table ORDER BY column1 ASC|DESC, column2 ASC|DESC;",
        mysql: "SELECT columns FROM table ORDER BY column1 ASC|DESC, column2 ASC|DESC;",
        postgresql: "SELECT columns FROM table ORDER BY column1 ASC|DESC, column2 ASC|DESC;"
      },
      example: {
        sqlite: "SELECT * FROM products ORDER BY price DESC, product_name ASC;",
        mysql: "SELECT * FROM products ORDER BY price DESC, product_name ASC;",
        postgresql: "SELECT * FROM products ORDER BY price DESC, product_name ASC;"
      },
      runnable: {
        sqlite: "SELECT * FROM products ORDER BY price DESC, product_name ASC;",
        mysql: "SELECT * FROM products ORDER BY price DESC, product_name ASC;",
        postgresql: "SELECT * FROM products ORDER BY price DESC, product_name ASC;"
      },
      dialectNotes: `<p>All databases allow sorting by multiple columns, sorting left-to-right. You can also reference columns by their select ordinal position (e.g., <code>ORDER BY 2 DESC</code>).</p>`
    },
    insert_into: {
      title: "SQL INSERT INTO Statement",
      desc: "The <code>INSERT INTO</code> statement is used to insert new records into a database table. You can specify both column lists and values, or omit the column list if you provide values for all columns in the exact order they are defined in the schema.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Before Insert)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th><th>stock</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td><td>39</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td><td>17</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "INSERT INTO table_name (col1, col2) VALUES (val1, val2);",
        mysql: "INSERT INTO table_name (col1, col2) VALUES (val1, val2);",
        postgresql: "INSERT INTO table_name (col1, col2) VALUES (val1, val2);"
      },
      example: {
        sqlite: "INSERT INTO products (product_id, product_name, price, stock) VALUES (4, 'Green Tea', 5.50, 60);",
        mysql: "INSERT INTO products (product_id, product_name, price, stock) VALUES (4, 'Green Tea', 5.50, 60);",
        postgresql: "INSERT INTO products (product_id, product_name, price, stock) VALUES (4, 'Green Tea', 5.50, 60);"
      },
      runnable: {
        sqlite: "INSERT INTO products (product_id, product_name, price, stock) VALUES (4, 'Green Tea', 5.50, 60);\nSELECT * FROM products;",
        mysql: "INSERT INTO products (product_id, product_name, price, stock) VALUES (4, 'Green Tea', 5.50, 60);\nSELECT * FROM products;",
        postgresql: "INSERT INTO products (product_id, product_name, price, stock) VALUES (4, 'Green Tea', 5.50, 60);\nSELECT * FROM products;"
      },
      dialectNotes: `<p>In PostgreSQL, inserting requires exact data type matching. Values must be explicitly cast if types differ (e.g. <code>'5.50'::DECIMAL</code>). MySQL and SQLite are more lenient.</p>`
    },
    update: {
      title: "SQL UPDATE Statement",
      desc: "The <code>UPDATE</code> statement is used to modify existing records in a table. It is critical to use a <code>WHERE</code> clause inside your UPDATE statement; if the WHERE clause is omitted, all records in the table will be updated!",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "UPDATE table_name SET col1 = val1, col2 = val2 WHERE condition;",
        mysql: "UPDATE table_name SET col1 = val1, col2 = val2 WHERE condition;",
        postgresql: "UPDATE table_name SET col1 = val1, col2 = val2 WHERE condition;"
      },
      example: {
        sqlite: "UPDATE customers SET country = 'Germany' WHERE customer_id = 2;",
        mysql: "UPDATE customers SET country = 'Germany' WHERE customer_id = 2;",
        postgresql: "UPDATE customers SET country = 'Germany' WHERE customer_id = 2;"
      },
      runnable: {
        sqlite: "UPDATE customers SET country = 'Germany' WHERE customer_id = 2;\nSELECT * FROM customers;",
        mysql: "UPDATE customers SET country = 'Germany' WHERE customer_id = 2;\nSELECT * FROM customers;",
        postgresql: "UPDATE customers SET country = 'Germany' WHERE customer_id = 2;\nSELECT * FROM customers;"
      },
      dialectNotes: `<p>Be careful: updating a primary key column is discouraged if foreign key constraints cascade or block the modification.</p>`
    },
    delete: {
      title: "SQL DELETE Statement",
      desc: "The <code>DELETE</code> statement removes existing records from a table. Just like the UPDATE statement, the <code>WHERE</code> clause is crucial: omitting it will delete all rows inside the table!",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "DELETE FROM table_name WHERE condition;",
        mysql: "DELETE FROM table_name WHERE condition;",
        postgresql: "DELETE FROM table_name WHERE condition;"
      },
      example: {
        sqlite: "DELETE FROM customers WHERE customer_id = 1;",
        mysql: "DELETE FROM customers WHERE customer_id = 1;",
        postgresql: "DELETE FROM customers WHERE customer_id = 1;"
      },
      runnable: {
        sqlite: "DELETE FROM customers WHERE customer_id = 1;\nSELECT * FROM customers;",
        mysql: "DELETE FROM customers WHERE customer_id = 1;\nSELECT * FROM customers;",
        postgresql: "DELETE FROM customers WHERE customer_id = 1;\nSELECT * FROM customers;"
      },
      dialectNotes: `<p>To delete all records without removing the table structure, use <code>TRUNCATE TABLE table_name;</code> in MySQL and PostgreSQL, which is faster than <code>DELETE FROM</code>. SQLite does not support TRUNCATE and requires standard <code>DELETE FROM</code>.</p>`
    },
    limit: {
      title: "SQL LIMIT (Row Counts)",
      desc: "The <code>LIMIT</code> clause restricts the maximum number of rows returned by a query. This is critical for performance when querying large tables.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT columns FROM table LIMIT row_count;",
        mysql: "SELECT columns FROM table LIMIT row_count;",
        postgresql: "SELECT columns FROM table FETCH FIRST row_count ROWS ONLY;"
      },
      example: {
        sqlite: "SELECT * FROM customers LIMIT 2;",
        mysql: "SELECT * FROM customers LIMIT 2;",
        postgresql: "SELECT * FROM customers FETCH FIRST 2 ROWS ONLY;"
      },
      runnable: {
        sqlite: "SELECT * FROM customers LIMIT 2;",
        mysql: "SELECT * FROM customers LIMIT 2;",
        postgresql: "SELECT * FROM customers LIMIT 2;"
      },
      dialectNotes: `
        <p><strong>SQLite/MySQL:</strong> Use the <code>LIMIT [n]</code> syntax at the end of the query.</p>
        <p><strong>PostgreSQL:</strong> Standard SQL uses <code>FETCH FIRST [n] ROWS ONLY</code> which PostgreSQL natively prefers, although it accepts LIMIT as a shorthand.</p>
      `
    },
    limit_offset: {
      title: "SQL LIMIT & OFFSET (Pagination)",
      desc: "Combining <code>LIMIT</code> with <code>OFFSET</code> enables pagination. The OFFSET clause tells the query planner to skip a specified number of rows before beginning to return results.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
            <tr><td>4</td><td>Around the Horn</td><td>UK</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT columns FROM table LIMIT row_count OFFSET offset_count;",
        mysql: "SELECT columns FROM table LIMIT row_count OFFSET offset_count;",
        postgresql: "SELECT columns FROM table OFFSET offset_count ROWS FETCH FIRST row_count ROWS ONLY;"
      },
      example: {
        sqlite: "SELECT * FROM customers LIMIT 2 OFFSET 2;",
        mysql: "SELECT * FROM customers LIMIT 2 OFFSET 2;",
        postgresql: "SELECT * FROM customers OFFSET 2 ROWS FETCH FIRST 2 ROWS ONLY;"
      },
      runnable: {
        sqlite: "SELECT * FROM customers LIMIT 2 OFFSET 2;",
        mysql: "SELECT * FROM customers LIMIT 2 OFFSET 2;",
        postgresql: "SELECT * FROM customers LIMIT 2 OFFSET 2;"
      },
      dialectNotes: `<p>In PostgreSQL, the standard pagination syntax is <code>OFFSET 2 ROWS FETCH NEXT 2 ROWS ONLY</code>. MySQL and SQLite support <code>LIMIT 2 OFFSET 2</code> natively.</p>`
    },
    between: {
      title: "SQL BETWEEN Operator",
      desc: "The <code>BETWEEN</code> operator filters values within a given range. The range is **inclusive** (meaning the start and end values are included in the results).",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT columns FROM table WHERE column BETWEEN val1 AND val2;",
        mysql: "SELECT columns FROM table WHERE column BETWEEN val1 AND val2;",
        postgresql: "SELECT columns FROM table WHERE column BETWEEN val1 AND val2;"
      },
      example: {
        sqlite: "SELECT * FROM products WHERE price BETWEEN 10.00 AND 18.00;",
        mysql: "SELECT * FROM products WHERE price BETWEEN 10.00 AND 18.00;",
        postgresql: "SELECT * FROM products WHERE price BETWEEN 10.00 AND 18.00;"
      },
      runnable: {
        sqlite: "SELECT * FROM products WHERE price BETWEEN 10.00 AND 18.00;",
        mysql: "SELECT * FROM products WHERE price BETWEEN 10.00 AND 18.00;",
        postgresql: "SELECT * FROM products WHERE price BETWEEN 10.00 AND 18.00;"
      },
      dialectNotes: `<p>BETWEEN works on numbers, text (alphabetical range), and dates. Note: when comparing dates, time portions can affect the inclusive boundary evaluation.</p>`
    },
    in: {
      title: "SQL IN Operator",
      desc: "The <code>IN</code> operator allows you to specify multiple values in a <code>WHERE</code> clause. It is a shorthand for multiple OR conditions, making queries shorter and easier to read.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
            <tr><td>4</td><td>Around the Horn</td><td>UK</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT columns FROM table WHERE column IN (val1, val2, ...);",
        mysql: "SELECT columns FROM table WHERE column IN (val1, val2, ...);",
        postgresql: "SELECT columns FROM table WHERE column IN (val1, val2, ...);"
      },
      example: {
        sqlite: "SELECT * FROM customers WHERE country IN ('Germany', 'UK');",
        mysql: "SELECT * FROM customers WHERE country IN ('Germany', 'UK');",
        postgresql: "SELECT * FROM customers WHERE country IN ('Germany', 'UK');"
      },
      runnable: {
        sqlite: "SELECT * FROM customers WHERE country IN ('Germany', 'UK');",
        mysql: "SELECT * FROM customers WHERE country IN ('Germany', 'UK');",
        postgresql: "SELECT * FROM customers WHERE country IN ('Germany', 'UK');"
      },
      dialectNotes: `<p>The IN operator can also contain a subquery returning a list of values, e.g. <code>WHERE customer_id IN (SELECT customer_id FROM orders)</code>.</p>`
    },
    like: {
      title: "SQL LIKE & Wildcards",
      desc: "The <code>LIKE</code> operator is used in a <code>WHERE</code> clause to search for a specified pattern in a string column. It utilizes two standard wildcards:<br> - <code>%</code>: Matches zero, one, or multiple characters.<br> - <code>_</code>: Matches exactly one single character.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Around the Horn</td><td>UK</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT columns FROM table WHERE column LIKE 'pattern';",
        mysql: "SELECT columns FROM table WHERE column LIKE 'pattern';",
        postgresql: "SELECT columns FROM table WHERE column LIKE 'pattern';"
      },
      example: {
        sqlite: "SELECT * FROM customers WHERE customer_name LIKE 'A%';",
        mysql: "SELECT * FROM customers WHERE customer_name LIKE 'A%';",
        postgresql: "SELECT * FROM customers WHERE customer_name LIKE 'A%';"
      },
      runnable: {
        sqlite: "SELECT * FROM customers WHERE customer_name LIKE 'A%';",
        mysql: "SELECT * FROM customers WHERE customer_name LIKE 'A%';",
        postgresql: "SELECT * FROM customers WHERE customer_name LIKE 'A%';"
      },
      dialectNotes: `
        <p><strong>PostgreSQL:</strong> The <code>LIKE</code> operator is strictly case-sensitive. To search case-insensitively, you must use <code>ILIKE</code>: <code>WHERE customer_name ILIKE 'a%'</code>.</p>
        <p><strong>MySQL / SQLite:</strong> <code>LIKE</code> is case-insensitive by default for ASCII strings.</p>
      `
    },
    inner_join: {
      title: "SQL INNER JOIN",
      desc: "The <code>INNER JOIN</code> keyword selects records that have matching values in both tables. If a row in the left table does not have a corresponding match in the right table (or vice versa), that row is omitted from the result-set.",
      mockTables: `
        <p>Target Tables:</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>customer_id</th><th>customer_name</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Alfreds</td></tr>
                <tr><td>2</td><td>Ana Trujillo</td></tr>
                <tr><td>5</td><td>Berglunds</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>order_id</th><th>customer_id</th></tr></thead>
              <tbody>
                <tr><td>10248</td><td>1</td></tr>
                <tr><td>10249</td><td>3</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "SELECT columns FROM t1 INNER JOIN t2 ON t1.key = t2.key;",
        mysql: "SELECT columns FROM t1 INNER JOIN t2 ON t1.key = t2.key;",
        postgresql: "SELECT columns FROM t1 INNER JOIN t2 ON t1.key = t2.key;"
      },
      example: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id;"
      },
      runnable: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id;"
      },
      dialectNotes: `<p>All relational databases implement INNER JOIN identically. The keyword <code>JOIN</code> defaults to <code>INNER JOIN</code> if omitted.</p>`
    },
    left_join: {
      title: "SQL LEFT JOIN",
      desc: "The <code>LEFT JOIN</code> (or <code>LEFT OUTER JOIN</code>) keyword returns all records from the left table, and the matched records from the right table. If no match is found in the right table, columns from the right table are returned as <code>NULL</code>.",
      mockTables: `
        <p>Target Tables (Customer 2 'Ana Trujillo' and Customer 5 'Berglunds' have no orders):</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>customer_id</th><th>customer_name</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Alfreds</td></tr>
                <tr><td>2</td><td>Ana Trujillo</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>order_id</th><th>customer_id</th></tr></thead>
              <tbody>
                <tr><td>10248</td><td>1</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "SELECT columns FROM t1 LEFT JOIN t2 ON t1.key = t2.key;",
        mysql: "SELECT columns FROM t1 LEFT JOIN t2 ON t1.key = t2.key;",
        postgresql: "SELECT columns FROM t1 LEFT JOIN t2 ON t1.key = t2.key;"
      },
      example: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;"
      },
      runnable: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;"
      },
      dialectNotes: `<p>Standard compliance is identical across SQLite, MySQL, and PostgreSQL. Null values can be converted to fallbacks using functions like <code>COALESCE(o.order_id, 'No Orders')</code>.</p>`
    },
    right_join: {
      title: "SQL RIGHT JOIN",
      desc: "The <code>RIGHT JOIN</code> keyword returns all records from the right table, and the matched records from the left table. If there is no match in the left table for a row, the left table's columns are returned as <code>NULL</code>.",
      mockTables: `
        <p>Target Tables (Order 10250 refers to Customer ID 4, which is not in our customers subset):</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>customer_id</th><th>customer_name</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Alfreds</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>order_id</th><th>customer_id</th></tr></thead>
              <tbody>
                <tr><td>10248</td><td>1</td></tr>
                <tr><td>10250</td><td>4</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "SELECT columns FROM t1 RIGHT JOIN t2 ON t1.key = t2.key;",
        mysql: "SELECT columns FROM t1 RIGHT JOIN t2 ON t1.key = t2.key;",
        postgresql: "SELECT columns FROM t1 RIGHT JOIN t2 ON t1.key = t2.key;"
      },
      example: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c RIGHT JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c RIGHT JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c RIGHT JOIN orders o ON c.customer_id = o.customer_id;"
      },
      runnable: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c RIGHT JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c RIGHT JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c RIGHT JOIN orders o ON c.customer_id = o.customer_id;"
      },
      dialectNotes: `
        <p><strong>SQLite:</strong> SQLite added native support for RIGHT JOIN starting with version 3.39.0 (released in 2022). In older versions of SQLite, RIGHT JOIN was simulated by swapping the tables and running a LEFT JOIN instead.</p>
        <p><strong>MySQL & PostgreSQL:</strong> Full native support has always been present.</p>
      `
    },
    full_join: {
      title: "SQL FULL OUTER JOIN",
      desc: "The <code>FULL OUTER JOIN</code> keyword returns all records when there is a match in either left or right table. If a row in the left table has no match in the right table, or if a row in the right table has no match in the left table, those unmatched rows are padded with <code>NULL</code>.",
      mockTables: `
        <p>Visualizing Left/Right unions:</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>customer_id</th><th>customer_name</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Alfreds</td></tr>
                <tr><td>2</td><td>Ana Trujillo</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>order_id</th><th>customer_id</th></tr></thead>
              <tbody>
                <tr><td>10248</td><td>1</td></tr>
                <tr><td>10250</td><td>4</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "SELECT columns FROM t1 FULL OUTER JOIN t2 ON t1.key = t2.key;",
        mysql: "SELECT columns FROM t1 FULL OUTER JOIN t2 ON t1.key = t2.key;",
        postgresql: "SELECT columns FROM t1 FULL OUTER JOIN t2 ON t1.key = t2.key;"
      },
      example: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c FULL JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c FULL JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c FULL JOIN orders o ON c.customer_id = o.customer_id;"
      },
      runnable: {
        sqlite: "SELECT c.customer_name, o.order_id FROM customers c FULL JOIN orders o ON c.customer_id = o.customer_id;",
        mysql: "SELECT c.customer_name, o.order_id FROM customers c FULL JOIN orders o ON c.customer_id = o.customer_id;",
        postgresql: "SELECT c.customer_name, o.order_id FROM customers c FULL JOIN orders o ON c.customer_id = o.customer_id;"
      },
      dialectNotes: `
        <p><strong>SQLite:</strong> FULL OUTER JOIN is natively supported starting in version 3.39.0.</p>
        <p><strong>MySQL / MariaDB:</strong> MySQL **does not** support FULL OUTER JOIN natively. It must be simulated by combining a LEFT JOIN and a RIGHT JOIN via UNION: 
        <code>SELECT... LEFT JOIN ... UNION SELECT... RIGHT JOIN ...</code>.</p>
        <p><strong>PostgreSQL:</strong> Fully standard compliant and supports FULL OUTER JOIN out of the box.</p>
      `
    },
    group_by: {
      title: "SQL GROUP BY Clause",
      desc: "The <code>GROUP BY</code> clause groups rows that have the same values into summary rows (e.g. 'find the number of customers in each country'). It is used in conjunction with aggregate functions (<code>COUNT()</code>, <code>MAX()</code>, <code>MIN()</code>, <code>SUM()</code>, <code>AVG()</code>).",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT column, COUNT(*) FROM table GROUP BY column;",
        mysql: "SELECT column, COUNT(*) FROM table GROUP BY column;",
        postgresql: "SELECT column, COUNT(*) FROM table GROUP BY column;"
      },
      example: {
        sqlite: "SELECT country, COUNT(*) AS customer_count FROM customers GROUP BY country;",
        mysql: "SELECT country, COUNT(*) AS customer_count FROM customers GROUP BY country;",
        postgresql: "SELECT country, COUNT(*) AS customer_count FROM customers GROUP BY country;"
      },
      runnable: {
        sqlite: "SELECT country, COUNT(*) AS customer_count FROM customers GROUP BY country;",
        mysql: "SELECT country, COUNT(*) AS customer_count FROM customers GROUP BY country;",
        postgresql: "SELECT country, COUNT(*) AS customer_count FROM customers GROUP BY country;"
      },
      dialectNotes: `<p>In PostgreSQL and strict MySQL, any column in the SELECT projection that is not aggregated *must* be included in the GROUP BY clause, otherwise an execution crash occurs. SQLite is historically more lax, though standard practices should always be followed.</p>`
    },
    having: {
      title: "SQL HAVING Clause",
      desc: "The <code>HAVING</code> clause was added to SQL because the <code>WHERE</code> keyword cannot be used with aggregate functions. HAVING filters groups *after* aggregation has occurred, whereas WHERE filters rows *before* aggregation.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
            <tr><td>3</td><td>Antonio Moreno</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT col, COUNT(*) FROM table GROUP BY col HAVING COUNT(*) > value;",
        mysql: "SELECT col, COUNT(*) FROM table GROUP BY col HAVING COUNT(*) > value;",
        postgresql: "SELECT col, COUNT(*) FROM table GROUP BY col HAVING COUNT(*) > value;"
      },
      example: {
        sqlite: "SELECT country, COUNT(*) AS total FROM customers GROUP BY country HAVING COUNT(*) > 1;",
        mysql: "SELECT country, COUNT(*) AS total FROM customers GROUP BY country HAVING COUNT(*) > 1;",
        postgresql: "SELECT country, COUNT(*) AS total FROM customers GROUP BY country HAVING COUNT(*) > 1;"
      },
      runnable: {
        sqlite: "SELECT country, COUNT(*) AS total FROM customers GROUP BY country HAVING COUNT(*) > 1;",
        mysql: "SELECT country, COUNT(*) AS total FROM customers GROUP BY country HAVING COUNT(*) > 1;",
        postgresql: "SELECT country, COUNT(*) AS total FROM customers GROUP BY country HAVING COUNT(*) > 1;"
      },
      dialectNotes: `<p>All relational databases support HAVING identically. You can refer to aggregate expressions or aliases directly inside the HAVING clause (e.g. <code>HAVING total > 1</code> in MySQL/SQLite, though standard PostgreSQL prefers matching the function <code>HAVING COUNT(*) > 1</code>).</p>`
    },
    count: {
      title: "SQL COUNT() Function",
      desc: "The <code>COUNT()</code> function returns the number of rows matching the query criteria. It can take a wildcard <code>COUNT(*)</code> to count all rows, or a column name <code>COUNT(column_name)</code> to count only non-NULL entries.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT COUNT(column) FROM table_name;",
        mysql: "SELECT COUNT(column) FROM table_name;",
        postgresql: "SELECT COUNT(column) FROM table_name;"
      },
      example: {
        sqlite: "SELECT COUNT(*) AS total_products FROM products;",
        mysql: "SELECT COUNT(*) AS total_products FROM products;",
        postgresql: "SELECT COUNT(*) AS total_products FROM products;"
      },
      runnable: {
        sqlite: "SELECT COUNT(*) AS total_products FROM products;",
        mysql: "SELECT COUNT(*) AS total_products FROM products;",
        postgresql: "SELECT COUNT(*) AS total_products FROM products;"
      },
      dialectNotes: `<p>To count only unique non-duplicate values, combine with DISTINCT: <code>COUNT(DISTINCT country)</code>. All dialects support this.</p>`
    },
    sum: {
      title: "SQL SUM() Function",
      desc: "The <code>SUM()</code> function returns the total sum of a numeric column. It ignores any NULL values present in the column.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>order_id</th><th>customer_id</th><th>total_amount</th></tr></thead>
          <tbody>
            <tr><td>10248</td><td>1</td><td>440.00</td></tr>
            <tr><td>10249</td><td>3</td><td>1863.40</td></tr>
            <tr><td>10250</td><td>4</td><td>155.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT SUM(numeric_column) FROM table_name;",
        mysql: "SELECT SUM(numeric_column) FROM table_name;",
        postgresql: "SELECT SUM(numeric_column) FROM table_name;"
      },
      example: {
        sqlite: "SELECT SUM(total_amount) AS revenue FROM orders;",
        mysql: "SELECT SUM(total_amount) AS revenue FROM orders;",
        postgresql: "SELECT SUM(total_amount) AS revenue FROM orders;"
      },
      runnable: {
        sqlite: "SELECT SUM(total_amount) AS revenue FROM orders;",
        mysql: "SELECT SUM(total_amount) AS revenue FROM orders;",
        postgresql: "SELECT SUM(total_amount) AS revenue FROM orders;"
      },
      dialectNotes: `<p>If the table is empty or all aggregated rows are NULL, <code>SUM()</code> returns <code>NULL</code> (not zero). Coalesce can be used to set a fallback: <code>COALESCE(SUM(total_amount), 0.00)</code>.</p>`
    },
    avg: {
      title: "SQL AVG() Function",
      desc: "The <code>AVG()</code> function returns the average value of a numeric column. It ignores NULL values completely.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT AVG(numeric_column) FROM table_name;",
        mysql: "SELECT AVG(numeric_column) FROM table_name;",
        postgresql: "SELECT AVG(numeric_column) FROM table_name;"
      },
      example: {
        sqlite: "SELECT AVG(price) AS average_price FROM products;",
        mysql: "SELECT AVG(price) AS average_price FROM products;",
        postgresql: "SELECT AVG(price) AS average_price FROM products;"
      },
      runnable: {
        sqlite: "SELECT AVG(price) AS average_price FROM products;",
        mysql: "SELECT AVG(price) AS average_price FROM products;",
        postgresql: "SELECT AVG(price) AS average_price FROM products;"
      },
      dialectNotes: `<p>In PostgreSQL, taking the average of an integer column will return a numeric/decimal average. In some older databases, integer averages truncate. Rounding is often used: <code>ROUND(AVG(price), 2)</code>.</p>`
    },
    min_max: {
      title: "SQL MIN() & MAX() Functions",
      desc: "The <code>MIN()</code> function returns the smallest value in a selected column, and the <code>MAX()</code> function returns the largest value. Both functions ignore NULL values.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT MIN(col), MAX(col) FROM table_name;",
        mysql: "SELECT MIN(col), MAX(col) FROM table_name;",
        postgresql: "SELECT MIN(col), MAX(col) FROM table_name;"
      },
      example: {
        sqlite: "SELECT MIN(price) AS lowest, MAX(price) AS highest FROM products;",
        mysql: "SELECT MIN(price) AS lowest, MAX(price) AS highest FROM products;",
        postgresql: "SELECT MIN(price) AS lowest, MAX(price) AS highest FROM products;"
      },
      runnable: {
        sqlite: "SELECT MIN(price) AS lowest, MAX(price) AS highest FROM products;",
        mysql: "SELECT MIN(price) AS lowest, MAX(price) AS highest FROM products;",
        postgresql: "SELECT MIN(price) AS lowest, MAX(price) AS highest FROM products;"
      },
      dialectNotes: `<p>MIN and MAX can operate on numeric, string (alphabetical sorting order), and date/time columns. All database systems support these standard functions.</p>`
    },
    concat: {
      title: "SQL CONCAT() Function",
      desc: "The <code>CONCAT()</code> function aggregates or combines multiple strings into a single text value. Combining names or formatting descriptions dynamically relies on this operator.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT col1 || ' ' || col2 FROM table;",
        mysql: "SELECT CONCAT(col1, ' ', col2) FROM table;",
        postgresql: "SELECT CONCAT(col1, ' ', col2) FROM table;"
      },
      example: {
        sqlite: "SELECT customer_name || ' (Loc: ' || country || ')' AS label FROM customers;",
        mysql: "SELECT CONCAT(customer_name, ' (Loc: ', country, ')') AS label FROM customers;",
        postgresql: "SELECT CONCAT(customer_name, ' (Loc: ', country, ')') AS label FROM customers;"
      },
      runnable: {
        sqlite: "SELECT CONCAT(customer_name, ' (Loc: ', country, ')') AS label FROM customers;",
        mysql: "SELECT CONCAT(customer_name, ' (Loc: ', country, ')') AS label FROM customers;",
        postgresql: "SELECT CONCAT(customer_name, ' (Loc: ', country, ')') AS label FROM customers;"
      },
      dialectNotes: `
        <p><strong>SQLite:</strong> SQLite uses the string concatenation operator double-pipe (<code>||</code>) natively. Standard SQL's <code>CONCAT()</code> function is registered in our virtual SQLite playground to match MySQL/Postgres behavior.</p>
        <p><strong>MySQL / PostgreSQL:</strong> Native <code>CONCAT(a, b, c)</code> is standard.</p>
      `
    },
    string_case: {
      title: "SQL UPPER() & LOWER() Functions",
      desc: "The <code>UPPER()</code> and <code>LOWER()</code> functions convert case formatting of text values. This is essential for uniform user output formatting and case-insensitive text matching.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_id</th><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Alfreds Futterkiste</td><td>Germany</td></tr>
            <tr><td>2</td><td>Ana Trujillo</td><td>Mexico</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT UPPER(column), LOWER(column) FROM table_name;",
        mysql: "SELECT UPPER(column), LOWER(column) FROM table_name;",
        postgresql: "SELECT UPPER(column), LOWER(column) FROM table_name;"
      },
      example: {
        sqlite: "SELECT UPPER(customer_name) AS loud_name, LOWER(country) AS country_code FROM customers;",
        mysql: "SELECT UPPER(customer_name) AS loud_name, LOWER(country) AS country_code FROM customers;",
        postgresql: "SELECT UPPER(customer_name) AS loud_name, LOWER(country) AS country_code FROM customers;"
      },
      runnable: {
        sqlite: "SELECT UPPER(customer_name) AS loud_name, LOWER(country) AS country_code FROM customers;",
        mysql: "SELECT UPPER(customer_name) AS loud_name, LOWER(country) AS country_code FROM customers;",
        postgresql: "SELECT UPPER(customer_name) AS loud_name, LOWER(country) AS country_code FROM customers;"
      },
      dialectNotes: `<p>All relational databases support <code>UPPER()</code> and <code>LOWER()</code> identically. Case conversion behaves differently under UTF-8 character encoding schemas, but is identical for ASCII text.</p>`
    },
    date_format: {
      title: "SQL Date Formatting",
      desc: "Formatting date values into custom string layouts (e.g. converting <code>2026-07-04</code> to <code>2026-07</code> or year segments) is achieved via dialect-specific formatting functions.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>order_id</th><th>order_date</th><th>total_amount</th></tr></thead>
          <tbody>
            <tr><td>10248</td><td>2026-07-04</td><td>440.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT strftime('%Y-%m', date_col) FROM table_name;",
        mysql: "SELECT DATE_FORMAT(date_col, '%Y-%m') FROM table_name;",
        postgresql: "SELECT TO_CHAR(date_col, 'YYYY-MM') FROM table_name;"
      },
      example: {
        sqlite: "SELECT order_id, strftime('%Y-%m', order_date) AS order_month FROM orders;",
        mysql: "SELECT order_id, DATE_FORMAT(order_date, '%Y-%m') AS order_month FROM orders;",
        postgresql: "SELECT order_id, TO_CHAR(order_date, 'YYYY-MM') AS order_month FROM orders;"
      },
      runnable: {
        sqlite: "SELECT order_id, DATE_FORMAT(order_date, '%Y-%m') AS order_month FROM orders;",
        mysql: "SELECT order_id, DATE_FORMAT(order_date, '%Y-%m') AS order_month FROM orders;",
        postgresql: "SELECT order_id, TO_CHAR(order_date, 'YYYY-MM') AS order_month FROM orders;"
      },
      dialectNotes: `
        <p><strong>SQLite:</strong> Uses <code>strftime(format, column)</code> where year is <code>%Y</code> and month is <code>%m</code>.</p>
        <p><strong>MySQL:</strong> Uses <code>DATE_FORMAT(column, format)</code> using identical percent tokens.</p>
        <p><strong>PostgreSQL:</strong> Uses <code>TO_CHAR(column, format)</code> using text tokens like <code>YYYY</code> and <code>MM</code>.</p>
      `
    },
    case_when: {
      title: "SQL CASE WHEN Statement",
      desc: "The <code>CASE</code> statement is SQL's control flow mechanism, acting like an if-then-else logical block. It returns a value once a condition evaluates to true, short-circuiting further evaluations.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT CASE WHEN cond THEN val ELSE fallback END FROM table;",
        mysql: "SELECT CASE WHEN cond THEN val ELSE fallback END FROM table;",
        postgresql: "SELECT CASE WHEN cond THEN val ELSE fallback END FROM table;"
      },
      example: {
        sqlite: "SELECT product_name, price, CASE WHEN price > 15.00 THEN 'Expensive' ELSE 'Cheap' END AS tier FROM products;",
        mysql: "SELECT product_name, price, CASE WHEN price > 15.00 THEN 'Expensive' ELSE 'Cheap' END AS tier FROM products;",
        postgresql: "SELECT product_name, price, CASE WHEN price > 15.00 THEN 'Expensive' ELSE 'Cheap' END AS tier FROM products;"
      },
      runnable: {
        sqlite: "SELECT product_name, price, CASE WHEN price > 15.00 THEN 'Expensive' ELSE 'Cheap' END AS tier FROM products;",
        mysql: "SELECT product_name, price, CASE WHEN price > 15.00 THEN 'Expensive' ELSE 'Cheap' END AS tier FROM products;",
        postgresql: "SELECT product_name, price, CASE WHEN price > 15.00 THEN 'Expensive' ELSE 'Cheap' END AS tier FROM products;"
      },
      dialectNotes: `<p>All relational databases conform strictly to standard CASE syntax. If the <code>ELSE</code> block is omitted and no conditions match, the statement returns <code>NULL</code>.</p>`
    },
    row_number: {
      title: "SQL ROW_NUMBER() Window Function",
      desc: "The <code>ROW_NUMBER()</code> function assigns a unique sequential integer to each row in a result-set partition, starting at 1. Unlike aggregates, window functions do not collapse rows into summaries.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Input Data)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT ROW_NUMBER() OVER (ORDER BY col ASC) FROM table;",
        mysql: "SELECT ROW_NUMBER() OVER (ORDER BY col ASC) FROM table;",
        postgresql: "SELECT ROW_NUMBER() OVER (ORDER BY col ASC) FROM table;"
      },
      example: {
        sqlite: "SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS price_row_num FROM products;",
        mysql: "SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS price_row_num FROM products;",
        postgresql: "SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS price_row_num FROM products;"
      },
      runnable: {
        sqlite: "SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS price_row_num FROM products;",
        mysql: "SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS price_row_num FROM products;",
        postgresql: "SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS price_row_num FROM products;"
      },
      dialectNotes: `<p>Window functions require an <code>OVER</code> clause. You can optionally reset numbers per category by partitioning: <code>ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC)</code>.</p>`
    },
    rank_dense_rank: {
      title: "SQL RANK() & DENSE_RANK()",
      desc: "These window ranking functions assign ranks to rows. The difference is how they handle duplicate values (ties):<br> - <code>RANK()</code> leaves gaps in numbering after ties (e.g. 1, 2, 2, 4).<br> - <code>DENSE_RANK()</code> does not leave gaps (e.g. 1, 2, 2, 3).",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Tied Prices)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>Widget A</td><td>10.00</td></tr>
            <tr><td>Widget B</td><td>10.00</td></tr>
            <tr><td>Widget C</td><td>15.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT RANK() OVER (ORDER BY col), DENSE_RANK() OVER (ORDER BY col) FROM table;",
        mysql: "SELECT RANK() OVER (ORDER BY col), DENSE_RANK() OVER (ORDER BY col) FROM table;",
        postgresql: "SELECT RANK() OVER (ORDER BY col), DENSE_RANK() OVER (ORDER BY col) FROM table;"
      },
      example: {
        sqlite: "SELECT product_name, price, RANK() OVER (ORDER BY price DESC) AS rk, DENSE_RANK() OVER (ORDER BY price DESC) AS drk FROM products;",
        mysql: "SELECT product_name, price, RANK() OVER (ORDER BY price DESC) AS rk, DENSE_RANK() OVER (ORDER BY price DESC) AS drk FROM products;",
        postgresql: "SELECT product_name, price, RANK() OVER (ORDER BY price DESC) AS rk, DENSE_RANK() OVER (ORDER BY price DESC) AS drk FROM products;"
      },
      runnable: {
        sqlite: "SELECT product_name, price, RANK() OVER (ORDER BY price DESC) AS rk, DENSE_RANK() OVER (ORDER BY price DESC) AS drk FROM products;",
        mysql: "SELECT product_name, price, RANK() OVER (ORDER BY price DESC) AS rk, DENSE_RANK() OVER (ORDER BY price DESC) AS drk FROM products;",
        postgresql: "SELECT product_name, price, RANK() OVER (ORDER BY price DESC) AS rk, DENSE_RANK() OVER (ORDER BY price DESC) AS drk FROM products;"
      },
      dialectNotes: `<p>Supported across all modern engines. If all columns are unique, the output matches <code>ROW_NUMBER()</code> exactly.</p>`
    },
    lag_lead: {
      title: "SQL LAG() & LEAD()",
      desc: "These analytical functions access rows relative to the current row without self-joins:<br> - <code>LAG()</code> accesses values in a previous row (defaults to 1 row back).<br> - <code>LEAD()</code> accesses values in a subsequent row (defaults to 1 row forward).",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders (Chronological order)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>order_id</th><th>order_date</th><th>total_amount</th></tr></thead>
          <tbody>
            <tr><td>10248</td><td>2026-07-04</td><td>440.00</td></tr>
            <tr><td>10249</td><td>2026-07-05</td><td>1863.40</td></tr>
            <tr><td>10250</td><td>2026-07-08</td><td>155.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT LAG(col, 1) OVER (ORDER BY sort_col), LEAD(col, 1) OVER (ORDER BY sort_col) FROM table;",
        mysql: "SELECT LAG(col, 1) OVER (ORDER BY sort_col), LEAD(col, 1) OVER (ORDER BY sort_col) FROM table;",
        postgresql: "SELECT LAG(col, 1) OVER (ORDER BY sort_col), LEAD(col, 1) OVER (ORDER BY sort_col) FROM table;"
      },
      example: {
        sqlite: "SELECT order_id, order_date, total_amount, LAG(total_amount, 1) OVER (ORDER BY order_date ASC) AS prev_amount FROM orders;",
        mysql: "SELECT order_id, order_date, total_amount, LAG(total_amount, 1) OVER (ORDER BY order_date ASC) AS prev_amount FROM orders;",
        postgresql: "SELECT order_id, order_date, total_amount, LAG(total_amount, 1) OVER (ORDER BY order_date ASC) AS prev_amount FROM orders;"
      },
      runnable: {
        sqlite: "SELECT order_id, order_date, total_amount, LAG(total_amount, 1) OVER (ORDER BY order_date ASC) AS prev_amount FROM orders;",
        mysql: "SELECT order_id, order_date, total_amount, LAG(total_amount, 1) OVER (ORDER BY order_date ASC) AS prev_amount FROM orders;",
        postgresql: "SELECT order_id, order_date, total_amount, LAG(total_amount, 1) OVER (ORDER BY order_date ASC) AS prev_amount FROM orders;"
      },
      dialectNotes: `<p>You can specify an optional fallback value as a third argument: <code>LAG(total_amount, 1, 0.00)</code>. All three dialects support this standard.</p>`
    },
    subquery: {
      title: "SQL Subqueries",
      desc: "A subquery (nested query) is a query nested inside a SELECT, INSERT, UPDATE, or DELETE statement, or inside another subquery. It returns values to the outer query.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Average price is ~15.66)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
            <tr><td>2</td><td>Chang</td><td>19.00</td></tr>
            <tr><td>3</td><td>Aniseed Syrup</td><td>10.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT * FROM t1 WHERE col > (SELECT AVG(col) FROM t2);",
        mysql: "SELECT * FROM t1 WHERE col > (SELECT AVG(col) FROM t2);",
        postgresql: "SELECT * FROM t1 WHERE col > (SELECT AVG(col) FROM t2);"
      },
      example: {
        sqlite: "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);",
        mysql: "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);",
        postgresql: "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);"
      },
      runnable: {
        sqlite: "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);",
        mysql: "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);",
        postgresql: "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);"
      },
      dialectNotes: `<p>Correlated subqueries reference columns in the outer query, prompting the engine to execute the subquery once for every row processed by the outer query.</p>`
    },
    exists: {
      title: "SQL EXISTS Operator",
      desc: "The <code>EXISTS</code> operator is used to search for the existence of records in a subquery. It returns true if the subquery returns one or more records, and short-circuits as soon as a match is found.",
      mockTables: `
        <p>Target Tables (Customers and matching order log):</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>customer_id</th><th>customer_name</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Alfreds</td></tr>
                <tr><td>2</td><td>Ana Trujillo</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <thead><tr><th>order_id</th><th>customer_id</th></tr></thead>
              <tbody>
                <tr><td>10248</td><td>1</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "SELECT columns FROM t1 WHERE EXISTS (SELECT 1 FROM t2 WHERE t1.id = t2.id);",
        mysql: "SELECT columns FROM t1 WHERE EXISTS (SELECT 1 FROM t2 WHERE t1.id = t2.id);",
        postgresql: "SELECT columns FROM t1 WHERE EXISTS (SELECT 1 FROM t2 WHERE t1.id = t2.id);"
      },
      example: {
        sqlite: "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.customer_id = o.customer_id);",
        mysql: "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.customer_id = o.customer_id);",
        postgresql: "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.customer_id = o.customer_id);"
      },
      runnable: {
        sqlite: "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.customer_id = o.customer_id);",
        mysql: "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.customer_id = o.customer_id);",
        postgresql: "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.customer_id = o.customer_id);"
      },
      dialectNotes: `<p>EXISTS is highly optimized since the subquery projection (e.g. <code>SELECT 1</code>) is ignored. The optimizer only checks for row existence.</p>`
    },
    union: {
      title: "SQL UNION & UNION ALL",
      desc: "The <code>UNION</code> operator is used to combine the result-set of two or more SELECT statements:<br> - <code>UNION</code> returns unique values (de-duplicates results).<br> - <code>UNION ALL</code> returns all rows, including duplicates.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> sample dataset (Combining identifiers)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>Table A Countries</th><th>Table B Countries</th></tr></thead>
          <tbody>
            <tr><td>Germany</td><td>Mexico</td></tr>
            <tr><td>Mexico</td><td>UK</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "SELECT col FROM t1 UNION SELECT col FROM t2;",
        mysql: "SELECT col FROM t1 UNION SELECT col FROM t2;",
        postgresql: "SELECT col FROM t1 UNION SELECT col FROM t2;"
      },
      example: {
        sqlite: "SELECT country FROM customers UNION SELECT country FROM customers;",
        mysql: "SELECT country FROM customers UNION SELECT country FROM customers;",
        postgresql: "SELECT country FROM customers UNION SELECT country FROM customers;"
      },
      runnable: {
        sqlite: "SELECT country FROM customers UNION SELECT country FROM customers;",
        mysql: "SELECT country FROM customers UNION SELECT country FROM customers;",
        postgresql: "SELECT country FROM customers UNION SELECT country FROM customers;"
      },
      dialectNotes: `<p>All selected queries inside a UNION must have the same number of columns, matching datatypes, and matching column ordering.</p>`
    },
    intersect_except: {
      title: "SQL INTERSECT & EXCEPT",
      desc: "These set operators combine query results:<br> - <code>INTERSECT</code> returns only rows that are returned by **both** SELECT queries.<br> - <code>EXCEPT</code> returns rows from the first SELECT query that are **not** present in the second.",
      mockTables: `
        <p>Set comparisons:</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 10px;">
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title">Query 1 Countries</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <tbody>
                <tr><td>Germany</td></tr>
                <tr><td>Mexico</td></tr>
              </tbody>
            </table>
          </div>
          <div style="flex: 1; min-width: 180px;">
            <div class="docs-table-title">Query 2 Countries</div>
            <table class="sample-table" style="width: 100%; font-size: 0.72rem;">
              <tbody>
                <tr><td>Mexico</td></tr>
                <tr><td>UK</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      syntax: {
        sqlite: "SELECT col FROM t1 EXCEPT SELECT col FROM t2;",
        mysql: "SELECT col FROM t1 WHERE col NOT IN (SELECT col FROM t2);",
        postgresql: "SELECT col FROM t1 EXCEPT SELECT col FROM t2;"
      },
      example: {
        sqlite: "SELECT country FROM customers EXCEPT SELECT country FROM customers WHERE country = 'Germany';",
        mysql: "SELECT country FROM customers WHERE country NOT IN (SELECT country FROM customers WHERE country = 'Germany');",
        postgresql: "SELECT country FROM customers EXCEPT SELECT country FROM customers WHERE country = 'Germany';"
      },
      runnable: {
        sqlite: "SELECT country FROM customers EXCEPT SELECT country FROM customers WHERE country = 'Germany';",
        mysql: "SELECT country FROM customers EXCEPT SELECT country FROM customers WHERE country = 'Germany';",
        postgresql: "SELECT country FROM customers EXCEPT SELECT country FROM customers WHERE country = 'Germany';"
      },
      dialectNotes: `
        <p><strong>SQLite & PostgreSQL:</strong> Full native support for standard set operations <code>INTERSECT</code> and <code>EXCEPT</code>.</p>
        <p><strong>MySQL / MariaDB:</strong> Historically did not support EXCEPT/INTERSECT. Must be simulated using subqueries (e.g. <code>NOT IN</code> or <code>IN</code>) or left-joins check.</p>
      `
    },
    transactions: {
      title: "SQL Transactions",
      desc: "A Transaction is a single unit of work. If all statements succeed, changes are permanently committed to disk. If any statement fails, the transaction is rolled back, restoring the database to its pre-transaction state.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders (Rollback target)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>order_id</th><th>total_amount</th></tr></thead>
          <tbody>
            <tr><td>10248</td><td>440.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "BEGIN TRANSACTION;\nINSERT INTO ...;\nCOMMIT; -- or ROLLBACK;",
        mysql: "START TRANSACTION;\nINSERT INTO ...;\nCOMMIT; -- or ROLLBACK;",
        postgresql: "BEGIN;\nINSERT INTO ...;\nCOMMIT; -- or ROLLBACK;"
      },
      example: {
        sqlite: "BEGIN TRANSACTION;\nDELETE FROM orders WHERE order_id = 10248;\nROLLBACK; -- Restore deleted orders",
        mysql: "START TRANSACTION;\nDELETE FROM orders WHERE order_id = 10248;\nROLLBACK;",
        postgresql: "BEGIN;\nDELETE FROM orders WHERE order_id = 10248;\nROLLBACK;"
      },
      runnable: {
        sqlite: "BEGIN TRANSACTION;\nDELETE FROM orders WHERE order_id = 10248;\nROLLBACK;\nSELECT * FROM orders;",
        mysql: "START TRANSACTION;\nDELETE FROM orders WHERE order_id = 10248;\nROLLBACK;\nSELECT * FROM orders;",
        postgresql: "BEGIN;\nDELETE FROM orders WHERE order_id = 10248;\nROLLBACK;\nSELECT * FROM orders;"
      },
      dialectNotes: `<p>SQLite runs in autocommit mode by default unless <code>BEGIN TRANSACTION</code> is issued. PostgreSQL and MySQL support standard transaction blocks similarly.</p>`
    },
    create_index: {
      title: "SQL Indexes (CREATE INDEX)",
      desc: "Indexes are used to retrieve data from the database more quickly than search scans. The user cannot see the indexes, they are just used to speed up searches/queries.",
      mockTables: `
        <p>Creating search helper structures:</p>
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Schema)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>Column</th><th>Index Type</th></tr></thead>
          <tbody>
            <tr><td>customer_id</td><td>Clustered Index (Primary Key)</td></tr>
            <tr><td>country</td><td>Non-Clustered B-Tree Index</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "CREATE INDEX idx_name ON table_name (column_name);",
        mysql: "CREATE INDEX idx_name ON table_name (column_name);",
        postgresql: "CREATE INDEX idx_name ON table_name (column_name);"
      },
      example: {
        sqlite: "CREATE INDEX idx_customers_country ON customers (country);",
        mysql: "CREATE INDEX idx_customers_country ON customers (country);",
        postgresql: "CREATE INDEX idx_customers_country ON customers (country);"
      },
      runnable: {
        sqlite: "CREATE INDEX idx_customers_country ON customers (country);\nEXPLAIN QUERY PLAN SELECT * FROM customers WHERE country = 'Mexico';",
        mysql: "CREATE INDEX idx_customers_country ON customers (country);\nEXPLAIN SELECT * FROM customers WHERE country = 'Mexico';",
        postgresql: "CREATE INDEX idx_customers_country ON customers (country);\nSELECT * FROM customers WHERE country = 'Mexico';"
      },
      dialectNotes: `<p>Although indexes speed up search retrieval, updating tables with indexes takes more time because the index itself must be updated. Only index columns that are frequently filtered or joined.</p>`
    },
    constraints: {
      title: "SQL Constraints",
      desc: "Constraints specify rules for data columns in a table. If there is any violation between the constraint rule and the data action, the database aborts the transaction. Common constraints:<br> - <code>NOT NULL</code><br> - <code>UNIQUE</code><br> - <code>PRIMARY KEY</code><br> - <code>FOREIGN KEY</code>",
      mockTables: `
        <p>Constraint definitions:</p>
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> orders (Schema Constraints)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>Column</th><th>Constraint type</th></tr></thead>
          <tbody>
            <tr><td>order_id</td><td>PRIMARY KEY (Unique & NOT NULL)</td></tr>
            <tr><td>customer_id</td><td>FOREIGN KEY references customers(customer_id)</td></tr>
            <tr><td>total_amount</td><td>NOT NULL</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "CREATE TABLE t (id INT PRIMARY KEY, val TEXT NOT NULL UNIQUE);",
        mysql: "CREATE TABLE t (id INT PRIMARY KEY, val TEXT NOT NULL UNIQUE);",
        postgresql: "CREATE TABLE t (id INT PRIMARY KEY, val TEXT NOT NULL UNIQUE);"
      },
      example: {
        sqlite: "CREATE TABLE test_tbl (id INT PRIMARY KEY, email TEXT UNIQUE NOT NULL);",
        mysql: "CREATE TABLE test_tbl (id INT PRIMARY KEY, email VARCHAR(100) UNIQUE NOT NULL);",
        postgresql: "CREATE TABLE test_tbl (id INT PRIMARY KEY, email TEXT UNIQUE NOT NULL);"
      },
      runnable: {
        sqlite: "CREATE TABLE test_tbl (id INT PRIMARY KEY, email TEXT UNIQUE NOT NULL);\nINSERT INTO test_tbl VALUES (1, 'info@gmail.com');\n-- The following would fail: INSERT INTO test_tbl VALUES (2, 'info@gmail.com');\nSELECT * FROM test_tbl;",
        mysql: "CREATE TABLE test_tbl (id INT PRIMARY KEY, email VARCHAR(100) UNIQUE NOT NULL);\nINSERT INTO test_tbl VALUES (1, 'info@gmail.com');\nSELECT * FROM test_tbl;",
        postgresql: "CREATE TABLE test_tbl (id INT PRIMARY KEY, email TEXT UNIQUE NOT NULL);\nINSERT INTO test_tbl VALUES (1, 'info@gmail.com');\nSELECT * FROM test_tbl;"
      },
      dialectNotes: `<p>Foreign keys enforce referential integrity between tables. In SQLite, foreign key enforcement must be turned on explicitly: <code>PRAGMA foreign_keys = ON;</code>.</p>`
    },
    create_view: {
      title: "SQL Views (CREATE VIEW)",
      desc: "A view is a virtual table based on the result-set of an SQL statement. It contains rows and columns just like a real table, but holds no physical data. It is a stored query definition.",
      mockTables: `
        <p>Creating view definitions:</p>
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> customers (Virtual projection)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>customer_name</th><th>country</th></tr></thead>
          <tbody>
            <tr><td>Alfreds Futterkiste</td><td>Germany</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "CREATE VIEW view_name AS SELECT columns FROM table WHERE cond;",
        mysql: "CREATE VIEW view_name AS SELECT columns FROM table WHERE cond;",
        postgresql: "CREATE VIEW view_name AS SELECT columns FROM table WHERE cond;"
      },
      example: {
        sqlite: "CREATE VIEW german_customers AS SELECT customer_name, country FROM customers WHERE country = 'Germany';",
        mysql: "CREATE VIEW german_customers AS SELECT customer_name, country FROM customers WHERE country = 'Germany';",
        postgresql: "CREATE VIEW german_customers AS SELECT customer_name, country FROM customers WHERE country = 'Germany';"
      },
      runnable: {
        sqlite: "CREATE VIEW german_customers AS SELECT customer_name, country FROM customers WHERE country = 'Germany';\nSELECT * FROM german_customers;",
        mysql: "CREATE VIEW german_customers AS SELECT customer_name, country FROM customers WHERE country = 'Germany';\nSELECT * FROM german_customers;",
        postgresql: "CREATE VIEW german_customers AS SELECT customer_name, country FROM customers WHERE country = 'Germany';\nSELECT * FROM german_customers;"
      },
      dialectNotes: `<p>Views are updated dynamically when underlying table data changes. In PostgreSQL and MySQL, simple views are updateable under strict rules, while complex views containing aggregates are read-only.</p>`
    },
    upsert: {
      title: "SQL UPSERT (ON CONFLICT)",
      desc: "An 'UPSERT' inserts a row if it does not exist, or updates it if it does (based on primary key or unique key conflicts). This prevents duplicate key errors.",
      mockTables: `
        <div class="docs-table-title"><i class="fa-solid fa-table"></i> products (Upsert target)</div>
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; max-width: 400px;">
          <thead><tr><th>product_id</th><th>product_name</th><th>price</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Chais</td><td>18.00</td></tr>
          </tbody>
        </table>
      `,
      syntax: {
        sqlite: "INSERT INTO t (id, val) VALUES (1, 'A') ON CONFLICT(id) DO UPDATE SET val = 'A';",
        mysql: "INSERT INTO t (id, val) VALUES (1, 'A') ON DUPLICATE KEY UPDATE val = 'A';",
        postgresql: "INSERT INTO t (id, val) VALUES (1, 'A') ON CONFLICT(id) DO UPDATE SET val = 'A';"
      },
      example: {
        sqlite: "INSERT INTO products (product_id, product_name, price) VALUES (1, 'Chais', 22.00) ON CONFLICT(product_id) DO UPDATE SET price = EXCLUDED.price;",
        mysql: "INSERT INTO products (product_id, product_name, price) VALUES (1, 'Chais', 22.00) ON DUPLICATE KEY UPDATE price = VALUES(price);",
        postgresql: "INSERT INTO products (product_id, product_name, price) VALUES (1, 'Chais', 22.00) ON CONFLICT(product_id) DO UPDATE SET price = EXCLUDED.price;"
      },
      runnable: {
        sqlite: "INSERT INTO products (product_id, product_name, price, stock) VALUES (1, 'Chais', 22.00, 39) ON CONFLICT(product_id) DO UPDATE SET price = EXCLUDED.price;\nSELECT * FROM products WHERE product_id = 1;",
        mysql: "INSERT INTO products (product_id, product_name, price, stock) VALUES (1, 'Chais', 22.00, 39) ON DUPLICATE KEY UPDATE price = VALUES(price);\nSELECT * FROM products WHERE product_id = 1;",
        postgresql: "INSERT INTO products (product_id, product_name, price, stock) VALUES (1, 'Chais', 22.00, 39) ON CONFLICT(product_id) DO UPDATE SET price = EXCLUDED.price;\nSELECT * FROM products WHERE product_id = 1;"
      },
      dialectNotes: `
        <p><strong>SQLite/PostgreSQL:</strong> Use standard <code>ON CONFLICT(target_col) DO UPDATE SET col = EXCLUDED.col</code>.</p>
        <p><strong>MySQL:</strong> Uses proprietary <code>ON DUPLICATE KEY UPDATE col = VALUES(col)</code>.</p>
      `
    }
  }
};

// Export for usage
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = SQLPracticeDocs;
}
