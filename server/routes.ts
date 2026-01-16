import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { seedData } from "./seed_data";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertUserSchema } from "@shared/schema";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Set up authentication
  setupAuth(app);
  seedData().catch(console.error);

  // Customers
  app.get(api.customers.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const customers = await storage.getCustomers();
    res.json(customers);
  });

  app.get(api.customers.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const customer = await storage.getCustomer(parseInt(req.params.id));
    if (!customer) return res.status(404).send();
    res.json(customer);
  });

  app.post(api.customers.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    try {
      const data = api.customers.create.input.parse(req.body);
      const customer = await storage.createCustomer(data);
      res.status(201).json(customer);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  app.patch(api.customers.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    try {
      const id = parseInt(req.params.id);
      const data = api.customers.update.input.parse(req.body);
      const customer = await storage.updateCustomer(id, data);
      res.json(customer);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  // Appointments
  app.get(api.appointments.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const appointments = await storage.getAppointments();
    res.json(appointments);
  });

  app.post(api.appointments.create.path, async (req, res) => {
    // Public endpoint for booking
    try {
      const data = api.appointments.create.input.parse(req.body);
      const appointment = await storage.createAppointment(data);
      res.status(201).json(appointment);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  app.patch(api.appointments.updateStatus.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    try {
      const id = parseInt(req.params.id);
      const { status } = api.appointments.updateStatus.input.parse(req.body);
      const appointment = await storage.updateAppointmentStatus(id, status);
      res.json(appointment);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  // Orders
  app.get(api.orders.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const orders = await storage.getOrders();
    res.json(orders);
  });

  app.get(api.orders.getByCustomer.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const customerId = parseInt(req.params.id);
    const orders = await storage.getOrdersByCustomer(customerId);
    res.json(orders);
  });

  app.post(api.orders.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    try {
      const data = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(data);
      res.status(201).json(order);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  app.patch(api.orders.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    try {
      const id = parseInt(req.params.id);
      const data = api.orders.update.input.parse(req.body);
      const order = await storage.updateOrder(id, data);
      res.json(order);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  // Enquiries
  app.get(api.enquiries.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const enquiries = await storage.getEnquiries();
    res.json(enquiries);
  });

  app.post(api.enquiries.create.path, async (req, res) => {
    // Public endpoint
    try {
      const data = api.enquiries.create.input.parse(req.body);
      const enquiry = await storage.createEnquiry(data);
      res.status(201).json(enquiry);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  return httpServer;
}
