// CREATE DATABASE store;
// USE store;
// CREATE TABLE suppliers(
//     supplier_id INT(10) PRIMARY KEY AUTO_INCREMENT,
//     name VARCHAR(50) NOT NULL,
//     contact_number VARCHAR(50) NOT NULL
// );
// CREATE TABLE products(
//     product_id INT(10) PRIMARY KEY AUTO_INCREMENT,
//     name VARCHAR(50) NOT NULL,
//     price DECIMAL(10,2),
//     stock_quantity INT(10) CHECK (stock_quantity >= 0),
//     supplier_id INT(10),
//     CONSTRAINT fk_products_suppliers FOREIGN KEY(supplier_id) REFERENCES suppliers(supplier_id)
// );
// CREATE TABLE sales(
//     sale_id INT(10) PRIMARY KEY AUTO_INCREMENT,
//     quantity_sold INT(10) CHECK (quantity_sold >= 0),
//     sale_date DATE NOT NULL,
//     product_id INT(10) NOT NULL,
//     CONSTRAINT fk_sales_products FOREIGN KEY(product_id) REFERENCES products(product_id)
// );


import express from "express"
import mysql2 from 'mysql2/promise'

let connection;
try {
    connection = mysql2.createPool({
        host: 'localhost',
        user: 'root',
        password: 'mmf18022003',
        database: 'store'
    })
    console.log('Connected to database');
} catch (error) {
    console.log('Error connectiong to database', error);
}

const app = express()

app.use(express.json())

app.post('/products', async (req, res, next) => {
    const { name, price, stock_quantity, supplier_id } = req.body;
    try {
        const insertQuery = `INSERT INTO products (name, price, stock_quantity, supplier_id) VALUES (?,?,?,?)`
        const [result] = await connection.execute(insertQuery, [name, price, stock_quantity, supplier_id])
        res.status(201).json({ message: 'Product created successfully' })
    } catch (error) {
        next(error)
    }
})

