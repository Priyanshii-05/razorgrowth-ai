# RazorGrowth AI — AI Merchant Growth Agent

## Problem

Small and medium-sized online merchants receive payment data but often don't know:
- Which products are performing well
- Which products are declining
- When their sales are highest
- Which customers are becoming inactive
- What offers they should create
- How to improve conversions
- What actions they should take next

## Solution

RazorGrowth AI is an AI-powered merchant growth agent that analyzes Razorpay-style payment/order data and provides merchants with actionable recommendations.

## Features

- **Smart Dashboard**: Real-time KPIs with period comparisons
- **Sales Analytics**: Revenue trends, payment metrics, conversion rates
- **Product Insights**: Top/declining products, revenue by category
- **AI Growth Insights**: Automated detection of business trends and issues
- **AI Growth Agent**: Chat interface for asking business questions
- **Campaign Generator**: AI-powered marketing campaign creation
- **Customer Insights**: Segmentation and retention analysis
- **Payment Health**: Failure rate monitoring and alerts
- **Recommendation Center**: Actionable growth suggestions

## Architecture

```
razorgrowth-ai/
├── client/          # React + Vite frontend
├── server/          # Express.js backend
└── README.md
```

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Recharts (charting)
- Axios (API client)

### Backend
- Node.js
- Express.js
- MongoDB (with seed data fallback)
- OpenAI API (with demo mode fallback)

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (optional - falls back to seed data)

### Installation

1. Clone the repository
2. Install all dependencies:
```bash
npm run install:all
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your API keys
```

### Running Locally

**Development mode (both frontend and backend):**
```bash
npm run dev
```

**Frontend only:**
```bash
npm run dev:client
```

**Backend only:**
```bash
npm run dev:server
```

**Seed demo data:**
```bash
npm run seed
```

### Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/razorgrowth
AI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
```

## Demo Flow

1. **Landing Page**: Sign in or use Demo Mode
2. **Dashboard**: View KPIs and immediate attention items
3. **Analytics**: Explore sales trends and payment metrics
4. **Products**: Analyze product performance
5. **AI Insights**: Review AI-detected business issues
6. **Growth Agent**: Ask questions about your business
7. **Campaign Generator**: Create targeted marketing campaigns
8. **Recommendations**: Act on AI-suggested growth actions

### Demo Scenario

The demo showcases:
- Wireless Earbuds sales decline (31% drop)
- Evening payment failures (8 PM - 10 PM)
- Inactive customer segment (2,340 customers)
- AI recommendations to recover revenue

## AI Architecture

### Analytics Engine
The backend calculates key metrics before AI processing:
- Revenue growth/decline
- Product performance trends
- Payment success/failure rates
- Customer retention metrics
- Peak sales hours

### AI Service
- Structured analytics input to LLM
- Demo mode fallback with intelligent responses
- Safety checks to prevent data fabrication
- Clear distinction between calculated vs estimated data

### API Endpoints

- `GET /api/dashboard` - Dashboard KPIs
- `GET /api/analytics` - Sales analytics
- `GET /api/products` - Product insights
- `GET /api/customers` - Customer segments
- `GET /api/payments` - Payment health
- `GET /api/insights` - AI-generated insights
- `POST /api/agent/chat` - AI agent chat
- `POST /api/campaign/generate` - Generate campaign
- `POST /api/campaign/launch` - Launch campaign
- `GET /api/recommendations` - Growth recommendations

## Future Improvements

- Real Razorpay API integration
- Multi-merchant support
- Advanced ML models for prediction
- Email/SMS campaign automation
- A/B testing framework
- Mobile app version

---

## Live Demo
[Coming Soon]

## Demo Video
[Coming Soon]

## GitHub Repository
[Coming Soon]
