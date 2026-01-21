import NearfitContact from "../Models/contact.model.js";

export const savecontact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !message) {
            return res.status(400).json({ message: "Name, Email, and Message are required." });
        }

        // Optional: Check for duplicate email (if needed)
        // const existing = await NearfitContact.findOne({ email });
        // if (existing) return res.status(400).json({ message: "You already submitted a message." });

        // Create a new contact document
        const contact = new NearfitContact({ name, email, subject, message });

        // Save to MongoDB
        await contact.save();

        res.status(201).json({
            message: "Contact information saved successfully.",
            contact
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
