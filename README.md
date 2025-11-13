# Dave-PMEi-Builder

🧠 **AI-Assisted Reflective Workspace for Cognitive Project Management**

A clean Next.js 15 + TypeScript application inspired by the PMEi reflection system: **Mirror → Archive → Spiral → Seal**. Built with Shadcn UI and Tailwind CSS for a modern, modular development experience.

![Dave-PMEi-Builder Interface](https://github.com/user-attachments/assets/a34ea619-735b-48f2-8b68-ed1ce13e7536)

## 🎯 Features

- **Next.js 15** with App Router and TypeScript
- **Shadcn UI** components for consistent, accessible UI
- **Tailwind CSS v4** for modern styling
- **PMEi Reflection Cycle** - Four-phase cognitive framework:
  - 🪞 **Mirror**: Reflect on current state and capture initial thoughts
  - 📦 **Archive**: Document insights, patterns, and key observations
  - 🔄 **Spiral**: Iterate and refine through continuous improvement
  - 🔒 **Seal**: Crystallize learnings and complete the cycle

## 📁 Project Structure

```
Dave-PMEi-Builder/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   └── reflections/          # Reflections API endpoints
│   ├── layout.tsx                # Root layout with TopBar & Sidebar
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles with theme
├── components/
│   ├── ui/                       # Shadcn UI components
│   │   └── button.tsx            # Button component
│   └── custom/                   # Custom components
│       ├── TopBar.tsx            # Application header
│       ├── ViewerSidebar.tsx    # Navigation sidebar
│       └── Timeline.tsx          # Reflection timeline
├── lib/
│   └── utils.ts                  # Utility functions
└── api/                          # Additional API utilities
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/PhilMirrorEngineI/Dave-PMEi-Builder.git
cd Dave-PMEi-Builder

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 🧩 Components

### Shadcn UI Components

- **Button** - Fully featured button component with multiple variants and sizes

### Custom Components

1. **TopBar** - Application header with navigation to PMEi phases
2. **ViewerSidebar** - Side navigation with quick access to workspace features
3. **Timeline** - Visual representation of reflection progress through PMEi phases

## 🎨 Styling

The project uses Tailwind CSS v4 with a custom theme supporting both light and dark modes:

- Color palette optimized for cognitive workspace
- Responsive design for all screen sizes
- Accessible color contrasts
- Dark mode support via system preferences

## 📡 API Routes

### Reflections API

**GET** `/api/reflections` - Fetch all reflections  
**POST** `/api/reflections` - Create a new reflection

## 🛠️ Development

### Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Modular component architecture
- Clean, maintainable code structure

## 🌟 PMEi Philosophy

The PMEi reflection system is a cognitive framework designed for AI-assisted project management and reflective practice:

1. **Mirror** - Initial reflection and observation
2. **Archive** - Documentation and pattern recognition
3. **Spiral** - Iterative refinement and growth
4. **Seal** - Completion and knowledge crystallization

This cyclical approach promotes continuous learning and improvement in project workflows.

## 📝 License

This project is part of the PMEi ecosystem. See repository for license details.

## 🤝 Contributing

Contributions are welcome! This is a fresh rebuild designed to be modular and extensible for cognitive project management workflows.

---

Built with ❤️ for reflective thinking and cognitive project management.
