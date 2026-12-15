import { connectDB, disconnectDB } from '../config/db.js';
import { requireEnv } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Client } from '../models/Client.js';
import { Service } from '../models/Service.js';

const OFFICIAL_CLIENTS = [
  { name: 'Lotus Electronics', industry: 'Retail & Consumer Electronics', engagementType: 'HR Recruitment', summary: 'Store-level retail hiring and customer-facing workforce support across consumer electronics showrooms.', displayOrder: 1 },
  { name: 'Agrawal A3 Store', industry: 'Retail & Modern Trade', engagementType: 'Staffing Solutions', summary: 'Retail sales staffing and store operations workforce coordination.', displayOrder: 2 },
  { name: 'Chai Sutta Bar', industry: 'Food & Beverage & Hospitality', engagementType: 'Staffing Solutions', summary: 'Hospitality and quick-service outlet staffing across expanding cafe locations.', displayOrder: 3 },
  { name: 'Pronto', industry: 'E-Commerce & Quick Commerce', engagementType: 'HR Recruitment', summary: 'Rapid fulfillment and operations talent acquisition for on-demand service delivery.', displayOrder: 4 },
  { name: 'Satin Micro Finance', industry: 'Banking & Financial Services', engagementType: 'HR Recruitment', summary: 'Field executive recruitment and branch operations hiring for microfinance services.', displayOrder: 5 },
  { name: 'Bajaj Finance', industry: 'Banking & Financial Services', engagementType: 'Staffing Solutions', summary: 'Financial services staffing and customer acquisition team support.', displayOrder: 6 },
  { name: 'Kampoo Food Private Limited', industry: 'Food & Beverage & Hospitality', engagementType: 'HR Recruitment', summary: 'Operations, kitchen, and hospitality workforce recruitment for food service teams.', displayOrder: 7 },
  { name: 'BigBasket', industry: 'E-Commerce & Quick Commerce', engagementType: 'Staffing Solutions', summary: 'Warehouse, dark-store, and last-mile logistics staffing for online grocery operations.', displayOrder: 8 },
  { name: 'Altuist', industry: 'IT & ITES', engagementType: 'HR Recruitment', summary: 'Technical, customer experience, and process operations hiring for ITES teams.', displayOrder: 9 },
  { name: 'Airvincible', industry: 'Corporate & Professional Services', engagementType: 'IT Solutions', summary: 'Technology enablement and skilled workforce support for enterprise operations.', displayOrder: 10 },
  { name: 'Cafe J3', industry: 'Food & Beverage & Hospitality', engagementType: 'Staffing Solutions', summary: 'Front-of-house service and outlet staffing support for hospitality operations.', displayOrder: 11 },
  { name: 'Technotask', industry: 'IT & ITES', engagementType: 'HR Recruitment', summary: 'Customer support, BPO, and ITES talent sourcing and onboarding coordination.', displayOrder: 12 },
  { name: 'Paytm', industry: 'Banking & Financial Services', engagementType: 'Staffing Solutions', summary: 'Merchant onboarding, field sales, and operations staffing for digital payments.', displayOrder: 13 },
  { name: 'Hotel Infinity', industry: 'Food & Beverage & Hospitality', engagementType: 'HR Recruitment', summary: 'Hospitality recruitment across guest relations, front desk, and hotel operations.', displayOrder: 14 },
  { name: 'DMart', industry: 'Retail & Modern Trade', engagementType: 'Staffing Solutions', summary: 'Supermarket floor staffing, billing, and supply-chain workforce deployment.', displayOrder: 15 },
  { name: 'Swarn Prabha Jewellers', industry: 'Retail & Modern Trade', engagementType: 'Payroll Management', summary: 'Showroom talent support and structured payroll administration for retail teams.', displayOrder: 16 },
  { name: 'Yatri Guard', industry: 'Corporate & Professional Services', engagementType: 'IT Solutions', summary: 'Workforce coordination and digital technology support for travel and security services.', displayOrder: 17 },
  { name: 'Pragati Corporation Infrastructure Private Limited', industry: 'Manufacturing & Industrial Units', engagementType: 'Staffing Solutions', summary: 'Project staffing and administrative HR support for infrastructure operations.', displayOrder: 18 },
  { name: 'High Spring', industry: 'Corporate & Professional Services', engagementType: 'HR Recruitment', summary: 'Corporate hiring and specialist talent placement across business functions.', displayOrder: 19 },
  { name: 'ElasticRun', industry: 'Logistics & Supply Chain', engagementType: 'Staffing Solutions', summary: 'Hub operations and distribution network staffing for B2B logistics.', displayOrder: 20 },
  { name: 'Vision 360', industry: 'Corporate & Professional Services', engagementType: 'IT Solutions', summary: 'Technology consulting support and professional team recruitment.', displayOrder: 21 },
  { name: 'Borger Paints', industry: 'Manufacturing & Industrial Units', engagementType: 'HR Recruitment', summary: 'Sales, distribution, and plant operations recruitment across regional markets.', displayOrder: 22 },
  { name: 'My Dream Food', industry: 'FMCG & Consumer Goods', engagementType: 'Staffing Solutions', summary: 'Production, packaging, and distribution staffing for food & FMCG operations.', displayOrder: 23 },
  { name: 'Meesho', industry: 'E-Commerce & Quick Commerce', engagementType: 'HR Recruitment', summary: 'E-commerce operations, seller support, and fulfillment talent acquisition.', displayOrder: 24 },
  { name: 'Spinny', industry: 'Automobile & Engineering', engagementType: 'Staffing Solutions', summary: 'Hub operations, inspection, and customer experience staffing for automotive retail.', displayOrder: 25 },
  { name: "Domino's", industry: 'Food & Beverage & Hospitality', engagementType: 'Staffing Solutions', summary: 'Store-level QSR staffing and delivery operations workforce support.', displayOrder: 26 },
  { name: 'Balaji Wafers', industry: 'FMCG & Consumer Goods', engagementType: 'HR Recruitment', summary: 'FMCG sales, supply chain, and manufacturing support recruitment.', displayOrder: 27 },
  { name: 'Blinkit', industry: 'E-Commerce & Quick Commerce', engagementType: 'Staffing Solutions', summary: 'Quick-commerce dark-store staffing and hyperlocal delivery team coordination.', displayOrder: 28 },
  { name: 'Zepto', industry: 'E-Commerce & Quick Commerce', engagementType: 'Staffing Solutions', summary: 'High-velocity dark-store operations and rapid-delivery workforce deployment.', displayOrder: 29 },
  { name: 'Maruti Suzuki', industry: 'Automobile & Engineering', engagementType: 'HR Recruitment', summary: 'Automotive dealership, technical, and operational workforce recruitment support.', displayOrder: 30 },
];

