🤖 AI-Powered MERN Chatbot
A full-stack, intelligent conversational agent built with the MERN stack, featuring real-time AI responses, image generation, and a secure subscription-based credit system.

![Uploading image.png…]()


🚀 Key Features
Intelligent Conversations: Integrated Google Gemini API for context-aware, human-like responses.

AI Image Generation: Real-time text-to-image capabilities powered by ImageKit API.

Monetization & Credits: Secure payment processing via Stripe API with a custom credit management system.

Secure Authentication: User sessions managed via JWT and stored in MongoDB.

Responsive UI: Mobile-first design built with React and Tailwind CSS.

🛠️ Technical Stack
Frontend: ReactJS, Tailwind CSS, Axios, Chart.js.

Backend: NodeJS, Express.js.

Database: MongoDB.

APIs: Google Gemini (LLM), ImageKit (Image Gen), Stripe (Payments).

🧪 Testing & Quality Assurance
As this project was built with a QA-first mindset, the following testing methodologies were applied:

API Testing: Validated all Gemini and Stripe endpoints using Postman to ensure 100% data integrity.

Functional Testing: Verified the credit deduction logic (1 credit per prompt) to prevent negative balances.

UI/UX Testing: Conducted cross-browser compatibility checks on Chrome, Firefox, and Safari.

Edge Case Handling: Implemented error boundaries for API timeouts and invalid payment methods.

📦 Installation & Setup
Clone the repository:

Bash
git clone https://github.com/sachin3337/Chat.git
cd Chat
Install Dependencies:

Bash
# For Backend
npm install
# For Frontend
cd client && npm install
Environment Variables:
Create a .env file in the root directory and add:

Code snippet
MONGO_URI=your_mongodb_uri
GEMINI_API_KEY=your_gemini_key
STRIPE_SECRET_KEY=your_stripe_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_key
Run the App:

Bash
npm run dev
📈 Future Enhancements
Implementation of Automated Testing using Jest and Supertest.

Voice-to-text integration for accessibility.

Historical chat analytics dashboard.
