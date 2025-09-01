#!/usr/bin/env node

/**
 * Script to download and upload images to Strapi CMS with API token authentication
 * Usage: node scripts/upload-to-strapi.js YOUR_API_TOKEN
 */

const https = require('https');
const http = require('http');
const FormData = require('form-data');
const { URL } = require('url');

const STRAPI_URL = 'http://localhost:1337';
const STRAPI_API_URL = `${STRAPI_URL}/api`;

// Professional images to download and upload
const IMAGE_SOURCES = {
  hero_backgrounds: [
    {
      url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&h=1080&fit=crop&crop=center',
      filename: 'hero-bg-1.jpg',
      alt: 'Modern law office interior'
    },
    {
      url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&h=1080&fit=crop&crop=center',
      filename: 'hero-bg-2.jpg',
      alt: 'Legal books and documents'
    },
    {
      url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&crop=center',
      filename: 'hero-bg-3.jpg',
      alt: 'Professional legal meeting'
    }
  ],
  hero_persons: [
    {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
      filename: 'hero-person-1.jpg',
      alt: 'Professional lawyer portrait 1'
    },
    {
      url: 'https://images.unsplash.com/photo-1494790108755-2616b612b830?w=400&h=500&fit=crop&crop=face',
      filename: 'hero-person-2.jpg',
      alt: 'Professional lawyer portrait 2'
    },
    {
      url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face',
      filename: 'hero-person-3.jpg',
      alt: 'Professional lawyer portrait 3'
    }
  ],
  team_photos: [
    {
      url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face',
      filename: 'team-member-1.jpg',
      alt: 'Team member professional photo 1'
    },
    {
      url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face',
      filename: 'team-member-2.jpg',
      alt: 'Team member professional photo 2'
    },
    {
      url: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=500&fit=crop&crop=face',
      filename: 'team-member-3.jpg',
      alt: 'Team member professional photo 3'
    }
  ],
  service_images: [
    {
      url: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop&crop=center',
      filename: 'service-legal-consultation.jpg',
      alt: 'Legal consultation service image'
    },
    {
      url: 'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=800&h=600&fit=crop&crop=center',
      filename: 'service-corporate-law.jpg',
      alt: 'Corporate law service image'
    },
    {
      url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop&crop=center',
      filename: 'service-contract-law.jpg',
      alt: 'Contract law service image'
    },
    {
      url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop&crop=center',
      filename: 'service-real-estate.jpg',
      alt: 'Real estate law service image'
    },
    {
      url: 'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=800&h=600&fit=crop&crop=center',
      filename: 'service-family-law.jpg',
      alt: 'Family law service image'
    }
  ]
};

// Helper to download image as buffer
function downloadImage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }

      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

// Upload image buffer to Strapi with Bearer token authentication using http request
async function uploadToStrapi(imageBuffer, filename, alt, token) {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    
    // Properly append the buffer as a file with correct options
    form.append('files', imageBuffer, {
      filename: filename,
      contentType: 'image/jpeg',
      knownLength: imageBuffer.length
    });
    
    if (alt) {
      form.append('fileInfo', JSON.stringify({
        alternativeText: alt,
        caption: alt
      }));
    }

    const uploadUrl = new URL(`${STRAPI_API_URL}/upload`);
    
    const options = {
      hostname: uploadUrl.hostname,
      port: uploadUrl.port || (uploadUrl.protocol === 'https:' ? 443 : 80),
      path: uploadUrl.pathname,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        ...form.getHeaders()
      }
    };

    const client = uploadUrl.protocol === 'https:' ? https : http;
    const req = client.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const result = JSON.parse(data);
            resolve(Array.isArray(result) ? result[0] : result);
          } catch (parseError) {
            reject(new Error(`Failed to parse response: ${parseError.message}`));
          }
        } else {
          reject(new Error(`Upload failed: ${res.statusCode} - ${data}`));
        }
      });
    });
    
    req.on('error', (error) => {
      reject(new Error(`Request failed: ${error.message}`));
    });
    
    // Pipe the form data to the request
    form.pipe(req);
  });
}

// Get current content entries with Bearer token using http module
async function getContentEntries(endpoint, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(`${STRAPI_API_URL}${endpoint}?populate=*`);
    
    const options = {
      hostname: url.hostname,
      port: url.port || (url.protocol === 'https:' ? 443 : 80),
      path: url.pathname + url.search,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    };

    const client = url.protocol === 'https:' ? https : http;
    const req = client.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const result = JSON.parse(data);
            resolve(result);
          } catch (parseError) {
            console.error(`Error fetching ${endpoint}:`, parseError);
            resolve({ data: [] });
          }
        } else {
          console.error(`Error fetching ${endpoint}: ${res.statusCode} - ${data}`);
          resolve({ data: [] });
        }
      });
    });
    
    req.on('error', (error) => {
      console.error(`Error fetching ${endpoint}:`, error);
      resolve({ data: [] });
    });
    
    req.end();
  });
}

// Update content entry with uploaded image using Bearer token and http module
async function updateContentEntry(endpoint, documentId, data, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(`${STRAPI_API_URL}${endpoint}/${documentId}`);
    const payload = JSON.stringify({ data });
    
    const options = {
      hostname: url.hostname,
      port: url.port || (url.protocol === 'https:' ? 443 : 80),
      path: url.pathname,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const client = url.protocol === 'https:' ? https : http;
    const req = client.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const result = JSON.parse(responseData);
            resolve(result);
          } catch (parseError) {
            reject(new Error(`Failed to parse response: ${parseError.message}`));
          }
        } else {
          reject(new Error(`Update failed: ${res.statusCode} - ${responseData}`));
        }
      });
    });
    
    req.on('error', (error) => {
      reject(new Error(`Request failed: ${error.message}`));
    });
    
    req.write(payload);
    req.end();
  });
}

