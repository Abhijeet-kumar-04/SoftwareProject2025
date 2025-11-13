const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/user.model");
const Admin = require("../models/admin.model");

const admins = [
  { name: "Sandipan Biswas", email: "biswassandipan@gmail.com", password: "1111" },
  { name: "Abhijeet Kumar", email: "kumarabhijeet@gmail.com", password: "1111" },
];

async function createAdmins() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/competition");

    for (const adminData of admins) {
      let user = await User.findOne({ email: adminData.email });

      if (!user) {
        const passwordHash = await bcrypt.hash(adminData.password, 10);
        user = new User({
          name: adminData.name,
          email: adminData.email,
          passwordHash,
        });
        await user.save();
        console.log(`✅ User created: ${adminData.email}`);
      }

      let admin = await Admin.findOne({ user: user._id });
      if (!admin) {
        admin = new Admin({
          user: user._id,
          role: "superadmin",
        });
        await admin.save();
        console.log(`✅ Admin created: ${adminData.email}`);
      } else {
        console.log(`⚠️ Admin already exists: ${adminData.email}`);
      }
    }

    console.log("✅ All admins created successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
}

createAdmins();