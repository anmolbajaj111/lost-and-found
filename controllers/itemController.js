// to create, fetch, search, update, resolve and delete lost and found items
const Item = require('../models/Item');

// Create a new item
exports.createItem = async (req, res) => {
    try {
        const { type, title, description, category, location, contactName, contactEmail } = req.body;
        const newItem = new Item({ type, title, description, category, location, contactName, contactEmail });
        await newItem.save();
        res.status(201).json({ message: 'Item saved successfully', item: newItem });
    } catch (error) {
        res.status(500).json({ message: 'Error creating item', error: error.message });
    }
};

// Fetch all items
exports.getAllItems = async (req, res) => {
    try {
        const data = await Item.find();
        res.status(200).json({ message: 'Data fetched successfully', data: data });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching items', error: error.message });
    }
};

// Fetch a single item by ID
exports.getItemById = async (req, res) => {
    try {
        const data = await Item.findById(req.body.id);
        if (!data) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.status(200).json({ message: 'Item fetched successfully', data: data });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching item', error: error.message });
    }
};

// Search items by keyword in title, location or description
exports.searchItems = async (req, res) => {
    try {
        const data = await Item.find({
            $or: [
                { title:       { $regex: req.body.keyword, $options: 'i' } },
                { location:    { $regex: req.body.keyword, $options: 'i' } },
                { description: { $regex: req.body.keyword, $options: 'i' } },
            ]
        });
        res.status(200).json({ message: 'Search results fetched', data: data });
    } catch (error) {
        res.status(500).json({ message: 'Error searching items', error: error.message });
    }
};

// Fetch items by type: lost or found
exports.getItemsByType = async (req, res) => {
    try {
        const data = await Item.find({ type: req.body.type });
        res.status(200).json({ message: 'Data fetched successfully', data: data });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching items by type', error: error.message });
    }
};

// Update an existing item by ID
exports.updateItem = async (req, res) => {
    try {
        const item = await Item.findByIdAndUpdate(
            req.body.id,
            {
                title:        req.body.title,
                description:  req.body.description,
                category:     req.body.category,
                location:     req.body.location,
                contactName:  req.body.contactName,
                contactEmail: req.body.contactEmail,
            },
            { new: true }
        );
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.status(200).json({ message: 'Item updated successfully', item });
    } catch (error) {
        res.status(500).json({ message: 'Error updating item', error: error.message });
    }
};

// Mark an item as resolved
exports.resolveItem = async (req, res) => {
    try {
        const item = await Item.findByIdAndUpdate(
            req.body.id,
            { status: 'resolved' },
            { new: true }
        );
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.status(200).json({ message: 'Item marked as resolved', item });
    } catch (error) {
        res.status(500).json({ message: 'Error resolving item', error: error.message });
    }
};

// Delete an item by ID
exports.deleteItem = async (req, res) => {
    try {
        const item = await Item.findByIdAndDelete(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.status(200).json({ message: 'Item deleted successfully', item: item });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting item', error: error.message });
    }
};

// Get count of lost, found, resolved and total items
exports.getStats = async (req, res) => {
    try {
        const total    = await Item.countDocuments();
        const lost     = await Item.countDocuments({ type: 'lost',  status: 'open' });
        const found    = await Item.countDocuments({ type: 'found', status: 'open' });
        const resolved = await Item.countDocuments({ status: 'resolved' });
        res.status(200).json({ message: 'Stats fetched successfully', total, lost, found, resolved });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error: error.message });
    }
};

// Render home page with all items
exports.renderHome = async (req, res) => {
    try {
        const items = await Item.find().sort({ date: -1 });
        res.render('index', { items });
    } catch (error) {
        res.status(500).send('Error loading page');
    }
};
