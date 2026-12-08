require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

async function seed() {
  await connectDB();

  await Doctor.deleteMany({});
  const doctors = await Doctor.insertMany([
    {
      name: 'Dr. Meera Sharma',
      specialization: 'General Medicine',
      consultationFee: 500,
      isAvailable: true,
    },
    {
      name: 'Dr. Rohan Desai',
      specialization: 'Cardiology',
      consultationFee: 900,
      isAvailable: true,
    },
    {
      name: 'Dr. Kavita Nair',
      specialization: 'Dermatology',
      consultationFee: 600,
      isAvailable: false,
    },
  ]);

  const doctorEmail = 'doctor@medislot.com';
  const existingDoctorUser = await User.findOne({ email: doctorEmail });
  if (!existingDoctorUser) {
    await User.create({
      name: 'Dr. Meera Sharma',
      email: doctorEmail,
      password: 'password123',
      phone: '9876543210',
      role: 'doctor',
    });
  }

  console.log(`Seeded ${doctors.length} doctors and doctor login (${doctorEmail} / password123)`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
