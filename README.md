🤖 AI-Powered MERN Chatbot
A high-performance, full-stack conversational agent built with the MERN stack. This project features real-time AI interactions, dynamic image generation, and a secure, subscription-based credit system.

🚀 Key Features
Intelligent Conversations: Integrated Google Gemini API for context-aware, human-like AI responses.

AI Image Generation: Real-time text-to-image capabilities powered by the ImageKit API.

Monetization & Credits: Secure payment processing via Stripe API with a custom-built credit management logic.

Secure Authentication: User sessions managed via JWT (JSON Web Tokens) and persistent storage in MongoDB.

Responsive UI: A modern, mobile-first interface designed with React and Tailwind CSS.

Layer,Technology
Frontend,"ReactJS, Tailwind CSS, Axios, Chart.js"
Backend,"NodeJS, Express.js"
Database,MongoDB
APIs,"Google Gemini (LLM), ImageKit, Stripe"

🧪 Quality Assurance & Testing
This project was developed with a QA-first mindset to ensure production-grade reliability:

API Testing: Performed comprehensive validation of Gemini and Stripe endpoints using Postman to ensure 100% data integrity and correct status code handling.

Functional Testing: Verified critical business logic, such as the credit deduction system (1 credit per prompt), ensuring no negative balances or race conditions.

Compatibility Testing: Conducted cross-browser checks on Chrome, Firefox, and Safari to ensure UI/UX consistency.

Edge Case Handling: Implemented robust error boundaries to handle API timeouts, rate limits, and invalid payment inputs gracefully.


📦 Installation & Setup
Clone the repository
git clone https://github.com/sachin3337/Chat.git
cd Chat

Install Dependencies
# Install Backend dependencies
npm install

# Install Frontend dependencies
cd client && npm install

Configure Environment Variables
Create a .env file in the root directory:
MONGO_URI=your_mongodb_uri
GEMINI_API_KEY=your_gemini_key
STRIPE_SECRET_KEY=your_stripe_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_key

Run the Application
# Runs both frontend and backend
npm run dev
