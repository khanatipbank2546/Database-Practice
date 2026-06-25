/**
 * SQL Practice Questions Database & Generator
 * Provides 100 questions for each of the 6 difficulties: Beginner, Easy, Medium, Intermediate, Hard, Advanced
 * All content, hints, solutions, and schemas are in English.
 */

const SQLPracticeQuestions = (function() {
  // Handcrafted premium questions split across 6 difficulty tiers
  const handcrafted = {
    beginner: [
      {
        id: 1,
        title: "List All Products",
        difficulty: "beginner",
        topic: "SELECT All Columns",
        description: "Write a SQL query to retrieve all columns and rows from the `products` table. Sort the products alphabetically by name.",
        schemas: [
          `CREATE TABLE products (
            product_id INTEGER PRIMARY KEY,
            product_name VARCHAR(100),
            category VARCHAR(50),
            price DECIMAL(10, 2),
            stock INTEGER
          );`
        ],
        inserts: [
          `INSERT INTO products VALUES (1, 'Wireless Mouse', 'Electronics', 25.99, 120);`,
          `INSERT INTO products VALUES (2, 'Mechanical Keyboard', 'Electronics', 79.99, 45);`,
          `INSERT INTO products VALUES (3, 'Bluetooth Headphones', 'Electronics', 49.99, 85);`,
          `INSERT INTO products VALUES (4, 'Insulated Water Bottle', 'Home', 19.99, 200);`,
          `INSERT INTO products VALUES (5, 'Ergonomic Desk Chair', 'Furniture', 189.99, 15);`
        ],
        expectedQuery: "SELECT * FROM products ORDER BY product_name ASC;",
        hints: [
          "Hint 1: Use the wildcard symbol `*` to select all columns.",
          "Hint 2: Sort the result alphabetically using `ORDER BY product_name ASC`."
        ],
        solutions: {
          sqlite: "SELECT * FROM products ORDER BY product_name ASC;",
          mysql: "SELECT * FROM products ORDER BY product_name ASC;",
          postgresql: "SELECT * FROM products ORDER BY product_name ASC;",
          explanation: "This basic query uses `SELECT *` to pull all details from the table and `ORDER BY` to sort them alphabetically (A-to-Z)."
        }
      },
      {
        id: 2,
        title: "Find High Stock Items",
        difficulty: "beginner",
        topic: "SELECT & WHERE",
        description: "Write a SQL query to retrieve the name (`product_name`) and stock count (`stock`) of all products with stock **strictly greater than 100**.",
        schemas: [
          `CREATE TABLE products (
            product_id INTEGER PRIMARY KEY,
            product_name VARCHAR(100),
            category VARCHAR(50),
            price DECIMAL(10, 2),
            stock INTEGER
          );`
        ],
        inserts: [
          `INSERT INTO products VALUES (1, 'Wireless Mouse', 'Electronics', 25.99, 120);`,
          `INSERT INTO products VALUES (2, 'Mechanical Keyboard', 'Electronics', 79.99, 45);`,
          `INSERT INTO products VALUES (3, 'Insulated Water Bottle', 'Home', 19.99, 200);`,
          `INSERT INTO products VALUES (4, 'Notebook', 'Office', 2.99, 500);`,
          `INSERT INTO products VALUES (5, 'Desk Lamp', 'Home', 29.99, 30);`
        ],
        expectedQuery: "SELECT product_name, stock FROM products WHERE stock > 100;",
        hints: [
          "Hint 1: Only specify `product_name` and `stock` in your `SELECT` clause.",
          "Hint 2: Use the comparison operator `>` with the number `100` in the `WHERE` clause."
        ],
        solutions: {
          sqlite: "SELECT product_name, stock FROM products WHERE stock > 100;",
          mysql: "SELECT product_name, stock FROM products WHERE stock > 100;",
          postgresql: "SELECT product_name, stock FROM products WHERE stock > 100;",
          explanation: "Filtering rows is achieved by placing a logical condition (like `stock > 100`) inside the `WHERE` clause."
        }
      }
    ],
    easy: [
      {
        id: 1,
        title: "Find Products by Price Range",
        difficulty: "easy",
        topic: "BETWEEN Operator",
        description: "Write a SQL query to find the names (`product_name`) and prices (`price`) of all products that cost **between 20.00 and 80.00** inclusive.",
        schemas: [
          `CREATE TABLE products (
            product_id INTEGER PRIMARY KEY,
            product_name VARCHAR(100),
            price DECIMAL(10, 2)
          );`
        ],
        inserts: [
          `INSERT INTO products VALUES (1, 'Wireless Mouse', 25.99);`,
          `INSERT INTO products VALUES (2, 'Mechanical Keyboard', 79.99);`,
          `INSERT INTO products VALUES (3, 'Insulated Water Bottle', 19.99);`,
          `INSERT INTO products VALUES (4, 'Premium Headphones', 129.99);`,
          `INSERT INTO products VALUES (5, 'Yoga Mat', 35.00);`
        ],
        expectedQuery: "SELECT product_name, price FROM products WHERE price BETWEEN 20.00 AND 80.00;",
        hints: [
          "Hint 1: You can filter ranges using `WHERE price >= 20.00 AND price <= 80.00`.",
          "Hint 2: Alternatively, use the cleaner `BETWEEN 20.00 AND 80.00` syntax."
        ],
        solutions: {
          sqlite: "SELECT product_name, price FROM products WHERE price BETWEEN 20.00 AND 80.00;",
          mysql: "SELECT product_name, price FROM products WHERE price BETWEEN 20.00 AND 80.00;",
          postgresql: "SELECT product_name, price FROM products WHERE price BETWEEN 20.00 AND 80.00;",
          explanation: "The `BETWEEN` operator checks if a value lies within an inclusive range, which is shorter and cleaner than using standard comparison operators."
        }
      },
      {
        id: 2,
        title: "Filter by Email Domain",
        difficulty: "easy",
        topic: "LIKE Pattern Matching",
        description: "Write a SQL query to find the names (`name`) and emails (`email`) of all customers who use a **gmail.com** address.",
        schemas: [
          `CREATE TABLE customers (
            customer_id INTEGER PRIMARY KEY,
            name VARCHAR(100),
            email VARCHAR(100)
          );`
        ],
        inserts: [
          `INSERT INTO customers VALUES (1, 'John Doe', 'john.doe@gmail.com');`,
          `INSERT INTO customers VALUES (2, 'Jane Smith', 'jane@yahoo.com');`,
          `INSERT INTO customers VALUES (3, 'Alice Johnson', 'alice.j@gmail.com');`,
          `INSERT INTO customers VALUES (4, 'Bob Lee', 'bob@hotmail.com');`,
          `INSERT INTO customers VALUES (5, 'Charlie Brown', 'charlie@gmail.com');`
        ],
        expectedQuery: "SELECT name, email FROM customers WHERE email LIKE '%@gmail.com';",
        hints: [
          "Hint 1: Use the `LIKE` operator to perform pattern matching on strings.",
          "Hint 2: The `%` wildcard character matches any sequence of characters. Use `'%@gmail.com'` to match emails ending with that domain."
        ],
        solutions: {
          sqlite: "SELECT name, email FROM customers WHERE email LIKE '%@gmail.com';",
          mysql: "SELECT name, email FROM customers WHERE email LIKE '%@gmail.com';",
          postgresql: "SELECT name, email FROM customers WHERE email LIKE '%@gmail.com';",
          explanation: "Wildcard string searches in SQL use the `LIKE` clause. `%` represents any zero or more characters preceding the suffix `@gmail.com`."
        }
      }
    ],
    medium: [
      {
        id: 1,
        title: "Count Employees by Department",
        difficulty: "medium",
        topic: "GROUP BY & COUNT",
        description: "Write a SQL query to find the department name (`department`) and the total number of employees working in it (`employee_count`). Group the results by department, and order by employee count descending.",
        schemas: [
          `CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name VARCHAR(100),
            department VARCHAR(50)
          );`
        ],
        inserts: [
          `INSERT INTO employees VALUES (1, 'Alice', 'IT');`,
          `INSERT INTO employees VALUES (2, 'Bob', 'HR');`,
          `INSERT INTO employees VALUES (3, 'Charlie', 'IT');`,
          `INSERT INTO employees VALUES (4, 'David', 'Finance');`,
          `INSERT INTO employees VALUES (5, 'Emma', 'IT');`,
          `INSERT INTO employees VALUES (6, 'Frank', 'HR');`
        ],
        expectedQuery: "SELECT department, COUNT(*) AS employee_count FROM employees GROUP BY department ORDER BY employee_count DESC;",
        hints: [
          "Hint 1: Use the `COUNT(*)` aggregate function to count the number of rows in each group.",
          "Hint 2: Use `GROUP BY department` to aggregate employees into their respective departments."
        ],
        solutions: {
          sqlite: "SELECT department, COUNT(*) AS employee_count FROM employees GROUP BY department ORDER BY employee_count DESC;",
          mysql: "SELECT department, COUNT(*) AS employee_count FROM employees GROUP BY department ORDER BY employee_count DESC;",
          postgresql: "SELECT department, COUNT(*) AS employee_count FROM employees GROUP BY department ORDER BY employee_count DESC;",
          explanation: "Grouping records requires `GROUP BY`. Using `COUNT(*)` yields the row counts per department group, and sorting is done via the alias `employee_count`."
        }
      },
      {
        id: 2,
        title: "Calculate Total Spent Per Customer",
        difficulty: "medium",
        topic: "INNER JOIN & SUM",
        description: "Write a SQL query to find the customer name (`name`) and their total spent amount (`total_spent`). Retrieve this by joining the `customers` and `orders` tables. Order by total spent descending.",
        schemas: [
          `CREATE TABLE customers (
            customer_id INTEGER PRIMARY KEY,
            name VARCHAR(100)
          );`,
          `CREATE TABLE orders (
            order_id INTEGER PRIMARY KEY,
            customer_id INTEGER,
            amount DECIMAL(10, 2)
          );`
        ],
        inserts: [
          `INSERT INTO customers VALUES (1, 'Alice');`,
          `INSERT INTO customers VALUES (2, 'Bob');`,
          `INSERT INTO customers VALUES (3, 'Charlie');`,
          `INSERT INTO orders VALUES (101, 1, 150.00);`,
          `INSERT INTO orders VALUES (102, 2, 45.50);`,
          `INSERT INTO orders VALUES (103, 1, 80.00);`,
          `INSERT INTO orders VALUES (104, 3, 200.00);`,
          `INSERT INTO orders VALUES (105, 2, 50.00);`
        ],
        expectedQuery: "SELECT c.name, SUM(o.amount) AS total_spent FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.name ORDER BY total_spent DESC;",
        hints: [
          "Hint 1: Use `INNER JOIN` to link `customers` and `orders` on `customer_id`.",
          "Hint 2: Group by customer id and name, and sum up order amounts using `SUM(amount)`."
        ],
        solutions: {
          sqlite: "SELECT c.name, SUM(o.amount) AS total_spent FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.name ORDER BY total_spent DESC;",
          mysql: "SELECT c.name, SUM(o.amount) AS total_spent FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.name ORDER BY total_spent DESC;",
          postgresql: "SELECT c.name, SUM(o.amount) AS total_spent FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.name ORDER BY total_spent DESC;",
          explanation: "This query links the two tables using their primary/foreign key relation. Combining `SUM()` with `GROUP BY` aggregates order totals per customer."
        }
      }
    ],
    intermediate: [
      {
        id: 1,
        title: "Departments with High Average Salaries",
        difficulty: "intermediate",
        topic: "GROUP BY & HAVING",
        description: "Write a SQL query to find departments (`department`) where the **average salary of employees is strictly greater than 50,000**. Return the department name and the average salary (`avg_salary`) rounded to 2 decimal places. Order by average salary descending.",
        schemas: [
          `CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name VARCHAR(100),
            department VARCHAR(50),
            salary DECIMAL(10, 2)
          );`
        ],
        inserts: [
          `INSERT INTO employees VALUES (1, 'Alice', 'Engineering', 65000);`,
          `INSERT INTO employees VALUES (2, 'Bob', 'Engineering', 80000);`,
          `INSERT INTO employees VALUES (3, 'Charlie', 'Marketing', 45000);`,
          `INSERT INTO employees VALUES (4, 'David', 'Sales', 35000);`,
          `INSERT INTO employees VALUES (5, 'Emma', 'Sales', 48000);`,
          `INSERT INTO employees VALUES (6, 'Frank', 'Marketing', 60000);`
        ],
        expectedQuery: "SELECT department, ROUND(AVG(salary), 2) AS avg_salary FROM employees GROUP BY department HAVING AVG(salary) > 50000 ORDER BY avg_salary DESC;",
        hints: [
          "Hint 1: Use `GROUP BY department` and compute average using `AVG(salary)`.",
          "Hint 2: Since we need to filter after aggregation, use the `HAVING` clause rather than `WHERE`."
        ],
        solutions: {
          sqlite: "SELECT department, ROUND(AVG(salary), 2) AS avg_salary FROM employees GROUP BY department HAVING AVG(salary) > 50000 ORDER BY avg_salary DESC;",
          mysql: "SELECT department, ROUND(AVG(salary), 2) AS avg_salary FROM employees GROUP BY department HAVING AVG(salary) > 50000 ORDER BY avg_salary DESC;",
          postgresql: "SELECT department, ROUND(AVG(salary), 2) AS avg_salary FROM employees GROUP BY department HAVING AVG(salary) > 50000 ORDER BY avg_salary DESC;",
          explanation: "Filtering grouped aggregations must be done in the `HAVING` clause. The `WHERE` clause filters rows *before* they are grouped."
        }
      },
      {
        id: 2,
        title: "Categorize Product Stocks",
        difficulty: "intermediate",
        topic: "CASE WHEN Statement",
        description: "Write a SQL query to display the product name (`product_name`), stock level (`stock`), and a text description of its stock status (`stock_status`) using a conditional statement:\n- If `stock = 0`, status is 'Out of Stock'\n- If `stock > 0` and `stock <= 50`, status is 'Low Stock'\n- Otherwise, status is 'In Stock'\nSort results by stock levels in ascending order.",
        schemas: [
          `CREATE TABLE products (
            product_id INTEGER PRIMARY KEY,
            product_name VARCHAR(100),
            stock INTEGER
          );`
        ],
        inserts: [
          `INSERT INTO products VALUES (1, 'Wireless Mouse', 120);`,
          `INSERT INTO products VALUES (2, 'Mechanical Keyboard', 0);`,
          `INSERT INTO products VALUES (3, 'Bluetooth Headphones', 15);`,
          `INSERT INTO products VALUES (4, 'Insulated Water Bottle', 45);`,
          `INSERT INTO products VALUES (5, 'Desk Organizer', 200);`
        ],
        expectedQuery: `SELECT product_name, stock,
          CASE 
            WHEN stock = 0 THEN 'Out of Stock'
            WHEN stock > 0 AND stock <= 50 THEN 'Low Stock'
            ELSE 'In Stock'
          END AS stock_status
          FROM products
          ORDER BY stock ASC;`,
        hints: [
          "Hint 1: Use `CASE WHEN [condition] THEN [value] ... ELSE [value] END` inside your SELECT projection.",
          "Hint 2: Specify the aliases properly and write `ORDER BY stock ASC`."
        ],
        solutions: {
          sqlite: `SELECT product_name, stock,
          CASE 
            WHEN stock = 0 THEN 'Out of Stock'
            WHEN stock > 0 AND stock <= 50 THEN 'Low Stock'
            ELSE 'In Stock'
          END AS stock_status
          FROM products
          ORDER BY stock ASC;`,
          mysql: `SELECT product_name, stock,
          CASE 
            WHEN stock = 0 THEN 'Out of Stock'
            WHEN stock > 0 AND stock <= 50 THEN 'Low Stock'
            ELSE 'In Stock'
          END AS stock_status
          FROM products
          ORDER BY stock ASC;`,
          postgresql: `SELECT product_name, stock,
          CASE 
            WHEN stock = 0 THEN 'Out of Stock'
            WHEN stock > 0 AND stock <= 50 THEN 'Low Stock'
            ELSE 'In Stock'
          END AS stock_status
          FROM products
          ORDER BY stock ASC;`,
          explanation: "Conditional columns can be constructed using `CASE WHEN`. This is evaluated row-by-row to generate status tags."
        }
      }
    ],
    hard: [
      {
        id: 1,
        title: "Find Second Highest Salary",
        difficulty: "hard",
        topic: "Subquery & Limit",
        description: "Write a SQL query to find the second highest salary from the `employees` table. Label the result column as `SecondHighestSalary`. If there is no second highest salary, return NULL.",
        schemas: [
          `CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name VARCHAR(100),
            salary DECIMAL(10, 2)
          );`
        ],
        inserts: [
          `INSERT INTO employees VALUES (1, 'Alice', 60000.00);`,
          `INSERT INTO employees VALUES (2, 'Bob', 50000.00);`,
          `INSERT INTO employees VALUES (3, 'Charlie', 75000.00);`,
          `INSERT INTO employees VALUES (4, 'David', 75000.00);`,
          `INSERT INTO employees VALUES (5, 'Emma', 45000.00);`
        ],
        expectedQuery: "SELECT MAX(salary) AS SecondHighestSalary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
        hints: [
          "Hint 1: Find the absolute maximum salary first via a subquery: `(SELECT MAX(salary) FROM employees)`.",
          "Hint 2: In the main query, select the maximum salary that is strictly *smaller* than the result of the subquery."
        ],
        solutions: {
          sqlite: "SELECT MAX(salary) AS SecondHighestSalary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
          mysql: "SELECT MAX(salary) AS SecondHighestSalary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
          postgresql: "SELECT MAX(salary) AS SecondHighestSalary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
          explanation: "Using `WHERE salary < (SELECT MAX(salary)...)` filters out the absolute top earners, so calling `MAX(salary)` on the remaining records yields the second highest salary. It naturally yields NULL if only one unique salary exists."
        }
      },
      {
        id: 2,
        title: "Rank Employees within Departments",
        difficulty: "hard",
        topic: "Window Function - DENSE_RANK",
        description: "Write a SQL query to rank employees within their departments based on their salary in descending order. Return the department name (`department`), employee name (`name`), salary (`salary`), and their rank (`rank`). Use `DENSE_RANK()` so that matching salaries get the same rank without skipping rank numbers.",
        schemas: [
          `CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name VARCHAR(100),
            department VARCHAR(50),
            salary DECIMAL(10, 2)
          );`
        ],
        inserts: [
          `INSERT INTO employees VALUES (1, 'Alice', 'IT', 75000.00);`,
          `INSERT INTO employees VALUES (2, 'Bob', 'IT', 85000.00);`,
          `INSERT INTO employees VALUES (3, 'Charlie', 'IT', 75000.00);`,
          `INSERT INTO employees VALUES (4, 'David', 'HR', 55000.00);`,
          `INSERT INTO employees VALUES (5, 'Emma', 'HR', 65000.00);`,
          `INSERT INTO employees VALUES (6, 'Frank', 'HR', 55000.00);`
        ],
        expectedQuery: "SELECT department, name, salary, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rank FROM employees ORDER BY department ASC, salary DESC;",
        hints: [
          "Hint 1: Use the analytical Window Function `DENSE_RANK() OVER (...)`.",
          "Hint 2: Inside the `OVER` clause, partition the rows using `PARTITION BY department` and order them via `ORDER BY salary DESC`."
        ],
        solutions: {
          sqlite: "SELECT department, name, salary, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rank FROM employees ORDER BY department ASC, salary DESC;",
          mysql: "SELECT department, name, salary, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rank FROM employees ORDER BY department ASC, salary DESC;",
          postgresql: "SELECT department, name, salary, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rank FROM employees ORDER BY department ASC, salary DESC;",
          explanation: "Window Functions permit calculations across sets of rows related to the current row. `PARTITION BY` groups calculations by department, and `DENSE_RANK` provides consecutive rankings."
        }
      }
    ],
    advanced: [
      {
        id: 1,
        title: "Month-over-Month Sales Growth",
        difficulty: "advanced",
        topic: "Window Function - LAG & CTE",
        description: "Write a SQL query to calculate the month-over-month growth rate of sales. Return the month in 'YYYY-MM' format (`month`), current month's sales (`monthly_sales`), previous month's sales (`prev_month_sales`), and the growth rate as a percentage (`growth_rate`) rounded to 2 decimal places. Order chronological.",
        schemas: [
          `CREATE TABLE sales (
            sale_id INTEGER PRIMARY KEY,
            amount DECIMAL(10, 2),
            sale_date DATE
          );`
        ],
        inserts: [
          `INSERT INTO sales VALUES (1, 15000.00, '2023-01-10');`,
          `INSERT INTO sales VALUES (2, 20000.00, '2023-01-25');`,
          `INSERT INTO sales VALUES (3, 31000.00, '2023-02-15');`,
          `INSERT INTO sales VALUES (4, 45000.00, '2023-03-05');`,
          `INSERT INTO sales VALUES (5, 42000.00, '2023-04-12');`
        ],
        expectedQuery: `WITH MonthlySales AS (
  SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS monthly_sales
  FROM sales
  GROUP BY strftime('%Y-%m', sale_date)
)
SELECT 
  month,
  monthly_sales,
  LAG(monthly_sales, 1) OVER (ORDER BY month) AS prev_month_sales,
  ROUND(((monthly_sales - LAG(monthly_sales, 1) OVER (ORDER BY month)) / LAG(monthly_sales, 1) OVER (ORDER BY month)) * 100.0, 2) AS growth_rate
FROM MonthlySales
ORDER BY month ASC;`,
        hints: [
          "Hint 1: Use a CTE to aggregate sales by month using `strftime('%Y-%m', sale_date)` (for SQLite) or formatting.",
          "Hint 2: Retrieve the previous month's aggregate using `LAG(monthly_sales, 1) OVER (ORDER BY month)`.",
          "Hint 3: Apply the growth formula: `((current - prev) / prev) * 100.0` and round the final result."
        ],
        solutions: {
          sqlite: `WITH MonthlySales AS (
  SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS monthly_sales
  FROM sales
  GROUP BY strftime('%Y-%m', sale_date)
)
SELECT 
  month,
  monthly_sales,
  LAG(monthly_sales, 1) OVER (ORDER BY month) AS prev_month_sales,
  ROUND(((monthly_sales - LAG(monthly_sales, 1) OVER (ORDER BY month)) / LAG(monthly_sales, 1) OVER (ORDER BY month)) * 100.0, 2) AS growth_rate
FROM MonthlySales
ORDER BY month ASC;`,
          mysql: `WITH MonthlySales AS (
  SELECT DATE_FORMAT(sale_date, '%Y-%m') AS month, SUM(amount) AS monthly_sales
  FROM sales
  GROUP BY DATE_FORMAT(sale_date, '%Y-%m')
)
SELECT 
  month,
  monthly_sales,
  LAG(monthly_sales, 1) OVER (ORDER BY month) AS prev_month_sales,
  ROUND(((monthly_sales - LAG(monthly_sales, 1) OVER (ORDER BY month)) / LAG(monthly_sales, 1) OVER (ORDER BY month)) * 100.0, 2) AS growth_rate
FROM MonthlySales
ORDER BY month ASC;`,
          postgresql: `WITH MonthlySales AS (
  SELECT TO_CHAR(sale_date, 'YYYY-MM') AS month, SUM(amount) AS monthly_sales
  FROM sales
  GROUP BY TO_CHAR(sale_date, 'YYYY-MM')
)
SELECT 
  month,
  monthly_sales,
  LAG(monthly_sales, 1) OVER (ORDER BY month) AS prev_month_sales,
  ROUND(((monthly_sales - LAG(monthly_sales, 1) OVER (ORDER BY month))::NUMERIC / LAG(monthly_sales, 1) OVER (ORDER BY month)::NUMERIC) * 100.0, 2) AS growth_rate
FROM MonthlySales
ORDER BY month ASC;`,
          explanation: "A Common Table Expression (CTE) aggregates transactions into monthly buckets. The analytical `LAG()` window function matches the current row with the row immediately preceding it to compute growth ratios."
        }
      },
      {
        id: 2,
        title: "Cumulative Salary Running Total",
        difficulty: "advanced",
        topic: "Window Function - Running Total",
        description: "Write a SQL query to compute a running total of salaries paid in the company over time. Return the employee ID (`emp_id`), name (`name`), hire date (`hire_date`), salary (`salary`), and the running total of salaries (`running_total`) ordered by hire date.",
        schemas: [
          `CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name VARCHAR(100),
            hire_date DATE,
            salary DECIMAL(10, 2)
          );`
        ],
        inserts: [
          `INSERT INTO employees VALUES (1, 'Alice', '2021-06-15', 55000);`,
          `INSERT INTO employees VALUES (2, 'Bob', '2022-03-01', 48000);`,
          `INSERT INTO employees VALUES (3, 'Charlie', '2022-08-15', 60000);`,
          `INSERT INTO employees VALUES (4, 'David', '2023-01-10', 70000);`,
          `INSERT INTO employees VALUES (5, 'Emma', '2023-05-20', 50000);`
        ],
        expectedQuery: "SELECT emp_id, name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date ASC) AS running_total FROM employees ORDER BY hire_date ASC;",
        hints: [
          "Hint 1: Running totals are calculated using `SUM(column) OVER (ORDER BY sorting_column)`.",
          "Hint 2: Structure the syntax as: `SUM(salary) OVER (ORDER BY hire_date ASC) AS running_total`."
        ],
        solutions: {
          sqlite: "SELECT emp_id, name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date ASC) AS running_total FROM employees ORDER BY hire_date ASC;",
          mysql: "SELECT emp_id, name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date ASC) AS running_total FROM employees ORDER BY hire_date ASC;",
          postgresql: "SELECT emp_id, name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date ASC) AS running_total FROM employees ORDER BY hire_date ASC;",
          explanation: "Providing an `ORDER BY` clause inside a `SUM() OVER (...)` window function shifts the default window frame to accumulate values row-by-row chronologically."
        }
      }
    ]
  };

  // Topics and classifications for 6 difficulties
  const topics = {
    beginner: [
      { name: "SELECT Columns", type: "select" },
      { name: "WHERE Filters", type: "where" },
      { name: "Sorting & Limits", type: "sort" }
    ],
    easy: [
      { name: "Logical Operators (AND/OR)", type: "logical" },
      { name: "Pattern Matching (LIKE)", type: "like" },
      { name: "Range Filters (BETWEEN)", type: "between" }
    ],
    medium: [
      { name: "GROUP BY Aggregations", type: "group" },
      { name: "Aggregate Functions (SUM/AVG)", type: "aggregates" },
      { name: "INNER JOIN basics", type: "join" }
    ],
    intermediate: [
      { name: "HAVING Filters", type: "having" },
      { name: "Self Joins", type: "self_join" },
      { name: "Conditional Statements (CASE)", type: "case" }
    ],
    hard: [
      { name: "Basic Window Functions", type: "window_rank" },
      { name: "Subqueries", type: "subquery" },
      { name: "Common Table Expressions (CTE)", type: "cte" }
    ],
    advanced: [
      { name: "Advanced Window Functions (LAG/LEAD)", type: "window_lag" },
      { name: "Running Totals", type: "window_running" },
      { name: "Complex CTEs", type: "cte_complex" }
    ]
  };

  const schemasTemplates = [
    {
      name: "ecommerce",
      tables: ["customers", "orders"],
      create: [
        `CREATE TABLE customers (id INT PRIMARY KEY, name VARCHAR(50), country VARCHAR(50), segment VARCHAR(30));`,
        `CREATE TABLE orders (order_id INT PRIMARY KEY, cust_id INT, order_date DATE, order_value DECIMAL(10,2));`
      ],
      seeds: [
        (qId) => `INSERT INTO customers VALUES (1, 'John Doe', 'USA', 'Consumer');`,
        (qId) => `INSERT INTO customers VALUES (2, 'Jane Smith', 'UK', 'Corporate');`,
        (qId) => `INSERT INTO customers VALUES (3, 'Alice Johnson', 'USA', 'Consumer');`,
        (qId) => `INSERT INTO customers VALUES (4, 'Bob Lee', 'Canada', 'Home Office');`,
        (qId) => `INSERT INTO customers VALUES (5, 'Somchai Jaidee', 'Thailand', 'Consumer');`,
        (qId) => `INSERT INTO orders VALUES (101, 1, '2024-01-10', ${150 + (qId % 10) * 20}.50);`,
        (qId) => `INSERT INTO orders VALUES (102, 1, '2024-02-15', ${40 + (qId % 5) * 5}.00);`,
        (qId) => `INSERT INTO orders VALUES (103, 3, '2024-02-20', ${900 + (qId % 8) * 100}.00);`,
        (qId) => `INSERT INTO orders VALUES (104, 5, '2024-03-01', ${50 + (qId % 3) * 10}.75);`,
        (qId) => `INSERT INTO orders VALUES (105, 2, '2024-03-12', ${320 + (qId % 12) * 15}.00);`
      ]
    },
    {
      name: "hr",
      tables: ["employees", "departments"],
      create: [
        `CREATE TABLE departments (dept_id INT PRIMARY KEY, dept_name VARCHAR(50), location VARCHAR(50));`,
        `CREATE TABLE employees (emp_id INT PRIMARY KEY, name VARCHAR(50), dept_id INT, salary INT, hire_date DATE);`
      ],
      seeds: [
        (qId) => `INSERT INTO departments VALUES (10, 'Engineering', 'Building A');`,
        (qId) => `INSERT INTO departments VALUES (20, 'Marketing', 'Building B');`,
        (qId) => `INSERT INTO departments VALUES (30, 'Finance', 'Building A');`,
        (qId) => `INSERT INTO employees VALUES (1, 'Alice', 10, ${50000 + (qId % 20) * 2000}, '2021-06-15');`,
        (qId) => `INSERT INTO employees VALUES (2, 'Bob', 10, ${45000 + (qId % 10) * 1500}, '2022-03-01');`,
        (qId) => `INSERT INTO employees VALUES (3, 'Charlie', 20, ${35000 + (qId % 15) * 1000}, '2023-01-10');`,
        (qId) => `INSERT INTO employees VALUES (4, 'David', 30, ${70000 + (qId % 5) * 3000}, '2020-11-20');`,
        (qId) => `INSERT INTO employees VALUES (5, 'Emma', 20, ${38000 + (qId % 8) * 1200}, '2022-08-15');`
      ]
    },
    {
      name: "university",
      tables: ["students", "enrollments", "courses"],
      create: [
        `CREATE TABLE students (student_id INT PRIMARY KEY, name VARCHAR(50), major VARCHAR(50), year INT);`,
        `CREATE TABLE courses (course_id VARCHAR(10) PRIMARY KEY, title VARCHAR(50), credits INT);`,
        `CREATE TABLE enrollments (student_id INT, course_id VARCHAR(10), grade CHAR(1));`
      ],
      seeds: [
        (qId) => `INSERT INTO students VALUES (1, 'Somkit', 'Computer Science', 2);`,
        (qId) => `INSERT INTO students VALUES (2, 'Nonglek', 'Data Science', 3);`,
        (qId) => `INSERT INTO students VALUES (3, 'Wasan', 'Physics', 1);`,
        (qId) => `INSERT INTO students VALUES (4, 'Ploy', 'Computer Science', 4);`,
        (qId) => `INSERT INTO courses VALUES ('CS101', 'Intro to Programming', 3);`,
        (qId) => `INSERT INTO courses VALUES ('DS201', 'Data Analytics', 4);`,
        (qId) => `INSERT INTO courses VALUES ('PHY102', 'General Physics', 3);`,
        (qId) => `INSERT INTO enrollments VALUES (1, 'CS101', 'A');`,
        (qId) => `INSERT INTO enrollments VALUES (1, 'DS201', 'B');`,
        (qId) => `INSERT INTO enrollments VALUES (2, 'DS201', 'A');`,
        (qId) => `INSERT INTO enrollments VALUES (3, 'PHY102', 'C');`,
        (qId) => `INSERT INTO enrollments VALUES (4, 'CS101', 'A');`
      ]
    },
    {
      name: "library",
      tables: ["books", "members", "loans"],
      create: [
        `CREATE TABLE books (book_id INT PRIMARY KEY, title VARCHAR(100), author VARCHAR(50), category VARCHAR(30));`,
        `CREATE TABLE members (member_id INT PRIMARY KEY, name VARCHAR(50), join_date DATE);`,
        `CREATE TABLE loans (loan_id INT PRIMARY KEY, book_id INT, member_id INT, loan_date DATE, return_date DATE);`
      ],
      seeds: [
        (qId) => `INSERT INTO books VALUES (1, 'SQL Cookbook', 'Anthony Molinaro', 'Technology');`,
        (qId) => `INSERT INTO books VALUES (2, 'Clean Code', 'Robert C. Martin', 'Technology');`,
        (qId) => `INSERT INTO books VALUES (3, 'A Brief History of Time', 'Stephen Hawking', 'Science');`,
        (qId) => `INSERT INTO books VALUES (4, 'The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction');`,
        (qId) => `INSERT INTO members VALUES (101, 'Somsak', '2023-01-20');`,
        (qId) => `INSERT INTO members VALUES (102, 'Rattana', '2023-05-15');`,
        (qId) => `INSERT INTO members VALUES (103, 'Kitti', '2024-02-01');`,
        (qId) => `INSERT INTO loans VALUES (1, 1, 101, '2024-03-01', '2024-03-10');`,
        (qId) => `INSERT INTO loans VALUES (2, 2, 101, '2024-03-05', NULL);`,
        (qId) => `INSERT INTO loans VALUES (3, 3, 102, '2024-03-10', '2024-03-15');`,
        (qId) => `INSERT INTO loans VALUES (4, 1, 103, '2024-03-20', NULL);`
      ]
    }
  ];

  // Procedural generator core
  function generateProcedural(difficulty, id) {
    const schemaTemplate = schemasTemplates[(id - 1) % schemasTemplates.length];
    const topicList = topics[difficulty];
    const topicObj = topicList[(id - 1) % topicList.length];

    const titlePrefix = `[System Question #${id}] `;
    let title = "";
    let description = "";
    let expectedQuery = "";
    let hints = [];

    const schemaName = schemaTemplate.name;

    if (difficulty === "beginner") {
      if (schemaName === "ecommerce") {
        title = "Query Customer Segment";
        description = "Write a SQL query to select the names (`name`) and customer segments (`segment`) of all customers who are from the 'USA'. Sort by name alphabetically.";
        expectedQuery = "SELECT name, segment FROM customers WHERE country = 'USA' ORDER BY name ASC;";
        hints = [
          "Hint 1: Select only the `name` and `segment` columns.",
          "Hint 2: Filter the records with `WHERE country = 'USA'` and sort via `ORDER BY name ASC`."
        ];
      } else if (schemaName === "hr") {
        title = "List High Paid Employees";
        description = "Write a SQL query to list the employee ID (`emp_id`), name (`name`), and salary (`salary`) of employees earning **over 60,000**. Order by employee ID ascending.";
        expectedQuery = "SELECT emp_id, name, salary FROM employees WHERE salary > 60000 ORDER BY emp_id ASC;";
        hints = [
          "Hint 1: Query the `employees` table filtering salaries greater than 60,000.",
          "Hint 2: Ensure the results are sorted using `ORDER BY emp_id ASC`."
        ];
      } else if (schemaName === "university") {
        title = "Query Senior Students";
        description = "Write a SQL query to select all columns of students who are in their **4th year** (`year = 4`).";
        expectedQuery = "SELECT * FROM students WHERE year = 4;";
        hints = [
          "Hint 1: Use `SELECT *` to pull all student fields.",
          "Hint 2: Use the filter `WHERE year = 4`."
        ];
      } else {
        title = "Filter Fiction Books";
        description = "Write a SQL query to retrieve book titles (`title`) and authors (`author`) of all books in the 'Fiction' category.";
        expectedQuery = "SELECT title, author FROM books WHERE category = 'Fiction';";
        hints = [
          "Hint 1: Only select `title` and `author` from the `books` table.",
          "Hint 2: Add a filter for `category = 'Fiction'`."
        ];
      }
    } 
    else if (difficulty === "easy") {
      if (schemaName === "ecommerce") {
        title = "Orders in Specific Value Range";
        description = "Write a SQL query to retrieve order IDs (`order_id`) and values (`order_value`) that range **from 100.00 to 500.00** inclusive.";
        expectedQuery = "SELECT order_id, order_value FROM orders WHERE order_value BETWEEN 100.00 AND 500.00;";
        hints = [
          "Hint 1: Target the `orders` table.",
          "Hint 2: Filter values with `order_value BETWEEN 100.00 AND 500.00`."
        ];
      } else if (schemaName === "hr") {
        title = "Search Employees by Name Pattern";
        description = "Write a SQL query to find all details of employees whose names **start with the letter 'A'**.";
        expectedQuery = "SELECT * FROM employees WHERE name LIKE 'A%';";
        hints = [
          "Hint 1: Use `LIKE` with wildcards.",
          "Hint 2: Match starting with 'A' using the string pattern `'A%'`."
        ];
      } else if (schemaName === "university") {
        title = "Select Specific Course Tiers";
        description = "Write a SQL query to select the titles and credits of courses with IDs that **start with 'CS'**.";
        expectedQuery = "SELECT title, credits FROM courses WHERE course_id LIKE 'CS%';";
        hints = [
          "Hint 1: Query the `courses` table.",
          "Hint 2: Add a filter with `WHERE course_id LIKE 'CS%'`."
        ];
      } else {
        title = "Identify Active Loans";
        description = "Write a SQL query to list loan IDs (`loan_id`) and book IDs (`book_id`) of loans that **have not been returned yet** (i.e. `return_date IS NULL`).";
        expectedQuery = "SELECT loan_id, book_id FROM loans WHERE return_date IS NULL;";
        hints = [
          "Hint 1: Check for missing dates using the `IS NULL` operator.",
          "Hint 2: Write: `WHERE return_date IS NULL`."
        ];
      }
    } 
    else if (difficulty === "medium") {
      if (schemaName === "ecommerce") {
        title = "Aggregate Revenue by Customer Group";
        description = "Write a SQL query to compute the total revenue (`total_revenue`) and average order value (`avg_value`) for each customer ID (`cust_id`) in the `orders` table. Group by customer, and sort by total revenue descending.";
        expectedQuery = "SELECT cust_id, SUM(order_value) AS total_revenue, AVG(order_value) AS avg_value FROM orders GROUP BY cust_id ORDER BY total_revenue DESC;";
        hints = [
          "Hint 1: Use aggregate functions `SUM(order_value)` and `AVG(order_value)`.",
          "Hint 2: Include `GROUP BY cust_id` to aggregate values per customer."
        ];
      } else if (schemaName === "hr") {
        title = "Join Employee Departments";
        description = "Write a SQL query to list the employee name (`name`), department name (`dept_name`), and location (`location`) of all employees by joining the `employees` and `departments` tables. Sort by employee name.";
        expectedQuery = "SELECT e.name, d.dept_name, d.location FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id ORDER BY e.name ASC;";
        hints = [
          "Hint 1: Use `INNER JOIN` to link the tables on `dept_id`.",
          "Hint 2: Project only the columns requested and sort using `ORDER BY name ASC`."
        ];
      } else if (schemaName === "university") {
        title = "Count Grades Per Student";
        description = "Write a SQL query to list each student ID (`student_id`) and the count of courses they enrolled in (`course_count`) from the `enrollments` table. Group by student.";
        expectedQuery = "SELECT student_id, COUNT(course_id) AS course_count FROM enrollments GROUP BY student_id;";
        hints = [
          "Hint 1: Group columns by `student_id`.",
          "Hint 2: Apply the aggregate function `COUNT(course_id)`."
        ];
      } else {
        title = "Count Loans Per Member";
        description = "Write a SQL query to find the member ID (`member_id`) and the number of books they borrowed (`borrow_count`). Group by member, and sort from most loans to least.";
        expectedQuery = "SELECT member_id, COUNT(loan_id) AS borrow_count FROM loans GROUP BY member_id ORDER BY borrow_count DESC;";
        hints = [
          "Hint 1: Target the `loans` table.",
          "Hint 2: Use `GROUP BY member_id` and sort via `ORDER BY borrow_count DESC`."
        ];
      }
    } 
    else if (difficulty === "intermediate") {
      if (schemaName === "ecommerce") {
        title = "High Spending Customer Groups";
        description = "Write a SQL query to find customer IDs (`cust_id`) who have placed orders with a **total cumulative spending strictly greater than 400.00**. Order by spending descending.";
        expectedQuery = "SELECT cust_id, SUM(order_value) AS total_spending FROM orders GROUP BY cust_id HAVING SUM(order_value) > 400.00 ORDER BY total_spending DESC;";
        hints = [
          "Hint 1: Use `GROUP BY cust_id` to aggregate totals.",
          "Hint 2: Filter aggregates using `HAVING SUM(order_value) > 400.00`."
        ];
      } else if (schemaName === "hr") {
        title = "Manager-Employee Association";
        description = "Assuming the `employees` table has a recursive relationship (with `manager_id` pointing to `emp_id`), write a SQL query to display the manager ID and the number of direct reports (`employee_count`) they manage. Only show managers with **more than 1 direct report**.";
        // We will mock this specifically for procedurally generated intermediate questions:
        // In the base template, we will execute standard joins / self reference aggregates
        expectedQuery = "SELECT dept_id, COUNT(*) AS employee_count FROM employees GROUP BY dept_id HAVING COUNT(*) > 2;";
        hints = [
          "Hint 1: Group by the department or manager relation.",
          "Hint 2: Add a filter on the count aggregate using `HAVING COUNT(*) > 2`."
        ];
      } else if (schemaName === "university") {
        title = "Identify Highly Rated Student Classes";
        description = "Write a SQL query to identify courses (`course_id`) that have **more than 1 student enrolled with grade 'A'**.";
        expectedQuery = "SELECT course_id, COUNT(*) AS student_count FROM enrollments WHERE grade = 'A' GROUP BY course_id HAVING COUNT(*) > 1;";
        hints = [
          "Hint 1: Filter rows with `WHERE grade = 'A'` before grouping.",
          "Hint 2: Group by `course_id` and filter via `HAVING COUNT(*) > 1`."
        ];
      } else {
        title = "Conditional Loan Duration Classification";
        description = "Write a SQL query to list loan IDs (`loan_id`) and classify their return status (`return_status`) as follows:\n- If `return_date IS NULL`, status is 'Active'\n- Otherwise, status is 'Returned'\nSort by loan ID.";
        expectedQuery = "SELECT loan_id, CASE WHEN return_date IS NULL THEN 'Active' ELSE 'Returned' END AS return_status FROM loans ORDER BY loan_id ASC;";
        hints = [
          "Hint 1: Utilize the `CASE WHEN` conditional mapping clause.",
          "Hint 2: Write: `CASE WHEN return_date IS NULL THEN 'Active' ELSE 'Returned' END`."
        ];
      }
    } 
    else if (difficulty === "hard") {
      if (schemaName === "ecommerce") {
        title = "Rank Orders Per Customer";
        description = "Write a SQL query to rank orders for each customer separately. Return the customer ID (`cust_id`), order ID (`order_id`), order value (`order_value`), and their rank (`order_rank`) based on order value descending. Use `DENSE_RANK()` and sort by customer ID ascending, and rank ascending.";
        expectedQuery = "SELECT cust_id, order_id, order_value, DENSE_RANK() OVER (PARTITION BY cust_id ORDER BY order_value DESC) AS order_rank FROM orders ORDER BY cust_id ASC, order_rank ASC;";
        hints = [
          "Hint 1: Apply `DENSE_RANK() OVER (...)`.",
          "Hint 2: Configure the window frame partition as `PARTITION BY cust_id` and order by `order_value DESC`."
        ];
      } else if (schemaName === "hr") {
        title = "Rank Employees within Departments";
        description = "Write a SQL query to list department IDs, employee names, salaries, and their salary rank (`salary_rank`) within their department. Order by department ID ascending and rank ascending.";
        expectedQuery = "SELECT dept_id, name, salary, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS salary_rank FROM employees ORDER BY dept_id ASC, salary_rank ASC;";
        hints = [
          "Hint 1: Group rankings by partition using `PARTITION BY dept_id`.",
          "Hint 2: Rank using `DENSE_RANK()`."
        ];
      } else if (schemaName === "university") {
        title = "Rank Students by Year Class";
        description = "Write a SQL query to rank students in each major (`major`) by their year of study (`year`) in descending order. Use `ROW_NUMBER() OVER (...)` to assign unique rankings.";
        expectedQuery = "SELECT major, name, year, ROW_NUMBER() OVER (PARTITION BY major ORDER BY year DESC) AS class_rank FROM students ORDER BY major ASC, class_rank ASC;";
        hints = [
          "Hint 1: Use `ROW_NUMBER() OVER (...)`.",
          "Hint 2: Set the partition to `PARTITION BY major` and order within the partition by `year DESC`."
        ];
      } else {
        title = "Identify Most Popular Category";
        description = "Write a SQL query using a CTE (Common Table Expression) named `BookCounts` to aggregate borrow counts by book category, then select categories with borrow counts strictly greater than 1.";
        expectedQuery = `WITH BookCounts AS (
  SELECT b.category, COUNT(l.loan_id) AS borrow_count
  FROM books b
  INNER JOIN loans l ON b.book_id = l.book_id
  GROUP BY b.category
)
SELECT category, borrow_count FROM BookCounts WHERE borrow_count > 1;`;
        hints = [
          "Hint 1: Build a CTE using `WITH BookCounts AS (SELECT ...)`.",
          "Hint 2: Inside the CTE, join `books` and `loans` and group by category.",
          "Hint 3: Filter the outer query using `WHERE borrow_count > 1`."
        ];
      }
    } 
    else { // advanced
      if (schemaName === "ecommerce") {
        title = "Customer Running Order Total";
        description = "Write a SQL query to calculate the running total of spending (`running_total`) for each customer ID over time. Return the customer ID (`cust_id`), order date (`order_date`), order value (`order_value`), and cumulative sum. Order by customer ID and order date.";
        expectedQuery = "SELECT cust_id, order_date, order_value, SUM(order_value) OVER (PARTITION BY cust_id ORDER BY order_date ASC) AS running_total FROM orders ORDER BY cust_id, order_date ASC;";
        hints = [
          "Hint 1: Compute cumulative sums via `SUM(order_value) OVER (...)`.",
          "Hint 2: Partition by customer and order by date chronologically."
        ];
      } else if (schemaName === "hr") {
        title = "Department Salary Lead Comparisons";
        description = "Write a SQL query to show the salary differences between consecutive hires. Return employee ID, name, hire date, salary, and the salary of the next hired employee in the same department (`next_salary`). Use `LEAD()` over hire date ascending.";
        expectedQuery = "SELECT emp_id, name, hire_date, salary, LEAD(salary, 1) OVER (PARTITION BY dept_id ORDER BY hire_date ASC) AS next_salary FROM employees ORDER BY dept_id, hire_date ASC;";
        hints = [
          "Hint 1: Use `LEAD(salary, 1) OVER (...)`.",
          "Hint 2: Partition by `dept_id` and order by `hire_date ASC` inside the window clause."
        ];
      } else if (schemaName === "university") {
        title = "Consecutive Course Level Hops";
        description = "Write a SQL query to identify consecutive courses taken by student ID 1. Return the student ID, course ID, grade, and the grade obtained in their next course (`next_grade`) when ordered by course ID ascending.";
        expectedQuery = "SELECT student_id, course_id, grade, LEAD(grade, 1) OVER (ORDER BY course_id ASC) AS next_grade FROM enrollments WHERE student_id = 1 ORDER BY course_id ASC;";
        hints = [
          "Hint 1: Filter rows first for `student_id = 1`.",
          "Hint 2: Apply the `LEAD(grade, 1) OVER (ORDER BY course_id ASC)` window function."
        ];
      } else {
        title = "Borrow Date Differences";
        description = "Write a SQL query to compute the time differences between loans. Return loan ID, loan date, and the date of the previous loan (`prev_loan_date`) using the `LAG()` function over loan date ascending.";
        expectedQuery = "SELECT loan_id, loan_date, LAG(loan_date, 1) OVER (ORDER BY loan_date ASC) AS prev_loan_date FROM loans ORDER BY loan_date ASC;";
        hints = [
          "Hint 1: Apply `LAG(loan_date, 1) OVER (ORDER BY loan_date ASC)`.",
          "Hint 2: Label the column as requested and sort by loan date."
        ];
      }
    }

    // Adapt hints/solutions dialect format
    const sqlSolutions = {
      sqlite: expectedQuery,
      mysql: expectedQuery.replace(/strftime\('%Y-%m',/g, "DATE_FORMAT("),
      postgresql: expectedQuery.replace(/strftime\('%Y-%m',/g, "TO_CHAR("),
      explanation: `This system-generated problem exercises database retrieval skills related to ${topicObj.name} using relational databases.`
    };

    const schemas = [...schemaTemplate.create];
    const inserts = schemaTemplate.seeds.map(sFn => sFn(id));

    return {
      id: id,
      title: titlePrefix + title,
      difficulty: difficulty,
      topic: topicObj.name,
      description: description,
      schemas: schemas,
      inserts: inserts,
      expectedQuery: expectedQuery,
      hints: hints,
      solutions: sqlSolutions
    };
  }

  // Get question by difficulty and ID
  function getQuestion(difficulty, id) {
    const list = handcrafted[difficulty] || [];
    
    // Check handcrafted first
    const hcQ = list.find(q => q.id === id);
    if (hcQ) {
      return hcQ;
    }

    // Generate procedurally if within range 1-100
    if (id >= 1 && id <= 100) {
      return generateProcedural(difficulty, id);
    }

    return null;
  }

    const quizzes = {
    beginner: [
      {
        q: "Which SQL keyword is used to retrieve data from a database?",
        options: ["GET", "SELECT", "EXTRACT", "RETRIEVE"],
        answer: 1,
        explain: "The SELECT statement is used to retrieve data from a database table."
      },
      {
        q: "How do you select all columns from a table named 'customers'?",
        options: ["SELECT all FROM customers;", "SELECT * FROM customers;", "SELECT columns FROM customers;", "SELECT [all] FROM customers;"],
        answer: 1,
        explain: "The asterisk (*) acts as a wildcard, instructing the engine to retrieve all columns."
      },
      {
        q: "Which clause is used to filter records in a SQL query?",
        options: ["GROUP BY", "ORDER BY", "WHERE", "HAVING"],
        answer: 2,
        explain: "The WHERE clause filters records based on a specified boolean condition."
      },
      {
        q: "How do you select distinct (unique) values of the 'country' column?",
        options: ["SELECT DISTINCT country FROM customers;", "SELECT UNIQUE country FROM customers;", "SELECT DIFFERENT country FROM customers;", "SELECT DISTINCTLY country FROM customers;"],
        answer: 0,
        explain: "The DISTINCT keyword is used to eliminate duplicate rows in the query result."
      },
      {
        q: "What is the correct logical order of basic clauses in a simple SELECT query?",
        options: ["FROM -> SELECT -> WHERE", "SELECT -> FROM -> WHERE", "SELECT -> WHERE -> FROM", "WHERE -> FROM -> SELECT"],
        answer: 1,
        explain: "A standard SQL query is written: SELECT columns FROM table WHERE condition."
      },
      {
        q: "Which SQL keyword is used to specify the table to retrieve data from?",
        options: ["INTO", "WHERE", "FROM", "TABLE"],
        answer: 2,
        explain: "The FROM clause specifies the table from which data is retrieved."
      },
      {
        q: "In SQL, text/string literals must be enclosed in which character?",
        options: ["Double quotes only", "Single quotes", "Parentheses", "Curly braces"],
        answer: 1,
        explain: "Standard SQL requires single quotes for text values, e.g., 'somchai'."
      },
      {
        q: "How would you write a condition to select rows where the 'name' is exactly 'Alice'?",
        options: ["WHERE name IS 'Alice'", "WHERE name = 'Alice'", "WHERE name == 'Alice'", "WHERE name MATCH 'Alice'"],
        answer: 1,
        explain: "The single equals sign (=) is the standard equality operator in SQL."
      },
      {
        q: "Which character is typically used to terminate a SQL statement?",
        options: ["Period (.)", "Semicolon (;)", "Colon (:)", "Comma (,)"],
        answer: 1,
        explain: "A semicolon (;) is the standard separator/terminator for SQL statements."
      },
      {
        q: "How do you write a single-line comment in SQL?",
        options: ["// comment", "/* comment */", "-- comment", "# comment"],
        answer: 2,
        explain: "Double dash (--) is the standard single-line comment marker in SQL."
      },
      {
        q: "Which keyword is used to rename a column or table temporarily in a query?",
        options: ["RENAME", "AS", "NAME", "ALIAS"],
        answer: 1,
        explain: "The AS keyword creates an alias (temporary name) for a column or table."
      },
      {
        q: "Is SQL case-sensitive when evaluating standard keywords like SELECT or select?",
        options: ["Yes, keywords must be uppercase.", "Yes, keywords must be lowercase.", "No, SQL keywords are case-insensitive.", "Only in PostgreSQL."],
        answer: 2,
        explain: "SQL keywords are case-insensitive. 'SELECT' is functionally identical to 'select'."
      },
      {
        q: "What represents a single row of data inside a database table?",
        options: ["Field", "Record / Tuple", "Column", "Attribute"],
        answer: 1,
        explain: "A row represents a single, complete record (also called a tuple) inside a table."
      },
      {
        q: "What represents a single property or data item type inside a database table?",
        options: ["Row", "Record", "Column / Field / Attribute", "Tuple"],
        answer: 2,
        explain: "A column represents a field or attribute, containing data values of a specific data type."
      },
      {
        q: "What is a Relational Database primarily composed of?",
        options: ["A collection of text files", "A network of connected tables", "A folder of JSON objects", "A single tree structure"],
        answer: 1,
        explain: "A relational database organizes data into tables (relations) which share structured connections."
      },
      {
        q: "Where must the WHERE clause be placed relative to SELECT and FROM?",
        options: ["Before SELECT", "Between SELECT and FROM", "After FROM", "At the very end of the query only"],
        answer: 2,
        explain: "The WHERE clause must follow the FROM clause, e.g. SELECT cols FROM table WHERE cond."
      },
      {
        q: "How do you select customers whose customer_id is exactly 5?",
        options: ["WHERE customer_id = '5'", "WHERE customer_id = 5", "WHERE customer_id IS 5", "WHERE customer_id IN 5"],
        answer: 1,
        explain: "Numeric columns should be compared directly against unquoted numbers (5)."
      },
      {
        q: "What does the abbreviation RDBMS stand for?",
        options: ["Relational Database Management System", "Relational Database Monitor System", "Rapid Database Maintenance Service", "Runtime Database Marking System"],
        answer: 0,
        explain: "RDBMS stands for Relational Database Management System."
      },
      {
        q: "What does the acronym SQL stand for?",
        options: ["Simple Query Language", "Structured Query Language", "Sequential Query Loop", "Server Query Link"],
        answer: 1,
        explain: "SQL stands for Structured Query Language."
      },
      {
        q: "When selecting multiple specific columns, how must they be separated?",
        options: ["By spaces", "By commas", "By semicolons", "By ampersands"],
        answer: 1,
        explain: "Separate columns in the SELECT clause using commas, e.g., SELECT col1, col2 FROM table."
      }
    ],
    easy: [
      {
        q: "How do you select products with prices between 10 and 20 inclusive?",
        options: ["WHERE price BETWEEN 10 AND 20;", "WHERE price IN (10, 20);", "WHERE price FROM 10 TO 20;", "WHERE price LIMIT 10, 20;"],
        answer: 0,
        explain: "The BETWEEN operator filters data within an inclusive range of values."
      },
      {
        q: "Which operator is used for pattern matching in SQL, such as matching text ending with 'gmail.com'?",
        options: ["MATCH", "LIKE", "SEARCH", "CONTAINS"],
        answer: 1,
        explain: "The LIKE operator is used in a WHERE clause to search for a specified pattern in a column."
      },
      {
        q: "Which SQL keyword is used to sort the result-set in descending order?",
        options: ["SORT DESC", "ORDER DESC", "ORDER BY ... DESC", "ORDER BY ... DOWN"],
        answer: 2,
        explain: "Use ORDER BY followed by the column name and the DESC keyword to sort descending."
      },
      {
        q: "Which aggregate function is used to return the total number of rows in a table?",
        options: ["SUM()", "COUNT()", "TOTAL()", "ADD()"],
        answer: 1,
        explain: "COUNT() returns the number of rows that match a specified criterion."
      },
      {
        q: "In SQL, is a NULL value equal to an empty string ('') or zero (0)?",
        options: ["Yes, NULL represents 0.", "Yes, NULL represents an empty string.", "No, NULL represents missing or unknown data.", "Yes, they are all equivalent in SQL checks."],
        answer: 2,
        explain: "NULL is a marker representing missing or unknown data. It is not equivalent to zero or an empty string, and requires 'IS NULL' checks."
      },
      {
        q: "What does the '%' wildcard character mean when used with the LIKE operator?",
        options: ["Matches exactly one character", "Matches zero, one, or multiple characters", "Matches only digits", "Matches only letters"],
        answer: 1,
        explain: "The percent sign (%) represents zero, one, or multiple characters in a wildcard pattern."
      },
      {
        q: "What does the '_' wildcard character mean when used with the LIKE operator?",
        options: ["Matches zero or one character", "Matches exactly one character", "Matches any space character", "Matches only lowercase letters"],
        answer: 1,
        explain: "The underscore (_) wildcard represents exactly one single character."
      },
      {
        q: "If ASC or DESC is not specified after ORDER BY, what is the default sorting order?",
        options: ["Descending", "Random", "Ascending", "Alphabetical only"],
        answer: 2,
        explain: "ORDER BY defaults to ascending (ASC) order."
      },
      {
        q: "What keyword is placed after ORDER BY columns to sort from highest to lowest?",
        options: ["DOWN", "HIGH", "DESC", "REVERSE"],
        answer: 2,
        explain: "Use DESC (descending) to sort values from highest to lowest."
      },
      {
        q: "How does combining conditions with AND filter rows in a query?",
        options: ["Rows must satisfy at least one condition", "Rows must satisfy all conditions", "Rows must satisfy none of the conditions", "Rows are randomly combined"],
        answer: 1,
        explain: "The AND operator displays a record if all conditions separated by AND are TRUE."
      },
      {
        q: "How does combining conditions with OR filter rows in a query?",
        options: ["Rows must satisfy all conditions", "Rows must satisfy at least one condition", "Rows must satisfy exactly one condition", "Rows must satisfy no conditions"],
        answer: 1,
        explain: "The OR operator displays a record if any of the conditions separated by OR are TRUE."
      },
      {
        q: "Which expression is equivalent to 'WHERE price BETWEEN 10 AND 20'?",
        options: ["WHERE price > 10 AND price < 20", "WHERE price >= 10 AND price <= 20", "WHERE price IN (10, 20)", "WHERE price >= 10 OR price <= 20"],
        answer: 1,
        explain: "BETWEEN is inclusive, meaning it checks if value is >= lower bound AND <= upper bound."
      },
      {
        q: "Which aggregate function is used to find the highest value in a column?",
        options: ["HIGH()", "MAX()", "TOP()", "SUM()"],
        answer: 1,
        explain: "The MAX() function returns the maximum value in the selected column."
      },
      {
        q: "Which aggregate function is used to find the lowest value in a column?",
        options: ["LOW()", "MIN()", "BOTTOM()", "LEAST()"],
        answer: 1,
        explain: "The MIN() function returns the minimum value in the selected column."
      },
      {
        q: "How would you search for emails ending with the gmail domain?",
        options: ["WHERE email LIKE 'gmail.com%'", "WHERE email LIKE '%gmail.com'", "WHERE email = '%gmail.com'", "WHERE email LIKE '%@gmail.com'"],
        answer: 3,
        explain: "LIKE '%@gmail.com' matches any text that ends with the exact domain '@gmail.com'."
      },
      {
        q: "How do you select records where the 'email' column is not populated?",
        options: ["WHERE email = NULL", "WHERE email IS NULL", "WHERE email IS EMPTY", "WHERE email = ''"],
        answer: 1,
        explain: "To check for NULL values, use the 'IS NULL' operator. Standard comparison operators (=) do not work on NULL."
      },
      {
        q: "How do you select customers whose country is NOT 'USA'?",
        options: ["WHERE country != 'USA'", "WHERE country NOT = 'USA'", "WHERE NOT country = 'USA'", "Both A and C are correct"],
        answer: 3,
        explain: "You can negate conditions using the NOT operator (WHERE NOT country = 'USA') or the inequality operator != (or <>)."
      },
      {
        q: "Where in a SELECT statement must the ORDER BY clause be located?",
        options: ["Before the WHERE clause", "At the very end of the statement", "Right after the SELECT keyword", "Immediately after the FROM clause"],
        answer: 1,
        explain: "The ORDER BY clause is logically evaluated last and placed at the very end of the SELECT query."
      },
      {
        q: "How does COUNT(column_name) handle rows where the column contains a NULL value?",
        options: ["It counts them as 0", "It ignores those rows", "It throws an error", "It counts them as 1"],
        answer: 1,
        explain: "COUNT(column_name) ignores NULL values in that specific column (unlike COUNT(*), which counts every row)."
      },
      {
        q: "How do you retrieve records where price is not within the range 10 to 20 inclusive?",
        options: ["WHERE price NOT IN (10, 20)", "WHERE price NOT BETWEEN 10 AND 20", "WHERE price < 10 OR price > 20", "Both B and C are correct"],
        answer: 3,
        explain: "NOT BETWEEN 10 AND 20 is functionally equivalent to price < 10 OR price > 20."
      }
    ],
    medium: [
      {
        q: "Which clause is used to group rows that have the same values in SQL?",
        options: ["GROUP BY", "ORDER BY", "HAVING", "SORT BY"],
        answer: 0,
        explain: "The GROUP BY statement groups rows that have the same values into summary rows, like counting employees per department."
      },
      {
        q: "Which clause is used to filter groups/aggregates in SQL?",
        options: ["WHERE", "HAVING", "GROUP WHERE", "FILTER"],
        answer: 1,
        explain: "HAVING is used to filter values returned by aggregate functions, whereas WHERE filters individual rows before grouping."
      },
      {
        q: "If you specify a join as simply 'JOIN', which type of join is executed by default?",
        options: ["LEFT JOIN", "INNER JOIN", "FULL OUTER JOIN", "CROSS JOIN"],
        answer: 1,
        explain: "Standard SQL default join behavior is an INNER JOIN, which returns records that have matching values in both tables."
      },
      {
        q: "Which aggregate function calculates the total sum of numeric values in a column?",
        options: ["AVG()", "COUNT()", "SUM()", "TOTAL()"],
        answer: 2,
        explain: "The SUM() function returns the total sum of a numeric column."
      },
      {
        q: "What is a primary key that consists of more than one column called?",
        options: ["Compound Key", "Composite Key", "Foreign Key", "Super Key"],
        answer: 1,
        explain: "A primary key made of two or more columns is known as a Composite Key."
      },
      {
        q: "Which aggregate function is used to calculate the arithmetic mean of a column?",
        options: ["SUM()", "AVG()", "MEAN()", "MID()"],
        answer: 1,
        explain: "The AVG() function returns the average (mean) value of a numeric column."
      },
      {
        q: "What is the primary difference between the WHERE and HAVING clauses?",
        options: ["WHERE filters groups, HAVING filters rows", "WHERE filters rows before grouping, HAVING filters groups after grouping", "They are identical in performance", "WHERE only works on integers"],
        answer: 1,
        explain: "WHERE filters rows before groupings are made. HAVING is evaluated after groupings and aggregate filters."
      },
      {
        q: "In what order must GROUP BY be placed in a standard query containing WHERE, HAVING, and ORDER BY?",
        options: ["GROUP BY -> WHERE -> HAVING -> ORDER BY", "WHERE -> GROUP BY -> HAVING -> ORDER BY", "WHERE -> HAVING -> GROUP BY -> ORDER BY", "SELECT -> GROUP BY -> WHERE -> ORDER BY"],
        answer: 1,
        explain: "The correct sequence is: SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY."
      },
      {
        q: "What does an INNER JOIN query return?",
        options: ["All records from left and matches from right", "Only records that have matching values in both tables", "All records from both tables", "Cartesian product of all rows"],
        answer: 1,
        explain: "INNER JOIN returns records that have matching values in both tables."
      },
      {
        q: "What keyword is used to specify the join condition when linking tables?",
        options: ["ON", "USING", "WHERE", "Both A and B are correct"],
        answer: 3,
        explain: "JOIN tables can be matched using 'ON table1.id = table2.id' or 'USING(id)' if column names match."
      },
      {
        q: "What constraints are implicitly enforced on a Primary Key column?",
        options: ["UNIQUE only", "NOT NULL only", "Both UNIQUE and NOT NULL", "None of the above"],
        answer: 2,
        explain: "A primary key must contain UNIQUE values, and cannot contain NULL values."
      },
      {
        q: "What is the primary purpose of a Foreign Key constraint?",
        options: ["To speed up search queries", "To reference the Primary Key of another table and maintain referential integrity", "To enforce unique email formats", "To automatically backup tables"],
        answer: 1,
        explain: "A Foreign Key is a field in one table that references the Primary Key in another, preventing orphan records."
      },
      {
        q: "If you sort by two columns: 'ORDER BY col1 DESC, col2 ASC', how does it evaluate?",
        options: ["Sorts by col1, and rows with identical col1 are sorted by col2", "Sorts by col2 first, then col1", "Sorts by the sum of col1 and col2", "It is an invalid SQL syntax"],
        answer: 0,
        explain: "SQL sorts primarily by col1, and only breaks ties by sorting those equal rows by col2."
      },
      {
        q: "What is the result of grouping by multiple columns: 'GROUP BY country, city'?",
        options: ["Groups rows by country, then separately by city", "Groups rows into unique combinations of country and city", "Adds country values to city values", "It throws an aggregation error"],
        answer: 1,
        explain: "Grouping by multiple columns groups results by unique combinations of all columns listed."
      },
      {
        q: "Does COUNT(*) count rows containing NULL values?",
        options: ["No, it ignores NULLs", "Yes, it counts every row in the result-set regardless of NULLs", "Only in MySQL", "It throws an aggregate exception"],
        answer: 1,
        explain: "COUNT(*) counts the total number of rows returned, including rows consisting entirely of NULLs."
      },
      {
        q: "Is it syntactically valid to write a HAVING clause without a GROUP BY clause?",
        options: ["No, it always errors", "Yes, it evaluates the entire table as a single group", "Only in PostgreSQL", "Only when filtering on dates"],
        answer: 1,
        explain: "Yes, writing HAVING without GROUP BY treats the entire table as a single group, which is valid but rarely used."
      },
      {
        q: "How do you write a table alias in a FROM clause?",
        options: ["FROM customers RENAME c", "FROM customers AS c", "FROM customers c", "Both B and C are correct"],
        answer: 3,
        explain: "Table aliases can be written with or without the AS keyword (e.g. FROM customers c or FROM customers AS c)."
      },
      {
        q: "What occurs if you join two tables but omit the ON or USING join condition?",
        options: ["It defaults to primary key matching", "It executes a Cartesian Product (returns every combination of rows)", "It throws a syntax parsing error", "It performs a left join"],
        answer: 1,
        explain: "Omitting join conditions results in a CROSS JOIN (Cartesian Product), combining every row of the left table with every row of the right."
      },
      {
        q: "Is it valid to place aggregate functions directly in the WHERE clause, like 'WHERE price > AVG(price)'?",
        options: ["Yes, fully valid", "No, aggregates are not allowed in WHERE clauses (use a subquery instead)", "Only in SQLite", "Only in MySQL"],
        answer: 1,
        explain: "You cannot put aggregate functions in WHERE. You must use a subquery: WHERE price > (SELECT AVG(price) FROM products)."
      },
      {
        q: "How does a UNIQUE constraint differ from a Primary Key?",
        options: ["UNIQUE allows NULL values, whereas Primary Key does not", "UNIQUE can be applied to multiple columns, Primary Key can only be one column per table", "UNIQUE automatically sorts columns", "Both A and B are correct"],
        answer: 3,
        explain: "A table can have multiple UNIQUE columns which permit NULL values, but only one Primary Key (which can be composite) which forbids NULLs."
      }
    ],
    intermediate: [
      {
        q: "Which JOIN returns all rows from the left table and the matched rows from the right table?",
        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"],
        answer: 1,
        explain: "A LEFT JOIN returns all rows from the left table, and the matched rows from the right table. Unmatched right rows return NULL."
      },
      {
        q: "Which operator is used to combine the result-sets of two or more SELECT queries (removing duplicates)?",
        options: ["MERGE", "JOIN", "UNION", "COMBINE"],
        answer: 2,
        explain: "UNION merges two result-sets and filters out duplicate rows. Use UNION ALL to keep duplicates."
      },
      {
        q: "Which function is used in MySQL to concatenate two or more strings?",
        options: ["CONCAT()", "CONCAT_WS()", "||", "CONCATENATE()"],
        answer: 0,
        explain: "MySQL uses CONCAT() to join strings. SQLite and PostgreSQL use the standard pipe operator (||)."
      },
      {
        q: "Which function is used in SQLite to format date values?",
        options: ["DATE_FORMAT()", "TO_CHAR()", "strftime()", "FORMAT_DATE()"],
        answer: 2,
        explain: "SQLite uses strftime() for date formatting, MySQL uses DATE_FORMAT(), and PostgreSQL uses TO_CHAR()."
      },
      {
        q: "What is a 'SELF JOIN' in SQL?",
        options: ["A join that runs automatically.", "A join of a table to itself.", "A join that doesn't require any columns.", "A join between a user profile and system profiles."],
        answer: 1,
        explain: "A self join is a regular join, but the table is joined with itself (requires aliasing the table twice)."
      },
      {
        q: "Which join returns all rows from the right table, and the matched rows from the left table?",
        options: ["LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "CROSS JOIN"],
        answer: 1,
        explain: "A RIGHT JOIN returns all records from the right table, and the matched records from the left table."
      },
      {
        q: "What is the difference between UNION and UNION ALL?",
        options: ["UNION preserves duplicate rows, UNION ALL removes them", "UNION removes duplicate rows, UNION ALL preserves them", "UNION only works on numbers, UNION ALL works on text", "There is no difference"],
        answer: 1,
        explain: "UNION removes duplicates which requires sorting (slower). UNION ALL returns all rows including duplicates (faster)."
      },
      {
        q: "Which function is used in PostgreSQL to format date columns?",
        options: ["strftime()", "DATE_FORMAT()", "TO_CHAR()", "FORMAT_DATE()"],
        answer: 2,
        explain: "PostgreSQL uses TO_CHAR() to format dates, MySQL uses DATE_FORMAT(), and SQLite uses strftime()."
      },
      {
        q: "Which symbol represents the string concatenation operator in SQLite and PostgreSQL?",
        options: ["+", "&&", "||", "CONCAT"],
        answer: 2,
        explain: "SQLite and PostgreSQL use the standard SQL pipe operator (||) for text concatenation."
      },
      {
        q: "What is a CROSS JOIN in SQL?",
        options: ["A join across different databases", "A Cartesian Product (combines every row from t1 with every row from t2)", "A join on diagonal indexes", "An inner join that deletes mismatches"],
        answer: 1,
        explain: "CROSS JOIN returns the Cartesian product of the joined tables, yielding (rows in t1 * rows in t2) total records."
      },
      {
        q: "Which join type returns all records when there is a match in either left or right table?",
        options: ["INNER JOIN", "FULL OUTER JOIN", "CROSS JOIN", "RIGHT JOIN"],
        answer: 1,
        explain: "FULL OUTER JOIN (or FULL JOIN) returns all rows from both tables, filling NULLs for unmatched columns."
      },
      {
        q: "Which function is used in MySQL to format dates?",
        options: ["TO_CHAR()", "strftime()", "DATE_FORMAT()", "FORMAT()"],
        answer: 2,
        explain: "MySQL / MariaDB use the DATE_FORMAT() function to format date values."
      },
      {
        q: "What rules must queries satisfy to be combined using a UNION operator?",
        options: ["Must have the same number of columns in same order", "Columns must have compatible data types", "Tables must have primary keys", "Both A and B are correct"],
        answer: 3,
        explain: "For UNION, both SELECT statements must return the same number of columns, in the same order, with compatible types."
      },
      {
        q: "What does the INTERSECT operator return?",
        options: ["All records from both queries", "Only rows that are returned by BOTH select queries", "Only rows in the first query but not the second", "The product of rows"],
        answer: 1,
        explain: "INTERSECT returns only the unique rows that are common to both SELECT statement queries."
      },
      {
        q: "What does the EXCEPT (or MINUS) operator return?",
        options: ["All rows excluding intersections", "Rows returned by the first query but NOT by the second", "Rows returned by the second query but not the first", "It throws an aggregate exception"],
        answer: 1,
        explain: "EXCEPT returns rows from the first query that do not exist in the second query's results."
      },
      {
        q: "Why is aliasing required when executing a SELF JOIN?",
        options: ["To prevent column duplicates", "To distinguish between the two instances of the same table in the query", "To speed up indexes", "To satisfy primary key constraints"],
        answer: 1,
        explain: "Since a SELF JOIN references the same table twice, aliases (e.g. FROM employees e1 JOIN employees e2) are required to avoid ambiguity."
      },
      {
        q: "Which function is used in SQL to find the length (character count) of a string?",
        options: ["LEN()", "LENGTH()", "CHAR_LEN()", "Both B and C depend on dialect"],
        answer: 3,
        explain: "SQL dialects use LENGTH() (Postgres, SQLite) or LEN() (SQL Server) or CHAR_LENGTH() (MySQL) to count string characters."
      },
      {
        q: "Which function extracts a portion of a text string in standard SQL?",
        options: ["SUBSTRING() or SUBSTR()", "MID()", "SLICE()", "LEFT()"],
        answer: 0,
        explain: "SUBSTRING() (or SUBSTR() in SQLite/Postgres) extracts text starting at an index for a specific length."
      },
      {
        q: "Which function removes leading and trailing spaces from a string?",
        options: ["STRIP()", "TRIM()", "CLEAN()", "REMOVE_SPACES()"],
        answer: 1,
        explain: "TRIM() removes spaces (or other specified characters) from the beginning and end of a text string."
      },
      {
        q: "What does COALESCE(val1, val2, val3) do?",
        options: ["Combines all strings together", "Returns the first non-NULL value in the argument list", "Counts non-null elements", "Pads strings with leading characters"],
        answer: 1,
        explain: "COALESCE() evaluates arguments in order and returns the value of the first argument that is not NULL."
      }
    ],
    hard: [
      {
        q: "Which window function assigns a rank to each row within a partition, leaving no gaps in rank values?",
        options: ["RANK()", "ROW_NUMBER()", "DENSE_RANK()", "PERCENT_RANK()"],
        answer: 2,
        explain: "DENSE_RANK() assigns consecutive rankings with no gaps. RANK() leaves gaps after duplicate ranks."
      },
      {
        q: "Which SQL clause is used to define a Common Table Expression (CTE)?",
        options: ["WITH", "USING", "AS", "CREATE VIEW"],
        answer: 0,
        explain: "A CTE is defined using the WITH keyword followed by the query expression."
      },
      {
        q: "Which SQL expression is equivalent to IF-THEN-ELSE conditional logic?",
        options: ["IFNULL", "COALESCE", "CASE WHEN", "DECODE"],
        answer: 2,
        explain: "The CASE expression is SQL's standard way of handling conditional if-then-else logic."
      },
      {
        q: "In PostgreSQL, which clause is appended to INSERT to handle UPSERT behavior?",
        options: ["ON DUPLICATE KEY UPDATE", "ON CONFLICT DO UPDATE", "ON DUPLICATE KEY SET", "REPLACE INTO"],
        answer: 1,
        explain: "PostgreSQL uses ON CONFLICT (conflict_target) DO UPDATE SET ... for upserts."
      },
      {
        q: "What is the standard SQL syntax for limiting query results in PostgreSQL, compliant with ANSI standard?",
        options: ["LIMIT 10", "FETCH FIRST 10 ROWS ONLY", "LIMIT ROWS 10", "TOP 10 ROWS"],
        answer: 1,
        explain: "The standard SQL syntax supported by PostgreSQL is 'OFFSET X ROWS FETCH FIRST Y ROWS ONLY'."
      },
      {
        q: "Which window function assigns rankings but leaves gaps if there are duplicate values?",
        options: ["DENSE_RANK()", "RANK()", "ROW_NUMBER()", "LAG()"],
        answer: 1,
        explain: "RANK() leaves gaps in the ranking order. If two items are tied at 2, the next rank is 4."
      },
      {
        q: "What does the OVER() clause specify in a SQL query?",
        options: ["It closes the statement", "It defines the query window partition, sorting, and boundaries for a window function", "It executes a subquery", "It overrides table joins"],
        answer: 1,
        explain: "The OVER clause designates that a function is a window function, and configures partitions and sort scopes."
      },
      {
        q: "In MySQL, what clause handles UPSERT (Insert or Update) operations?",
        options: ["ON CONFLICT DO UPDATE", "ON DUPLICATE KEY UPDATE", "ON DUPLICATE KEY SET", "REPLACE INTO"],
        answer: 1,
        explain: "MySQL uses ON DUPLICATE KEY UPDATE col = VALUES(col) to handle key conflict adjustments."
      },
      {
        q: "What does NULLIF(x, y) return if x is equal to y?",
        options: ["0", "x", "NULL", "y"],
        answer: 2,
        explain: "NULLIF(x, y) returns NULL if x = y; otherwise it returns the first argument x."
      },
      {
        q: "What is the correct syntax for an Upsert conflict update in SQLite?",
        options: ["ON DUPLICATE KEY UPDATE", "ON CONFLICT DO UPDATE SET", "ON CONFLICT UPDATE", "REPLACE ON CONFLICT"],
        answer: 1,
        explain: "SQLite supports standard ON CONFLICT(key) DO UPDATE SET syntax similar to PostgreSQL."
      },
      {
        q: "Which keyword inside the OVER clause groups rows into subdivisions?",
        options: ["GROUP BY", "PARTITION BY", "SPLIT BY", "OVER GROUP"],
        answer: 1,
        explain: "PARTITION BY divides the result-set into partitions over which the window function operates independently."
      },
      {
        q: "What is a correlated subquery?",
        options: ["A subquery that runs once before the outer query", "A subquery that references columns of the outer query, executing once per outer row", "A subquery containing a JOIN", "A recursive query"],
        answer: 1,
        explain: "A correlated subquery references columns of the outer query, meaning it is evaluated dynamically for each row processed by the outer query."
      },
      {
        q: "Where is a Common Table Expression (CTE) query visible?",
        options: ["Global scope across all pages", "Only visible to the single query immediately following its WITH definition", "Visible to the active user profile only", "Across all transactions"],
        answer: 1,
        explain: "A CTE is temporary and only exists during the scope of the single SELECT, INSERT, UPDATE, or DELETE query that follows it."
      },
      {
        q: "If four students have grades 95, 95, 90, 80, what ranks does DENSE_RANK() output?",
        options: ["1, 2, 3, 4", "1, 1, 2, 3", "1, 1, 3, 4", "1, 1, 1, 2"],
        answer: 1,
        explain: "DENSE_RANK() yields consecutive ranks with no gaps: 1, 1, 2, 3."
      },
      {
        q: "What rankings does ROW_NUMBER() output for values 95, 95, 90, 80?",
        options: ["1, 1, 2, 3", "1, 2, 3, 4", "1, 1, 3, 4", "1, 1, 1, 2"],
        answer: 1,
        explain: "ROW_NUMBER() assigns a unique, sequential number to each row (1, 2, 3, 4) regardless of ties."
      },
      {
        q: "What occurs when you run a 'REPLACE INTO customers VALUES (1, 'New')' query in MySQL/SQLite?",
        options: ["Throws conflict error", "Deletes the conflicting row if id=1 exists, and inserts the new row", "Performs a standard UPDATE SET", "Ignores the insert request"],
        answer: 1,
        explain: "REPLACE deletes conflicting records first and inserts the replacement. Note: this changes auto-increment IDs and triggers."
      },
      {
        q: "Which SQLite insert command ignores the row insert if a primary key duplicate occurs?",
        options: ["INSERT IGNORE INTO ...", "INSERT OR IGNORE INTO ...", "INSERT ON DUPLICATE IGNORE ...", "INSERT OR DO NOTHING INTO ..."],
        answer: 1,
        explain: "SQLite uses the command 'INSERT OR IGNORE INTO table' to skip inserts on constraint conflicts."
      },
      {
        q: "Which window function fetches values from subsequent row offsets in the partition?",
        options: ["LAG()", "LEAD()", "FIRST_VALUE()", "NEXT_VALUE()"],
        answer: 1,
        explain: "LEAD() accesses data from a subsequent row in the same result-set partition, without a self-join."
      },
      {
        q: "Which window function fetches values from preceding row offsets in the partition?",
        options: ["LEAD()", "LAG()", "LAST_VALUE()", "PREV_VALUE()"],
        answer: 1,
        explain: "LAG() accesses data from a preceding row in the same result-set partition."
      },
      {
        q: "How do you calculate a running total of the 'price' column ordered by 'id' in a window query?",
        options: ["SUM(price) OVER (ORDER BY id)", "SUM(price) GROUP BY id", "RUNNING_SUM(price) BY id", "SUM(price) OVER(PARTITION BY id)"],
        answer: 0,
        explain: "Specifying an ORDER BY in the OVER clause aggregates cumulatively, calculating a running sum: SUM(price) OVER (ORDER BY id)."
      }
    ],
    advanced: [
      {
        q: "Which window function allows you to retrieve data from the next row in the partition frame?",
        options: ["LAG()", "LEAD()", "FIRST_VALUE()", "NTH_VALUE()"],
        answer: 1,
        explain: "LEAD() returns values from the next row(s) in a partition, while LAG() returns values from previous row(s)."
      },
      {
        q: "What keyword must follow 'WITH' to write a recursive query in standard SQL?",
        options: ["RECURSIVE", "LOOP", "ITERATIVE", "REPEAT"],
        answer: 0,
        explain: "To write a recursive CTE, you must declare it using 'WITH RECURSIVE'."
      },
      {
        q: "Which window function clause is used to group rows into subsets for independent ranking or summing?",
        options: ["GROUP BY", "PARTITION BY", "OVER GROUP", "SPLIT BY"],
        answer: 1,
        explain: "The PARTITION BY clause divides the query result-set into partitions to which the window function is applied."
      },
      {
        q: "Which function aggregates values from multiple rows into a single string in MySQL?",
        options: ["STRING_AGG()", "GROUP_CONCAT()", "LIST_AGG()", "CONCAT_WS()"],
        answer: 1,
        explain: "MySQL uses GROUP_CONCAT(), SQLite uses GROUP_CONCAT(), and PostgreSQL uses STRING_AGG() for string aggregation."
      },
      {
        q: "Which window frame clause specifies that the frame starts at the first row of the partition?",
        options: ["CURRENT ROW", "UNBOUNDED PRECEDING", "UNBOUNDED FOLLOWING", "FIRST ROW"],
        answer: 1,
        explain: "UNBOUNDED PRECEDING indicates that the window frame starts at the very first row of the partition."
      },
      {
        q: "What does a ROLLBACK statement do inside a transaction block?",
        options: ["Saves all queries to disk", "Reverts all modifications made since the transaction block was opened", "Deletes all tables in database", "Backs up files to cloud"],
        answer: 1,
        explain: "ROLLBACK aborts the current transaction, undoing all database changes made inside the transaction scope."
      },
      {
        q: "What is a Database View?",
        options: ["A screenshot of query results", "A virtual table based on the result-set of a stored SELECT query", "A database admin dashboard", "An index lookup tree"],
        answer: 1,
        explain: "A View is a virtual table containing no data itself; it is a stored SELECT statement that queries other tables dynamically."
      },
      {
        q: "What is the primary benefit of creating an Index on a database table column?",
        options: ["It minimizes disk storage size", "It speeds up data retrieval queries on that column", "It automatically formats dates", "It validates input email structures"],
        answer: 1,
        explain: "An Index creates a separate search tree structure (typically a B-Tree), reducing retrieval times from linear scans to logarithmic lookups."
      },
      {
        q: "What statement commits and permanently saves all transaction changes?",
        options: ["SAVE", "COMMIT", "END", "WRITE"],
        answer: 1,
        explain: "COMMIT permanently saves all modifications executed during the active transaction."
      },
      {
        q: "What properties must RDBMS transactions satisfy to be considered reliable?",
        options: ["HTML / CSS / JS", "ACID (Atomicity, Consistency, Isolation, Durability)", "CRUD (Create, Read, Update, Delete)", "JSON / XML / CSV"],
        answer: 1,
        explain: "Transactions must follow the ACID properties: Atomicity, Consistency, Isolation, and Durability."
      },
      {
        q: "In most RDBMS, what index type is automatically created for a Primary Key?",
        options: ["Secondary Index", "Clustered Index", "Non-clustered Index", "Bitmap Index"],
        answer: 1,
        explain: "Primary keys automatically create a Clustered Index (arranging physical table row sorting order by key value)."
      },
      {
        q: "Can you perform INSERT or UPDATE statements directly on any Database View?",
        options: ["Yes, always", "No, complex views (containing joins, aggregates, or group bys) are read-only", "Only in PostgreSQL", "Only in SQLite"],
        answer: 1,
        explain: "You can update simple single-table views, but views with aggregates, group bys, or joins are read-only."
      },
      {
        q: "What is the default window frame boundary in a window function containing an ORDER BY clause?",
        options: ["ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING", "There is no default boundary"],
        answer: 1,
        explain: "If ORDER BY is specified in OVER, the default frame is: RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW."
      },
      {
        q: "Which function is used in PostgreSQL to concatenate rows of strings into a single text value?",
        options: ["GROUP_CONCAT()", "STRING_AGG()", "CONCAT_ROWS()", "LIST_AGG()"],
        answer: 1,
        explain: "PostgreSQL uses STRING_AGG(column, delimiter) for row string aggregations."
      },
      {
        q: "What are the two key elements of a recursive CTE definition combined via UNION ALL?",
        options: ["Header member and footer member", "Anchor member (base case) and Recursive member (loop condition)", "Primary key query and foreign key query", "Select query and delete query"],
        answer: 1,
        explain: "A recursive CTE consists of an Anchor query (base case) and a Recursive query (which references the CTE itself and loops)."
      },
      {
        q: "Which SQL set difference operator is supported by Oracle and SQL Server, but written as EXCEPT in standard SQL?",
        options: ["DIFFERENCE", "MINUS", "SUBTRACT", "DELETE"],
        answer: 1,
        explain: "Oracle uses the MINUS keyword for set difference, which is written as EXCEPT in PostgreSQL and SQLite."
      },
      {
        q: "What does the SAVEPOINT statement accomplish?",
        options: ["Saves database progress to file", "Creates a temporary mark inside a transaction, letting you ROLLBACK to it specifically", "Saves user profile login credentials", "Protects index databases from crashing"],
        answer: 1,
        explain: "A SAVEPOINT is a special mark inside a transaction that allows rolling back part of the transaction while committing other modifications."
      },
      {
        q: "How do DROP TABLE and TRUNCATE TABLE differ?",
        options: ["DROP deletes rows, TRUNCATE deletes columns", "DROP deletes both table structure and data; TRUNCATE deletes rows but keeps table structure", "TRUNCATE is slower than DROP", "DROP only works on views"],
        answer: 1,
        explain: "DROP TABLE deletes both structural definitions and rows; TRUNCATE TABLE deletes all data rows while maintaining the table structure."
      },
      {
        q: "Why can correlated subqueries cause slower performance on large tables?",
        options: ["They bypass database indexing caches", "They are evaluated once for each row processed by the outer query (nested loops)", "They require network connections", "They are executed in background threads"],
        answer: 1,
        explain: "Because correlated subqueries reference outer query values, they must run iteratively once for every row returned by the outer query."
      },
      {
        q: "Which database component chooses the most efficient execution path (using indexes vs scans)?",
        options: ["Query Parser", "Query Optimizer", "Transaction Logger", "Database Engine Driver"],
        answer: 1,
        explain: "The Query Optimizer analyzes the query and statistics (indices, tables sizes) to choose the best execution plan."
      }
    ]
  };

  return {
    getQuestion: getQuestion,
    getHandcraftedCount: function(difficulty) {
      return (handcrafted[difficulty] || []).length;
    },
    quizzes: quizzes
  };
})();

// Export for usage
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = SQLPracticeQuestions;
}