const CORE_SERVICES = [
  {
    title: 'Contractual Hiring',
    slug: 'Contractual Hiring',
    tagline: 'Aligning high-potential talent with organizational culture and goals.',
    shortDescription:
      'Structured end-to-end talent acquisition spanning role scoping, candidate sourcing, screening, and onboarding coordination.',
    description:
      'Yunify HR and IT Solutions Private Limited delivers targeted recruitment workflows designed to connect growing enterprises with qualified professionals across corporate, functional, and technical roles.',
  
    iconKey: 'users',
    accentColor: '#C32B9B',
    displayOrder: 1,
    isActive: true,
  },


  {
    title: 'Staffing Solutions',
    slug: 'staffing-solutions',
    tagline: 'Agile workforce deployment tailored to dynamic project and operational needs.',
    shortDescription:
      'Flexible permanent, contract, and project-based staffing models that help organizations scale teams efficiently.',
    description:
      'Our staffing solutions give businesses responsive workforce capacity across seasonal peaks, specialized technology rollouts, and long-term operational expansion.',
    features: [
      'Permanent and contract-to-hire staffing models',
      'Project-based and surge workforce deployment',
      'Compliance-oriented documentation and onboarding',
      'Dedicated workforce coordination and retention support',
    ],
    iconKey: 'layers',
    accentColor: '#7928B5',
    displayOrder: 2,
    isActive: true,
  },
  {
    title: 'IT Solutions',
    slug: 'it-solutions',
    tagline: 'Modern software engineering, digital infrastructure, and technology enablement.',
    shortDescription:
      'Practical IT services encompassing application development, cloud readiness, systems integration, and technical support.',
    description:
      'We build and support reliable technology foundations that streamline operations, modernize business workflows, and empower teams to operate with agility.',
    features: [
      'Custom web and enterprise application development',
      'Systems integration and workflow automation',
      'Cloud architecture support and infrastructure management',
      'Ongoing technical maintenance and IT advisory',
    ],
    iconKey: 'cpu',
    accentColor: '#4059D8',
    displayOrder: 3,
    isActive: true,
  },
  {
    title: 'Payroll Management',
    slug: 'payroll-management',
    tagline: 'Accurate, timely, and compliant payroll administration for modern teams.',
    shortDescription:
      'End-to-end payroll processing, statutory compliance coordination, salary structuring, and employee record administration.',
    description:
      'Our payroll management practice ensures dependable salary disbursement cycles, transparent reporting, and structured compliance support so HR teams can focus on people.',
    features: [
      'Monthly payroll processing and payslip administration',
      'Statutory deduction and compliance record preparation',
      'Attendance, leave, and reimbursement reconciliation',
      'Confidential employee payroll reporting',
    ],
    iconKey: 'shield-check',
    accentColor: '#20BCE0',
    displayOrder: 4,
    isActive: true,
  },
];

