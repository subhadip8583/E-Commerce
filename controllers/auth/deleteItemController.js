const Item = require("../../models/Item");


const deleteItemController = async (req, res) => {
  const itemId = req.params.id;

  try {
    const deletedItem = await Item.findByIdAndDelete(itemId);

    if (!deletedItem) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    return res.status(200).json({ success: true, message: "Item deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = deleteItemController;
