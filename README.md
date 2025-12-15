# Social Support Application

## 🌟 Features

- **Multi-Step Form Wizard**: 3-step application process with progress tracking
- **AI Writing Assistance**: OpenAI GPT integration to help users write situation descriptions
- **Auto-Save**: Form progress automatically saved to local storage using redux persistant
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Form Validation**: Comprehensive client-side validation
- **Accessibility**: ARIA roles and keyboard navigation support
- **Modern UI**: Built with React 19 and Tailwind CSS

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key (for AI features)

### Installation

1. **Unzip the folder**

2. **Install dependencies**

```bash
   npm install
```

3. **Configure environment variables**

```bash
   .env
```

Edit `.env` and add your OpenAI API key:

```env
   REACT_APP_OPENAI_API_KEY=sk-your-api-key-here
```

4. **Start the development server**

```bash
   npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## 🔑 OpenAI API Setup

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create an account or sign in
3. Generate a new API key
4. Add the key to your `.env` file

**Note**: The AI writing assistance features require a valid API key. All other features work without it.

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🧪 Running Tests

```bash
npm test
```

## 🏗️ Project Structure
