// Create Item model to store lost and found items
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['lost', 'found'],
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ['Electronics', 'Clothing', 'Books', 'ID/Cards', 'Keys', 'Bag', 'Jewellery', 'Other'],
        default: 'Other',
    },
    location: {
        type: String,
        required: true,
    },
    contactName: {
        type: String,
        required: true,
    },
    contactEmail: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['open', 'resolved'],
        default: 'open',
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

const Item = mongoose.model('Item', itemSchema);
module.exports = Item;
