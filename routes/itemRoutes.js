// create routes for lost and found item operations
const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

// Route to create a new item
router.post('/create-item', itemController.createItem);

// Route to fetch all items
router.get('/fetch-all-items', itemController.getAllItems);

// Route to fetch a single item by ID
router.post('/fetch-item', itemController.getItemById);

// Route to search items by keyword
router.post('/search-items', itemController.searchItems);

// Route to fetch items by type (lost or found)
router.post('/fetch-by-type', itemController.getItemsByType);

// Route to update item by ID
router.post('/update-item', itemController.updateItem);

// Route to mark item as resolved
router.post('/resolve-item', itemController.resolveItem);

// Route to delete item by ID
router.delete('/delete-item/:id', itemController.deleteItem);

// Route to get stats
router.get('/stats', itemController.getStats);

module.exports = router;
