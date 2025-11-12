require("dotenv").config();
const mongoose = require("mongoose");
const Car = require("./model/car");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB, seeding data...");

    const cars = [
      {
        company: "toyota",
        logo: "/images/toyota.png",
        carType: [
          { carName: "Corolla", route: "corolla", avaibality: 5 },
          { carName: "Camry", route: "camry", avaibality: 3 }
        ]
      },
      {
        company: "honda",
        logo: "/images/honda.png",
        carType: [
          { carName: "Civic", route: "civic", avaibality: 4 },
          { carName: "Accord", route: "accord", avaibality: 2 }
        ]
      }
    ];

    await Car.deleteMany({});
    await Car.insertMany(cars);

    console.log("✅ Cars added successfully!");
    mongoose.connection.close();
  })
  .catch((err) => console.error(err));
