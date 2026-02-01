import z from "zod";

export const RepairPlanSchema = z.object({
  id: z.number().positive().optional(),
  managerId: 0,
  problem: "string",
  designContent: "string",
  storeId: 0,
  testDueDate: "string",
});

export const OutsourcingSchema = z.object({
  id: 0,
  companyName: "string",
  expectedDeliveryDate: "string",
  reason: "string",
  storeDate: "string",
});
