const express = require('express');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const app = express();
app.use(express.json());

mongoose.connect('mongodb+srv://FerNegreiro:Ivo1992@cluster0.hqzldtn.mongodb.net/jitterbit_orders?appName=Cluster0')
.then(() => console.log('MongoDB conectado'))
.catch(err => console.log(err));

const itemSchema = new mongoose.Schema({
productId: Number,
quantity: Number,
price: Number
});

const orderSchema = new mongoose.Schema({
orderId: { type: String, required: true, unique: true },
value: Number,
creationDate: Date,
items: [itemSchema]
});

const Order = mongoose.model('Order', orderSchema);

const swaggerOptions = {
swaggerDefinition: {
openapi: '3.0.0',
info: {
title: 'API de Pedidos - Jitterbit',
version: '1.0.0',
description: 'API desenvolvida para o desafio técnico da Jitterbit',
},
servers: [{ url: 'http://localhost:3000' }],
},
apis: ['./index.js'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @swagger
 * /order:
 *   post:
 *     summary: Cria um novo pedido
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               numeroPedido:
 *                 type: string
 *               valorTotal:
 *                 type: number
 *               dataCriacao:
 *                 type: string
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     idItem:
 *                       type: string
 *                     quantidadeItem:
 *                       type: number
 *                     valorItem:
 *                       type: number
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso
 */
app.post('/order', async (req, res) => {
try {
const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

const mappedItems = items.map(item => ({
productId: Number(item.idItem),
quantity: item.quantidadeItem,
price: item.valorItem
}));

const newOrder = new Order({
orderId: numeroPedido,
value: valorTotal,
creationDate: new Date(dataCriacao),
items: mappedItems
});

const savedOrder = await newOrder.save();
res.status(201).json(savedOrder);

} catch (error) {
res.status(400).json({ error: 'Erro ao criar pedido', details: error.message });
}
});

/**
 * @swagger
 * /order/{orderId}:
 *   get:
 *     summary: Retorna um pedido pelo seu número
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Dados do pedido
 *       404:
 *         description: Pedido não encontrado
 */
app.get('/order/:orderId', async (req, res) => {
try {
const order = await Order.findOne({ orderId: req.params.orderId });

if (!order) {
return res.status(404).json({ error: 'Pedido não encontrado' });
}

res.status(200).json(order);

} catch (error) {
res.status(500).json({ error: 'Erro ao buscar pedido', details: error.message });
}
});

/**
 * @swagger
 * /order/list:
 *   get:
 *     summary: Lista todos os pedidos
 *     responses:
 *       200:
 *         description: Lista de pedidos
 */
app.get('/order/list', async (req, res) => {
try {
const orders = await Order.find();
res.status(200).json(orders);
} catch (error) {
res.status(500).json({ error: 'Erro ao listar pedidos', details: error.message });
}
});

/**
 * @swagger
 * /order/{orderId}:
 *   put:
 *     summary: Atualiza um pedido existente
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Pedido atualizado
 */
app.put('/order/:orderId', async (req, res) => {
try {

const updatedOrder = await Order.findOneAndUpdate(
{ orderId: req.params.orderId },
req.body,
{ new: true }
);

if (!updatedOrder) {
return res.status(404).json({ error: 'Pedido não encontrado para atualização' });
}

res.status(200).json(updatedOrder);

} catch (error) {
res.status(400).json({ error: 'Erro ao atualizar pedido', details: error.message });
}
});

/**
 * @swagger
 * /order/{orderId}:
 *   delete:
 *     summary: Deleta um pedido pelo seu número
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pedido deletado com sucesso
 */
app.delete('/order/:orderId', async (req, res) => {
try {

const deletedOrder = await Order.findOneAndDelete({ orderId: req.params.orderId });

if (!deletedOrder) {
return res.status(404).json({ error: 'Pedido não encontrado para exclusão' });
}

res.status(200).json({ message: 'Pedido deletado com sucesso' });

} catch (error) {
res.status(500).json({ error: 'Erro ao deletar pedido', details: error.message });
}
});

const PORT = 3000;

app.listen(PORT, () => {
console.log(`Servidor rodando na porta ${PORT}`);
console.log(`Swagger Docs disponível em: http://localhost:${PORT}/api-docs`);
});