const supabase = require('../config/supabaseClient');

exports.getAllProducts = async (req, res) => {
    const { data, error } = await supabase.from('products').select('*').order('product_id', { ascending: true });
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
};

exports.createProduct = async (req, res) => {
    const { product_name, category, brand, price, stock, description } = req.body;
    const { error } = await supabase.from('products').insert([{ product_name, category, brand, price, stock, description }]);
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ message: 'Product created successfully' });
};

exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { product_name, category, brand, price, stock, description } = req.body;
    const { error } = await supabase.from('products').update({ product_name, category, brand, price, stock, description }).eq('product_id', id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Product updated successfully' });
};

exports.deleteProduct = async (req, res) => {
    const { id } = req.params;
    const { error } = await supabase.from('products').delete().eq('product_id', id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Product deleted successfully' });
};