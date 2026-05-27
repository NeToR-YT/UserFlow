import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const users = [
  // --- Admins ---
  {
    firstName: "Alice",
    lastName: "Johnson",
    email: "alice.johnson@userflow.io",
    phone: "+1-555-100-0001",
    role: "admin",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Brian",
    lastName: "Smith",
    email: "brian.smith@userflow.io",
    phone: "+1-555-100-0002",
    role: "admin",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Clara",
    lastName: "Williams",
    email: "clara.williams@userflow.io",
    phone: null,
    role: "admin",
    department: "HR",
    isActive: true,
  },

  // --- Managers ---
  {
    firstName: "David",
    lastName: "Brown",
    email: "david.brown@userflow.io",
    phone: "+1-555-200-0001",
    role: "manager",
    department: "Marketing",
    isActive: true,
  },
  {
    firstName: "Elena",
    lastName: "Garcia",
    email: "elena.garcia@userflow.io",
    phone: "+1-555-200-0002",
    role: "manager",
    department: "Sales",
    isActive: true,
  },
  {
    firstName: "Frank",
    lastName: "Martinez",
    email: "frank.martinez@userflow.io",
    phone: "+1-555-200-0003",
    role: "manager",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Grace",
    lastName: "Lee",
    email: "grace.lee@userflow.io",
    phone: null,
    role: "manager",
    department: "Finance",
    isActive: true,
  },
  {
    firstName: "Henry",
    lastName: "Wilson",
    email: "henry.wilson@userflow.io",
    phone: "+1-555-200-0005",
    role: "manager",
    department: "HR",
    isActive: false,
  },

  // --- Regular Users ---
  {
    firstName: "Isabel",
    lastName: "Anderson",
    email: "isabel.anderson@userflow.io",
    phone: "+1-555-300-0001",
    role: "user",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Jack",
    lastName: "Thomas",
    email: "jack.thomas@userflow.io",
    phone: "+1-555-300-0002",
    role: "user",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Karen",
    lastName: "Taylor",
    email: "karen.taylor@userflow.io",
    phone: null,
    role: "user",
    department: "Marketing",
    isActive: true,
  },
  {
    firstName: "Liam",
    lastName: "Moore",
    email: "liam.moore@userflow.io",
    phone: "+1-555-300-0004",
    role: "user",
    department: "Marketing",
    isActive: false,
  },
  {
    firstName: "Mia",
    lastName: "Jackson",
    email: "mia.jackson@userflow.io",
    phone: "+1-555-300-0005",
    role: "user",
    department: "Sales",
    isActive: true,
  },
  {
    firstName: "Noah",
    lastName: "White",
    email: "noah.white@userflow.io",
    phone: null,
    role: "user",
    department: "Sales",
    isActive: true,
  },
  {
    firstName: "Olivia",
    lastName: "Harris",
    email: "olivia.harris@userflow.io",
    phone: "+1-555-300-0007",
    role: "user",
    department: "Finance",
    isActive: true,
  },
  {
    firstName: "Paul",
    lastName: "Clark",
    email: "paul.clark@userflow.io",
    phone: "+1-555-300-0008",
    role: "user",
    department: "Finance",
    isActive: false,
  },
  {
    firstName: "Quinn",
    lastName: "Lewis",
    email: "quinn.lewis@userflow.io",
    phone: null,
    role: "user",
    department: "HR",
    isActive: true,
  },
  {
    firstName: "Rachel",
    lastName: "Robinson",
    email: "rachel.robinson@userflow.io",
    phone: "+1-555-300-0010",
    role: "user",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Samuel",
    lastName: "Walker",
    email: "samuel.walker@userflow.io",
    phone: "+1-555-300-0011",
    role: "user",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Tina",
    lastName: "Young",
    email: "tina.young@userflow.io",
    phone: "+1-555-300-0012",
    role: "user",
    department: "Marketing",
    isActive: true,
  },
  {
    firstName: "Umar",
    lastName: "King",
    email: "umar.king@userflow.io",
    phone: null,
    role: "user",
    department: "Sales",
    isActive: false,
  },
  {
    firstName: "Victoria",
    lastName: "Wright",
    email: "victoria.wright@userflow.io",
    phone: "+1-555-300-0014",
    role: "user",
    department: "HR",
    isActive: true,
  },
  {
    firstName: "William",
    lastName: "Lopez",
    email: "william.lopez@userflow.io",
    phone: "+1-555-300-0015",
    role: "user",
    department: "Finance",
    isActive: true,
  },
  {
    firstName: "Xena",
    lastName: "Hill",
    email: "xena.hill@userflow.io",
    phone: null,
    role: "user",
    department: "Engineering",
    isActive: true,
  },
  {
    firstName: "Yusuf",
    lastName: "Scott",
    email: "yusuf.scott@userflow.io",
    phone: "+1-555-300-0017",
    role: "user",
    department: "Sales",
    isActive: false,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing users
  await prisma.user.deleteMany();
  console.log("  ✓ Cleared existing users");

  // Create all seed users
  for (const user of users) {
    await prisma.user.create({ data: user });
  }

  console.log(`  ✓ Created ${users.length} users`);
  console.log("🌱 Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
