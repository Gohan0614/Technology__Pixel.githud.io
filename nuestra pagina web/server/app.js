require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const { getPool, query } = require('./db');

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, '..')));

app.get('/api/health', async (req, res) => {
    try {
        await getPool();
        res.json({
            ok: true,
            database: process.env.DB_NAME || 'TechnologyPIXEL',
            server: process.env.DB_SERVER || 'ASHLEY_HAIR\\SQLEXPRESS'
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'No se pudo conectar a SQL Server.',
            detail: error.message
        });
    }
});

app.get('/api/productos', async (req, res) => {
    try {
        const products = await query(`
            SELECT
                p.ProductoID AS id,
                p.Nombre AS name,
                p.Descripcion AS description,
                COALESCE(p.PrecioDescuento, p.Precio) AS price,
                p.Precio AS basePrice,
                p.PrecioDescuento AS discountPrice,
                p.Stock AS stock,
                p.ImagenURL AS image,
                p.Modelo3D_URL AS model3dUrl,
                p.EsNuevo AS isNew,
                p.EnOferta AS onSale,
                c.CategoriaID AS categoryId,
                c.Nombre AS category,
                m.MarcaID AS brandId,
                m.Nombre AS brand
            FROM Productos p
            LEFT JOIN Categorias c ON p.CategoriaID = c.CategoriaID
            LEFT JOIN Marcas m ON p.MarcaID = m.MarcaID
            WHERE p.Activo = 1
            ORDER BY p.ProductoID DESC;
        `);

        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: 'No se pudieron obtener los productos.',
            detail: error.message
        });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '..', 'index.html'));
});

app.listen(port, () => {
    console.log(`Technology PIXEL API disponible en http://localhost:${port}`);
});
