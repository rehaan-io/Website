import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DENTAL_PROBLEMS_LIST = [
  'Tooth Pain', 'Cavities', 'Tooth Sensitivity', 'Bleeding Gums', 'Gum Disease', 
  'Root Canal', 'Dental Implants', 'Wisdom Teeth', 'Braces', 'Teeth Whitening', 
  'Dentures', 'Crowns', 'Bridges', 'Fillings', 'Mouth Ulcers', 'Bad Breath', 
  'Oral Cancer Awareness', 'Jaw Pain', 'TMJ', 'Children\'s Dentistry', 
  'Pregnancy Dental Care', 'Dry Mouth', 'Dental Cleaning', 'Broken Tooth', 
  'Missing Tooth', 'Dental Abscess', 'Plaque', 'Tartar'
];

const TREATMENTS_LIST = [
  { name: 'Root Canal Treatment (RCT)', slug: 'root-canal', description: 'Advanced pain-free root canal therapies to save damaged teeth.', durationMins: 45, priceRange: '₹3,000 - ₹6,000' },
  { name: 'Dental Implants & Prosthetics', slug: 'dental-implants', description: 'Permanent, natural-looking tooth replacements with high-grade titanium implants.', durationMins: 60, priceRange: '₹18,000 - ₹35,000' },
  { name: 'Orthodontics (Braces & Aligners)', slug: 'orthodontics', description: 'Straighten teeth and correct bites with traditional braces or modern invisible aligners.', durationMins: 45, priceRange: '₹25,000 - ₹75,000' },
  { name: 'Teeth Whitening & Veneers', slug: 'cosmetic-dentistry', description: 'Enhance your smile using advanced whitening agents and ultra-thin custom ceramic veneers.', durationMins: 30, priceRange: '₹2,500 - ₹12,000' },
  { name: 'Pediatric Dental Care', slug: 'pediatric-care', description: 'Gentle, specialized preventative and therapeutic oral care designed for children.', durationMins: 30, priceRange: '₹500 - ₹2,000' },
  { name: 'Scaling, Polishing & Gum Therapy', slug: 'scaling-cleaning', description: 'Remove plaque, tartar, and treat bleeding gums to prevent periodontal diseases.', durationMins: 30, priceRange: '₹1,000 - ₹2,500' },
  { name: 'Crowns, Bridges & Dentures', slug: 'crowns-dentures', description: 'Restore chewing function and aesthetics with durable Zirconia crowns and custom dentures.', durationMins: 40, priceRange: '₹4,000 - ₹25,000' }
];

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

