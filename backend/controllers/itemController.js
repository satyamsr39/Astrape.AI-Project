const Item = require('../models/Item');

exports.getItems = async (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;
  const filter = {};

  if (q) filter.name = new RegExp(q, 'i');
  if (category) filter.category = category;
  if (minPrice || maxPrice) filter.price = {};
  if (minPrice) filter.price.$gte = Number(minPrice);
  if (maxPrice) filter.price.$lte = Number(maxPrice);

  const items = await Item.find(filter);
  res.json(items);
};

exports.addItem = async (req, res) => {
  const item = await Item.create(req.body);
  res.status(201).json(item);
};

exports.updateItem = async (req, res) => {
  const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json(updated);
};

exports.deleteItem = async (req, res) => {
  const deleted = await Item.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true, deleted });
};
