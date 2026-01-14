#!/bin/bash
# Script to install all dependencies for vocab-learning-app

echo "Installing Supabase..."
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs

echo "Installing State Management..."
npm install zustand

echo "Installing UI & Animation..."
npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge

echo "Installing Data Fetching..."
npm install @tanstack/react-query

echo "Installing Form & Validation..."
npm install zod react-hook-form @hookform/resolvers

echo "Installing Toast Notifications..."
npm install sonner

echo "All dependencies installed successfully!"