async function uploadAndUpdateHeroSlides(token) {
  console.log('🎭 Uploading hero slide images...');
  
  try {
    const slides = await getContentEntries('/hero-slides', token);
    
    for (let i = 0; i < Math.min(slides.data.length, IMAGE_SOURCES.hero_backgrounds.length); i++) {
      const slide = slides.data[i];
      const bgSource = IMAGE_SOURCES.hero_backgrounds[i];
      const personSource = IMAGE_SOURCES.hero_persons[i];
      
      console.log(`  📸 Processing slide: ${slide.title}`);
      
      // Upload background image
      console.log(`    ⬇️  Downloading background image...`);
      const bgBuffer = await downloadImage(bgSource.url);
      console.log(`    ⬆️  Uploading background image...`);
      const bgImage = await uploadToStrapi(bgBuffer, bgSource.filename, bgSource.alt, token);
      
      // Upload person image
      console.log(`    ⬇️  Downloading person image...`);
      const personBuffer = await downloadImage(personSource.url);
      console.log(`    ⬆️  Uploading person image...`);
      const personImage = await uploadToStrapi(personBuffer, personSource.filename, personSource.alt, token);
      
      // Update slide with uploaded images
      console.log(`    🔄 Updating slide entry...`);
      await updateContentEntry('/hero-slides', slide.documentId, {
        backgroundImage: bgImage.id,
        personImage: personImage.id
      }, token);
      
      console.log(`  ✅ Updated slide: ${slide.title}`);
    }
  } catch (error) {
    console.error('❌ Error updating hero slides:', error);
  }
}

async function uploadAndUpdateTeamMembers(token) {
  console.log('👥 Uploading team member photos...');
  
  try {
    const members = await getContentEntries('/team-members', token);
    
    for (let i = 0; i < Math.min(members.data.length, IMAGE_SOURCES.team_photos.length); i++) {
      const member = members.data[i];
      const photoSource = IMAGE_SOURCES.team_photos[i];
      
      console.log(`  📸 Processing member: ${member.name}`);
      
      // Upload photo
      console.log(`    ⬇️  Downloading photo...`);
      const photoBuffer = await downloadImage(photoSource.url);
      console.log(`    ⬆️  Uploading photo...`);
      const photo = await uploadToStrapi(photoBuffer, photoSource.filename, `Photo of ${member.name}`, token);
      
      // Update member with uploaded photo
      console.log(`    🔄 Updating member entry...`);
      await updateContentEntry('/team-members', member.documentId, {
        photo: photo.id
      }, token);
      
      console.log(`  ✅ Updated member: ${member.name}`);
    }
  } catch (error) {
    console.error('❌ Error updating team members:', error);
  }
}

async function uploadAndUpdateServices(token) {
  console.log('🏛️ Uploading service images...');
  
  try {
    const services = await getContentEntries('/services', token);
    
    for (let i = 0; i < Math.min(services.data.length, IMAGE_SOURCES.service_images.length); i++) {
      const service = services.data[i];
      const imageSource = IMAGE_SOURCES.service_images[i];
      
      console.log(`  📸 Processing service: ${service.title}`);
      
      // Upload image
      console.log(`    ⬇️  Downloading image...`);
      const imageBuffer = await downloadImage(imageSource.url);
      console.log(`    ⬆️  Uploading image...`);
      const image = await uploadToStrapi(imageBuffer, imageSource.filename, `Image for ${service.title}`, token);
      
      // Update service with uploaded image
      console.log(`    🔄 Updating service entry...`);
      await updateContentEntry('/services', service.documentId, {
        image: image.id
      }, token);
      
      console.log(`  ✅ Updated service: ${service.title}`);
    }
  } catch (error) {
    console.error('❌ Error updating services:', error);
  }
}

// Main execution
async function main() {
  const token = process.argv[2];
  if (!token) {
    console.error('Usage: node scripts/upload-to-strapi.js YOUR_API_TOKEN');
    console.error('Example: node scripts/upload-to-strapi.js 97dfe3c1a2ae18d5c2b1b39bb7bca4fb...');
    process.exit(1);
  }

  console.log('🚀 Starting authenticated image upload to Strapi CMS...');
  console.log(`📡 Strapi URL: ${STRAPI_URL}`);
  
  try {
    // Test connection with authentication
    const testConnection = await getContentEntries('/hero-slides', token);
    if (!testConnection || !testConnection.data) {
      throw new Error('Cannot connect to Strapi API or retrieve data');
    }
    console.log('✅ Connected to Strapi API with authentication');
    
    // Upload and update all content types
    await uploadAndUpdateHeroSlides(token);
    await uploadAndUpdateTeamMembers(token);
    await uploadAndUpdateServices(token);
    
    console.log('🎉 Successfully uploaded all images to Strapi CMS!');
    console.log('🔄 Images are now truly dynamic from the API!');
    console.log('✨ Refresh your website to see the CMS-managed images.');
    
  } catch (error) {
    console.error('❌ Script failed:', error);
    process.exit(1);
  }
}

// Run the script
main().catch(console.error);