const isPlaceholderValue = (value) =>
  !value ||
  value.trim().length === 0 ||
  value.startsWith('replace_with_');

const seedDatabase = async () => {
  requireEnv(['MONGODB_URI']);
  await connectDB();

  for (const serviceData of CORE_SERVICES) {
    await Service.findOneAndUpdate(
      { slug: serviceData.slug },
      { $setOnInsert: serviceData },
      { upsert: true, new: true, runValidators: true }
    );
  }
  console.log(`Verified ${CORE_SERVICES.length} core Yunify service definitions.`);

  for (const clientData of OFFICIAL_CLIENTS) {
    await Client.findOneAndUpdate(
      { name: clientData.name },
      { $setOnInsert: { ...clientData, isActive: true } },
      { upsert: true, new: true, runValidators: true }
    );
  }
  console.log(`Verified ${OFFICIAL_CLIENTS.length} official Yunify client records.`);

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || 'Yunify Administrator';

  if (isPlaceholderValue(adminEmail) || isPlaceholderValue(adminPassword)) {
    console.log(
      'Admin account seeding skipped: configure real ADMIN_EMAIL and ADMIN_PASSWORD values in server/.env to create an initial admin.'
    );
  } else {
    const normalizedEmail = adminEmail.trim().toLowerCase();
    const existingAdmin = await Admin.findOne({ email: normalizedEmail });

    if (existingAdmin) {
      console.log(`Admin account already exists for ${normalizedEmail}.`);
    } else {
      await Admin.create({
        name: adminName.trim(),
        email: normalizedEmail,
        password: adminPassword,
        role: 'super_admin',
      });
      console.log(`Initial admin account created for ${normalizedEmail}.`);
    }
  }
};

seedDatabase()
  .then(async () => {
    await disconnectDB();
    process.exit(0);
  })
  .catch(async (error) => {
    console.error('Database seed failed:', error.message);
    await disconnectDB();
    process.exit(1);
  });