async function main() {
  console.log('Seeding database started...');

  // 1. Seed Admin
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@srivasavidental.com' },
    update: {},
    create: {
      email: 'admin@srivasavidental.com',
      name: 'Dr. Satish Kumar',
      passwordHash: adminPasswordHash,
    },
  });
  console.log('Admin seeded:', admin.email);

  // 2. Seed Business Hours
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  for (let i = 0; i < 7; i++) {
    await prisma.businessHours.upsert({
      where: { dayOfWeek: i },
      update: {},
      create: {
        dayOfWeek: i,
        dayName: days[i],
        openingTime: '08:30',
        closingTime: '18:00',
        isClosed: i === 0, // Sunday is weekly off
      },
    });
  }
  console.log('Business hours seeded.');

  // 3. Seed Clinic Settings
  await prisma.clinicSettings.upsert({
    where: { key: 'clinic_status' },
    update: {},
    create: {
      key: 'clinic_status',
      value: 'OPEN',
    },
  });
  console.log('Clinic status settings seeded.');

  // 4. Seed Treatments
  for (const t of TREATMENTS_LIST) {
    await prisma.treatment.upsert({
      where: { name: t.name },
      update: {},
      create: {
        name: t.name,
        slug: t.slug,
        description: t.description,
        details: `### Comprehensive ${t.name} Services at Sri Vasavi Dental Clinic\n\nDr. Satish Kumar provides advanced, patient-centric treatment for ${t.name.toLowerCase()} in Anantapur. Utilizing state-of-the-art diagnostic facilities and premium materials, we guarantee a comfortable and successful treatment outcome.\n\n#### Why Choose Us?\n- **Expert Practitioner**: Dr. Satish Kumar has over a decade of clinical excellence.\n- **Modern Technology**: Digital imaging and micro-dentistry tools.\n- **Sterility Protocols**: ISO-grade sterilization for ultimate safety.\n- **Flexible Pricing**: High-quality care tailored to your budget constraints.\n\n#### What to Expect during the Procedure\nOur clinical workflow includes detailed counseling, digital planning, local anesthesia (if needed) for pain-free treatment, and structured post-procedure instructions to ensure smooth healing and recovery.`,
        durationMins: t.durationMins,
        priceRange: t.priceRange,
        imageUrl: `https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800`
      },
    });
  }
  console.log('Treatments seeded.');

  // 5. Seed Dental Problems (28 items)
  for (const name of DENTAL_PROBLEMS_LIST) {
    const slug = slugify(name);
    await prisma.dentalProblem.upsert({
      where: { slug: slug },
      update: {},
      create: {
        title: name,
        slug: slug,
        overview: `A comprehensive overview of ${name}. Understanding the root cause, identifying early warnings, and selecting appropriate clinical treatments are essential steps to managing this condition and maintaining lifetime oral health.`,
        symptoms: JSON.stringify([
          `Localized discomfort or sensitivity in the affected area.`,
          `Increased reactivity when consuming hot, cold, or sweet beverages.`,
          `Visual changes such as staining, swelling, or redness in the gums.`,
          `Chronic bad breath or an unpleasant taste in the mouth.`
        ]),
        causes: JSON.stringify([
          `Accumulation of bacterial plaque and tartar due to inadequate hygiene.`,
          `Enamel erosion from acidic foods and beverages.`,
          `Microbial decay targeting the teeth or supporting bone structures.`,
          `Neglecting routine check-ups and cleanings.`
        ]),
        diagnosis: `Clinical examination at Sri Vasavi Dental Clinic using high-resolution intraoral cameras, digital X-rays, and physical palpation of teeth and surrounding gums to identify structural damage.`,
        treatment: `Treatment options depend on severity and may include professional scaling, composite fillings, root canal therapy, crowns, or extraction followed by implants under the expertise of Dr. Satish Kumar.`,
        prevention: `Brush twice daily with a soft-bristled toothbrush and fluoride toothpaste, floss daily, limit sugary snacks, and visit Dr. Satish Kumar every 6 months for a preventative dental exam.`,
        recovery: `Most treatments offer immediate relief. For procedures like root canals or extractions, swelling and minor discomfort resolve in 2-5 days with prescribed medication and soft diet.`,
        whenToVisit: `Schedule a consultation immediately if you experience sharp throbbing pain, persistent bleeding gums, swelling in the face or jaw, or a loose permanent tooth.`,
        faq: JSON.stringify([
          { question: `Can ${name} heal on its own?`, answer: `Most dental conditions affect mineralized tissues (enamel, dentin) or bone, which cannot regenerate naturally. Professional dental treatment is required to prevent progression.` },
          { question: `Is treatment for ${name} painful?`, answer: `At Sri Vasavi Dental Clinic, we prioritize patient comfort. We utilize modern local anesthetics and gentle clinical techniques to ensure a completely pain-free experience.` }
        ])
      }
    });
  }
  console.log('Dental problems seeded.');

  // 6. Seed 50+ Blog Articles
  const blogTopics = [
    { title: 'Essential Tips to Avoid Cavities', tag: 'Cavities' },
    { title: 'The Ultimate Guide to Brushing and Flossing', tag: 'Hygiene' },
    { title: 'What Causes Sudden Tooth Pain?', tag: 'Tooth Pain' },
    { title: 'Understanding Root Canal Therapy', tag: 'Root Canal' },
    { title: 'Are Dental Implants Safe?', tag: 'Implants' },
    { title: 'How to Manage Tooth Sensitivity', tag: 'Sensitivity' },
    { title: 'The Importance of Regular Scaling', tag: 'Cleaning' },
    { title: 'How Bleeding Gums Impact Overall Health', tag: 'Gums' },
    { title: 'Choosing the Right Braces for Teenagers', tag: 'Braces' },
    { title: 'Is Teeth Whitening Bad for Your Enamel?', tag: 'Whitening' }
  ];

  for (let i = 1; i <= 52; i++) {
    const topicIndex = (i - 1) % blogTopics.length;
    const topic = blogTopics[topicIndex];
    const title = `${topic.title} - Volume ${Math.ceil(i / 10)}, Part ${((i - 1) % 10) + 1}`;
    const slug = slugify(title);
    
    await prisma.blog.upsert({
      where: { slug: slug },
      update: {},
      create: {
        title: title,
        slug: slug,
        summary: `Discover expert advice on ${topic.tag.toLowerCase()} from Dr. Satish Kumar. Learn the symptoms, prevention techniques, and modern treatments available at Sri Vasavi Dental Clinic.`,
        content: `### Managing ${topic.tag} for Optimal Oral Health

Having healthy teeth and gums is a cornerstone of overall physical well-being. Today, we are sharing practical advice from **Dr. Satish Kumar** at **Sri Vasavi Dental Clinic, Anantapur**, about the best ways to care for your teeth and address concerns regarding **${topic.tag}**.

#### Why Preventative Care is Critical
Preventative dental care focuses on maintaining oral hygiene to avoid issues like cavities, gingivitis, and enamel loss. Routine cleaning and checkups prevent plaque from calcifying into tartar, which is a key contributor to gums inflammation.

#### 5 Crucial Steps to Safeguard Your Smile:
1. **Brush Twice a Day**: Use a fluoride-infused paste and soft-bristled brush.
2. **Floss Daily**: Cleaning between teeth removes food particles that brushing misses.
3. **Limit Sugary and Acidic Foods**: Sugar feeds harmful bacteria that release tooth-eroding acids.
4. **Stay Hydrated**: Water helps wash away food debris and keeps saliva levels high.
5. **Visit the Dentist**: Ensure you see Dr. Satish Kumar every six months.

#### Advanced Care Options at Sri Vasavi Dental Clinic
If you are already experiencing issues related to **${topic.tag}**, do not worry. We offer state-of-the-art treatments including laser diagnostics, micro-endodontics, and comfortable restorative options to restore your smile.

Contact us at **+91 99858 97927** or use our online appointment booking portal to secure your slot today!`,
        seoTitle: `${title} | Dr. Satish Kumar Dental Tips`,
        seoDescription: `Read about ${topic.tag.toLowerCase()} prevention, causes and treatment from Dr. Satish Kumar at Sri Vasavi Dental Clinic, Anantapur.`,
        imageUrl: `https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800`,
        published: true,
        createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000) // progressive dates
      }
    });
  }
  console.log('52 Blog articles seeded.');

  // 7. Seed FAQs
  const defaultFAQs = [
    { question: 'What are the clinic timings?', answer: 'The clinic is open Monday to Saturday from 08:30 AM to 12:30 PM, and 02:00 PM to 06:00 PM. We are closed on Sundays.', category: 'General' },
    { question: 'Do I need to book an appointment in advance?', answer: 'Yes, booking an appointment in advance is highly recommended to minimize waiting times and ensure you get your preferred slot.', category: 'Appointments' },
    { question: 'What payment modes are accepted?', answer: 'We accept Google Pay, NFC Mobile Payments, UPI, and Cash.', category: 'Billing' },
    { question: 'How can I check my appointment status?', answer: 'Once booked, you will receive a confirmation. You can also visit our "Check Status" page and enter your phone number to check if it has been accepted, along with estimated arrival times.', category: 'Appointments' },
    { question: 'Is parking available at the clinic?', answer: 'Yes, parking space is available near the Vittal Complex and Beside Vasavi Temple for patients.', category: 'General' }
  ];

  for (let i = 0; i < defaultFAQs.length; i++) {
    const faq = defaultFAQs[i];
    await prisma.fAQ.create({
      data: {
        question: faq.question,
        answer: faq.answer,
        category: faq.category,
        order: i
      }
    });
  }
  console.log('FAQs seeded.');

  // 8. Seed Testimonials
  const testimonials = [
    { patientName: 'Ramesh Naidu', review: 'Dr. Satish Kumar is very professional. My root canal treatment was completely painless. Highly recommend Sri Vasavi Dental Clinic in Anantapur!', rating: 5, source: 'Google' },
    { patientName: 'Sreedhar Reddy', review: 'Very clean clinic, following all safety protocols. Dr. Satish explained the treatment clearly. Very reasonable prices as well.', rating: 5, source: 'Google' },
    { patientName: 'Lakshmi Prasanna', review: 'Brought my 6-year-old daughter for dental filling. The doctor was so patient and friendly with her. Great pediatric dental care!', rating: 5, source: 'Google' },
    { patientName: 'Kalyan Chakravarthy', review: 'Superb service. Google Pay was accepted easily. Booking slots online is very convenient. No long queues.', rating: 5, source: 'Google' }
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({
      data: t
    });
  }
  console.log('Testimonials seeded.');

  // 9. Seed Gallery
  const galleryImages = [
    { title: 'Clinic Front Desk', imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800', category: 'Clinic' },
    { title: 'Consultation Area', imageUrl: 'https://images.unsplash.com/photo-1586773860418-d3b3dae66fbf?auto=format&fit=crop&q=80&w=800', category: 'Clinic' },
    { title: 'Modern Equipment', imageUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800', category: 'Equipment' },
    { title: 'Sterilization Station', imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800', category: 'Equipment' }
  ];

  for (const g of galleryImages) {
    await prisma.gallery.create({
      data: g
    });
  }
  console.log('Gallery seeded.');
  console.log('Seeding database completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
