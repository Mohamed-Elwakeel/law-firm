#!/usr/bin/env node

/**
 * Script to add test data to Strapi CMS
 * Usage: node scripts/add-test-data.js YOUR_API_TOKEN
 */

const STRAPI_URL = 'http://localhost:1337/api';

async function createData(endpoint, data, token) {
  const response = await fetch(`${STRAPI_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ data })
  });

  if (!response.ok) {
    const error = await response.text();
    console.error(`Failed to create ${endpoint}:`, error);
    return null;
  }

  return await response.json();
}

async function main() {
  const token = process.argv[2];
  if (!token) {
    console.error('Usage: node add-test-data.js YOUR_API_TOKEN');
    process.exit(1);
  }

  console.log('Adding test data to Strapi...');

  // Add team members (using actual field names from Strapi)
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Senior Partner',
      specialization: 'Corporate Law, M&A',
      bio: 'Sarah specializes in corporate law and mergers & acquisitions with over 12 years of experience.',
      locale: 'en'
    },
    {
      name: 'Ahmed Al-Rashid',
      role: 'Managing Partner',
      specialization: 'International Law, Litigation',
      bio: 'Ahmed has extensive experience in international law and complex litigation matters.',
      locale: 'en'
    },
    {
      name: 'Fatima Al-Zahra',
      role: 'Legal Counsel',
      specialization: 'Family Law, Real Estate',
      bio: 'Fatima focuses on family law and real estate transactions with a compassionate approach.',
      locale: 'en'
    }
  ];

  for (const member of teamMembers) {
    const result = await createData('/team-members', member, token);
    if (result) {
      console.log(`✓ Created team member: ${member.name}`);
    }
  }

  // Add services (using valid categories and required fields)
  const services = [
    {
      title: 'Legal Consultation',
      description: 'Comprehensive legal consultation in all areas of law with expert guidance.',
      icon: '⚖️',
      category: 'corporate',
      locale: 'en'
    },
    {
      title: 'Corporate Law',
      description: 'Full-service corporate legal support including mergers, acquisitions, and business formation.',
      icon: '🏢',
      category: 'corporate',
      locale: 'en'
    },
    {
      title: 'Litigation & Defense',
      description: 'Expert legal representation in court proceedings and dispute resolution.',
      icon: '⚖️',
      category: 'litigation',
      locale: 'en'
    },
    {
      title: 'Family Law',
      description: 'Compassionate legal support for family matters and personal legal issues.',
      icon: '👨‍👩‍👧‍👦',
      category: 'personal',
      locale: 'en'
    },
    {
      title: 'International Services',
      description: 'Cross-border transactions and international legal matters.',
      icon: '🌍',
      category: 'international',
      locale: 'en'
    }
  ];

  for (const service of services) {
    const result = await createData('/services', service, token);
    if (result) {
      console.log(`✓ Created service: ${service.title}`);
    }
  }

  console.log('\nTest data creation complete!');
}

main().catch(console.error);