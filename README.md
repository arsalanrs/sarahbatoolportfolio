# Sarah Batool - Family Medicine Portfolio

A modern, professional portfolio website showcasing clinical experiences, skills, and reflections from Family Medicine rotation.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page combining all components
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── AboutMe.tsx         # About Me section (purple background)
│   ├── Reflection.tsx      # Reflection section
│   ├── CranialNerveExam.tsx    # Cranial Nerve Exam with video
│   ├── CardiovascularExam.tsx  # Cardiovascular Exam with video
│   └── Algorithm.tsx       # Clinical Algorithms section
├── public/
│   ├── portfolioimage.jpeg          # Portfolio image
│   ├── cranialnerveexamination.mp4  # Cranial nerve video
│   └── cardiovascularexamination.mp4 # Cardiovascular video
└── package.json
```

## 🎨 Features

- **About Me Section**: Purple background with gold heading, image, and rotation objectives
- **Reflection Section**: Personal reflection on family medicine rotation
- **Cranial Nerve Examination**: Video with purple text box
- **Cardiovascular Examination**: Video with black text box
- **Clinical Algorithms**: Alternating purple/black sections with 4 algorithms:
  - Chronic Cough
  - Dyspepsia
  - Fever
  - Evidence-Based Medicine

## 🚢 Deployment to Render

### Step 1: Push to GitHub

1. Initialize git repository (if not already):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [render.com](https://render.com) and sign up/login

2. Click "New +" → "Web Service"

3. Connect your GitHub repository

4. Configure the service:
   - **Name**: sarah-portfolio (or your choice)
   - **Environment**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or choose a plan)

5. Click "Create Web Service"

6. Your site will be deployed at: `https://your-app-name.onrender.com`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Customization

- **Colors**: Update colors in `tailwind.config.js` or component files
- **Content**: Edit component files in `components/` folder
- **Images/Videos**: Add to `public/` folder and reference as `/filename.ext`

## 🎯 Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React** - UI library

## 📄 License

Personal portfolio project
