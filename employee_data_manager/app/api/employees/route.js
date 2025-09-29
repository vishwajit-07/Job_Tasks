import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// GET all employees
export async function GET() {
  const employees = await prisma.employee.findMany();
  return new Response(JSON.stringify(employees), { status: 200 });
}

// CREATE Employee
export async function POST(req) {
  const { name, email, position, contactNo, address } = await req.json();
  const errors = {};

  // Field validation
  if (!name) errors.name = "Name is required";
  if (!email) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email format";

  if (!position) errors.position = "Position is required";

  // Contact number validation: exactly 10 digits
  if (!contactNo) errors.contactNo = "Contact number is required";
  else if (!/^\d{10}$/.test(contactNo)) errors.contactNo = "Contact number must be exactly 10 digits";


  if (!address) errors.address = "Address is required";

  if (Object.keys(errors).length > 0)
    return new Response(JSON.stringify({ errors }), { status: 400 });

  try {
    const existing = await prisma.employee.findUnique({ where: { email } });
    if (existing)
      return new Response(JSON.stringify({ errors: { email: "Email already exists" } }), { status: 400 });

    const employee = await prisma.employee.create({
      data: { name, email, position, contactNo, address },
    });

    return new Response(JSON.stringify(employee), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// UPDATE Employee
export async function PUT(req) {
  const { id, name, email, position, contactNo, address } = await req.json();
  if (!id) return new Response(JSON.stringify({ error: "Employee ID is required" }), { status: 400 });

  const errors = {};
  if (!name) errors.name = "Name is required";
  if (!email) errors.email = !email ? "Email is required" : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Invalid email format" : undefined);
  if (!position) errors.position = "Position is required";
  if (!contactNo) errors.contactNo = !contactNo ? "Contact number is required" : (!/^[0-9]{10,15}$/.test(contactNo) ? "Invalid phone number" : undefined);
  if (!address) errors.address = "Address is required";

  if (Object.keys(errors).length > 0)
    return new Response(JSON.stringify({ errors }), { status: 400 });

  try {
    const existing = await prisma.employee.findUnique({ where: { email } });
    if (existing && existing.id !== Number(id))
      return new Response(JSON.stringify({ errors: { email: "Email already exists" } }), { status: 400 });

    const employee = await prisma.employee.update({
      where: { id: Number(id) },
      data: { name, email, position, contactNo, address },
    });

    return new Response(JSON.stringify(employee), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// DELETE Employee
export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return new Response(JSON.stringify({ error: "ID required" }), { status: 400 });

  try {
    await prisma.employee.delete({ where: { id: Number(id) } });
    return new Response(null, { status: 204 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
