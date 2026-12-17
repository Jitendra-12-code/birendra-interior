
const mongoose = require("mongoose");
const Service = require("./models/Service");
require("dotenv").config();

const services = [
    {
        title: "Modular Kitchen Design",
        description: "Beautiful and functional modular kitchen designs tailored to your home.",
        icon: "grid",
        order: 1
    },
    {
        title: "False Ceiling Design",
        description: "Modern false ceiling designs that enhance your interior spaces.",
        icon: "layers",
        order: 2
    },
    {
        title: "Luxury Bathroom Design",
        description: "Elegant and comfortable bathroom interiors with modern finishes.",
        icon: "droplet",
        order: 3
    },
    {
        title: "Custom Wardrobe Design",
        description: "Custom wardrobe solutions designed for style and smart storage.",
        icon: "box",
        order: 4
    },
    {
        title: "Complete Home Interiors",
        description: "Complete interior design solutions for a beautiful and comfortable home.",
        icon: "home",
        order: 5
    },
    {
        title: "Living Room Interiors",
        description: "Stylish living room interiors designed for comfort and elegance.",
        icon: "monitor",
        order: 6
    },
    {
        title: "Designer TV Unit",
        description: "Modern TV unit designs that add beauty and functionality to your living room.",
        icon: "tv",
        order: 7
    },
    {
        title: "Pooja Room Design",
        description: "Peaceful and elegant pooja room designs for your home.",
        icon: "sun",
        order: 8
    },
    {
        title: "Bedroom Interior Design",
        description: "Comfortable bedroom interiors designed for relaxation and style.",
        icon: "heart",
        order: 9
    },
    {
        title: "Wall Decor & Panelling",
        description: "Creative wall decor and panelling to transform your interior spaces.",
        icon: "image",
        order: 10
    },
    {
        title: "Staircase Interior Design",
        description: "Beautiful staircase designs that complement your home's interiors.",
        icon: "wind",
        order: 11
    },
    {
        title: "Balcony Interior Design",
        description: "Functional and attractive balcony spaces designed for relaxation.",
        icon: "compass",
        order: 12
    }
];

const seedServices = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const service of services) {
            await Service.updateOne(
                { title: service.title },
                {
                    $setOnInsert: {
                        ...service,
                        isActive: true
                    }
                },
                { upsert: true }
            );
        }

        console.log("12 original services restored successfully!");
    } catch (error) {
        console.error("Service restoration failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedServices();
