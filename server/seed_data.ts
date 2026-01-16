import { storage } from "./storage";
import { addDays, subDays } from "date-fns";

export async function seedData() {
  const customers = await storage.getCustomers();
  if (customers.length === 0) {
    console.log("Seeding data...");

    // Create Customers
    const c1 = await storage.createCustomer({
      name: "John Doe",
      email: "john@example.com",
      phone: "555-0101",
      address: "123 Main St, Springfield",
      dob: "1980-05-15",
      notes: "Flat feet, requires arch support."
    });

    const c2 = await storage.createCustomer({
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "555-0102",
      address: "456 Oak Ave, Shelbyville",
      dob: "1992-11-20",
      notes: "Runner, needs shock absorption."
    });

    // Create Appointments
    await storage.createAppointment({
      customerId: c1.id,
      customerName: c1.name,
      customerEmail: c1.email,
      customerPhone: c1.phone,
      serviceType: "Consultation",
      date: addDays(new Date(), 2),
      status: "confirmed",
      notes: "Initial assessment for orthotics"
    });

    await storage.createAppointment({
      customerId: c2.id,
      customerName: c2.name,
      customerEmail: c2.email,
      customerPhone: c2.phone,
      serviceType: "Footwear Modification",
      date: addDays(new Date(), 5),
      status: "pending",
      notes: "Modify running shoes"
    });

    // Create Orders
    await storage.createOrder({
      customerId: c1.id,
      status: "production",
      description: "Custom Orthotic Insoles - High Arch",
      price: 25000, // $250.00
      measurements: { size: 10, width: "D", arch: "High" },
      images: []
    });

    await storage.createOrder({
      customerId: c2.id,
      status: "assessment",
      description: "Modified Running Shoes",
      price: 15000, // $150.00
      measurements: { size: 8, width: "B" },
      images: []
    });

    // Create Enquiries
    await storage.createEnquiry({
      name: "Alice Brown",
      email: "alice@example.com",
      subject: "Opening Hours",
      message: "Hi, are you open on Saturdays?"
    });

    console.log("Data seeded!");
  }
}
