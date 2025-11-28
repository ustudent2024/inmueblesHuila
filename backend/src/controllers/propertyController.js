import Property from "../models/property.js";

export const getProperties = async (req, res) => {
  try {
    const { location, category, type, minPrice, maxPrice, search } = req.query;

    const filters = {};

    if (location) filters.location = location;
    if (category) filters.category = category;
    if (type) filters.type = type;

    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = Number(minPrice);
      if (maxPrice) filters.price.$lte = Number(maxPrice);
    }

    if (search) {
      filters.title = { $regex: search, $options: "i" };
    }

    const properties = await Property.find(filters).populate("owner", "username email");

    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("owner", "username email");
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user.id });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate("owner", "username email");

    if (!property) {
      return res.status(404).json({ message: "Propiedad no encontrada" });
    }

    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProperty = async (req, res) => {
  try {
    const newProperty = new Property({
      ...req.body,
      owner: req.user.id
    });

    const saved = await newProperty.save();
    res.status(201).json(saved);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Propiedad no encontrada" });
    }

    if (property.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: "No autorizado" });
    }

    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Propiedad no encontrada" });
    }

    if (property.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: "No autorizado" });
    }

    await property.deleteOne();

    res.json({ message: "Propiedad eliminada correctamente" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
