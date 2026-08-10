
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Author from '../src/features/authors/authorModel.js';
import Category from '../src/features/categories/categoryModel.js';
import Post from '../src/features/posts/postModel.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected!');

    // Clear existing data
    await Author.deleteMany({});
    await Category.deleteMany({});
    await Post.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Authors
    const authors = await Author.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        bio: 'Frontend developer and blogger'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        bio: 'Full-stack developer'
      }
    ]);
    console.log('✅ Authors created');

    // Create Categories
    const categories = await Category.insertMany([
      {
        name: 'Technology',
        description: 'Tech related posts',
        color: '#3498db'
      },
      {
        name: 'Lifestyle',
        description: 'Lifestyle and personal development',
        color: '#e74c3c'
      },
      {
        name: 'Travel',
        description: 'Travel guides and stories',
        color: '#2ecc71'
      }
    ]);
    console.log('✅ Categories created');

    // Create Posts
    await Post.insertMany([
      {
        title: 'Getting Started with React',
        content: 'React is a JavaScript library for building user interfaces...',
        excerpt: 'Learn the basics of React and get started with your first project.',
        author: authors[0]._id,
        category: categories[0]._id,
        tags: ['react', 'javascript', 'frontend'],
        isPublished: true,
        isFeatured: true,
        views: 150
      },
      {
        title: 'MongoDB for Beginners',
        content: 'MongoDB is a NoSQL database that stores data in JSON-like documents...',
        excerpt: 'A comprehensive guide to understanding MongoDB basics.',
        author: authors[1]._id,
        category: categories[0]._id,
        tags: ['mongodb', 'database', 'backend'],
        isPublished: true,
        views: 89
      },
      {
        title: 'Exploring Paris',
        content: 'Paris, the city of lights, is one of the most beautiful cities in the world...',
        excerpt: 'Discover the top attractions and hidden gems of Paris.',
        author: authors[0]._id,
        category: categories[2]._id,
        tags: ['travel', 'paris', 'france'],
        isPublished: true,
        views: 203
      }
    ]);
    console.log('✅ Posts created');

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedDatabase();