app.get('/products/view', async (req, res, next) => {
    try {
        const selectQuery = `SELECT * FROM products`
        const [result] = await connection.execute(selectQuery)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
})

app.get('/products/:id', async (req, res, next) => {
    const id = req.params.id;
    try {
        const selectQuery = `SELECT * FROM products WHERE product_id = ?`
        const [result] = await connection.execute(selectQuery, [id]);
        if (result.length === 0) { return res.status(404).json({ message: 'Product not found' }) }
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
})

app.put('/update/products/:id', async (req, res, next) => {
    const id = req.params.id;
    const { name, price, stock_quantity, supplier_id } = req.body;
    try {
        const updateQuery = `UPDATE products SET name = ?, price = ?, stock_quantity = ?, supplier_id = ? WHERE product_id = ?`;
        const [result] = await connection.execute(updateQuery, [name, price, stock_quantity, supplier_id, id]);
        if (result.affectedRows === 0) { return res.status(404).json({ message: 'Product not found' }); }
        res.status(200).json({ message: 'Product updated successfully' })
    } catch (error) {
        next(error)
    }
})

app.delete('/delete/products/:id', async (req, res, next) => {
    const id = req.params.id;
    try {
        const deleteQuery = `DELETE FROM products WHERE product_id = ?`;
        const [result] = await connection.execute(deleteQuery, [id]);
        if (result.affectedRows === 0) { return res.status(404).json({ message: 'Product not found' }); }
        res.status(200).json({ message: 'Product deleted successfully' })
    } catch (error) {
        next(error)
    }
})

app.post('/suppliers', async (req, res, next) => {
    const { name, contact_number } = req.body;
    try {
        const insertQuery = `INSERT INTO suppliers (name, contact_number ) VALUES (?,?)`
        const [result] = await connection.execute(insertQuery, [name, contact_number])
        res.status(201).json({ message: 'supplier created successfully' })
    } catch (error) {
        next(error)
    }
})

app.get('/suppliers/view', async (req, res, next) => {
    try {
        const selectQuery = `SELECT * FROM suppliers`
        const [result] = await connection.execute(selectQuery)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
})
app.put('/update/suppliers/:id', async (req, res, next) => {
    const id = req.params.id;
    const { name, contact_number } = req.body;
    try {
        const updateQuery = `UPDATE suppliers SET name = ?, contact_number= ? WHERE supplier_id = ?`;
        const [result] = await connection.execute(updateQuery, [name, contact_number, id]);
        if (result.affectedRows === 0) { return res.status(404).json({ message: 'suppliers not found' }); }
        res.status(200).json({ message: 'suppliers updated successfully' })
    } catch (error) {
        next(error)
    }
})

app.delete('/delete/suppliers/:id', async (req, res, next) => {
    const id = req.params.id;
    try {
        const deleteQuery = `DELETE FROM suppliers WHERE supplier_id = ?`;
        const [result] = await connection.execute(deleteQuery, [id]);
        if (result.affectedRows === 0) { return res.status(404).json({ message: 'suppliers not found' }); }
        res.status(200).json({ message: 'suppliers deleted successfully' })
    } catch (error) {
        next(error)
    }
})

app.post('/sales', async (req, res, next) => {
    const { quantity_sold, sale_date, product_id } = req.body;
    try {
        const insertQuery = `INSERT INTO sales (quantity_sold, sale_date, product_id) VALUES (?,?,?)`
        const [result] = await connection.execute(insertQuery, [quantity_sold, sale_date, product_id])
        res.status(201).json({ message: 'sales created successfully' })
    } catch (error) {
        next(error)
    }
})
app.get('/sales/view', async (req, res, next) => {
    try {
        const selectQuery = `SELECT * FROM sales`
        const [result] = await connection.execute(selectQuery)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
})
app.get('/sales/:id', async (req, res, next) => {
    const { id } = req.params;
    try {
        const selectQuery = `SELECT * FROM sales WHERE product_id = ?`;
        const [result] = await connection.execute(selectQuery, [id]);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
});

app.put('/products/category', async (req, res, next) => {
    try {
        const alterQuery = `ALTER TABLE Products ADD Category VARCHAR(50)`;
        const [result] = await connection.execute(alterQuery);
        res.status(200).json({message: 'Category added successfully'});
    } catch (error) {
        next(error);
    }
});

app.put('/products/deleteCategory', async (req, res, next) => {
    try {
        const alterQuery = `ALTER TABLE Products DROP COLUMN Category`;
        await connection.execute(alterQuery);
        res.status(200).json({message: 'Category deleted successfully'});
    } catch (error) {
        next(error);
    }
});

app.put('/suppliers/changeContactNumber', async (req, res, next) => {
    try {
        const alterQuery = `ALTER TABLE Suppliers MODIFY contact_number VARCHAR(15)`;
        await connection.execute(alterQuery);
        res.status(200).json({message: 'contact number modifed successfully'});
    } catch (error) {
        next(error);
    }
});

app.put('/products/modifyName', async (req, res, next) => {
    try {
        const alterQuery = `ALTER TABLE products MODIFY name VARCHAR(50) NOT NULL`;
        await connection.execute(alterQuery);
        res.status(200).json({message: 'Product name is Modifed'});
    } catch (error) {
        next(error);
    }
});

app.post('/initialize', async (req, res, next) => {
    try {
        const supplierQuery = `INSERT INTO suppliers (name, contact_number) VALUES (?, ?)`;
        const [supplierResult] = await connection.execute(supplierQuery,['FreshFoods', '01001234567']);
        const supplierId = supplierResult.insertId;
        const milkQuery = `INSERT INTO products (name, price, stock_quantity, supplier_id)VALUES (?, ?, ?, ?)`;
        const [milkResult] = await connection.execute(milkQuery,['Milk', 15.00, 50, supplierId]);
        const milkId = milkResult.insertId;
        await connection.execute(milkQuery,['Bread', 10.00, 30, supplierId]);
        await connection.execute(milkQuery,['Eggs', 20.00, 40, supplierId]);
        const saleQuery = ` INSERT INTO sales (quantity_sold, sale_date, product_id)VALUES (?, ?, ?)`;
        await connection.execute(saleQuery,[2, '2025-05-20', milkId]);
        res.status(201).json({message: 'Data inserted successfully'});
    } catch (error) {
        next(error);
    }
});

app.put('/updateBread' , async (req, res , next)=>{
     try {
        const updateQuery = `UPDATE products SET price = 25.00 WHERE name = 'Bread'`;
          const [result] = await connection.execute(updateQuery);
        res.status(200).json({message: 'Bread price updated successfully'});
    } catch (error) {
        next(error);
    }
});

app.delete('/delete/eggs' , async (req , res , next)=>{
    try{
        const deleteQuery = `DELETE FROM products WHERE name = 'Eggs'`;
        const [result] = await connection.execute(deleteQuery);
        res.status(200).json({message: 'Eggs deleted successfully'});
    } catch (error) {
        next(error);
    }
});

app.get('/products/highest', async (req, res, next) => {
    try {
        const query = `SELECT * FROM products ORDER BY StockQuantity DESCLIMIT 1`;
        const [result] = await connection.execute(query);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
});

app.get('/suppliers/startWithF', async (req, res, next) => {
    try {
        const query = `SELECT * FROM suppliers WHERE name LIKE 'F%'`;
        const [result] = await connection.execute(query);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
});

app.get('/products/never-sold', async (req, res, next) => {
    try {
        const query = `SELECT products.* FROM products LEFT JOIN sales ON products.product_id = sales.product_idWHERE sales.product_id IS NULL`;
        const [result] = await connection.execute(query);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
});


app.get('/sales/report', async (req, res, next) => {
    try {
        const query = `SELECT products.name, sales.quantity_sold, sales.sale_dateFROM salesINNER JOIN productsON sales.product_id = products.product_id`;
        const [result] = await connection.execute(query);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
});


// CREATE USER 'store_manager'@'localhost'
// IDENTIFIED BY '123456789';
// GRANT SELECT, INSERT, UPDATE
// ON store.*
// TO 'store_manager'@'localhost';


// REVOKE UPDATE
// ON store.*
// FROM 'store_manager'@'localhost';

// GRANT DELETE
// ON store.sales
// TO 'store_manager'@'localhost';
















app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
});
app.listen(5000, () => {
    console.log('Welcome on server 5000');

})