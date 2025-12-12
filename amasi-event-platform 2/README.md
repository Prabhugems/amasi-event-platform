# AMASI Event Management Platform

A comprehensive event management platform for the Association of Minimal Access Surgeons of India (AMASI) to manage medical skill courses, conferences, convocations, certificates, and dispatch.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)
![Airtable](https://img.shields.io/badge/Airtable-Database-yellow)

## ✨ Features

### 🎫 Event Management
- Create and manage skill courses, conferences, workshops
- Participant registration and tracking
- CSV import from Tito/Airtable
- Real-time statistics and analytics

### 👥 Member Self-Service Portal
- OTP-based login (no passwords)
- QR badge display for quick check-in
- Certificate download and LinkedIn sharing
- Event history and receipt downloads
- Profile and address management

### 🎯 Check-in System
- QR code scanning from member phones
- Manual search by name/AMASI#/phone
- Auto-print badges on check-in
- Live attendance tracking
- Fullscreen kiosk mode

### 📜 Certificate & Dispatch
- Certificate generation with QR verification
- Convocation management pipeline
- Address collection forms
- Dispatch tracking with courier integration
- Bulk operations support

### 🏷️ Badge System
- Template designer
- Multiple badge types (Full/Overlay/Label)
- Zebra thermal printer support
- Batch printing

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Airtable
- **Email:** Zepto Mail
- **PDF:** @react-pdf/renderer
- **QR Codes:** qrcode.react
- **Charts:** Recharts
- **Animations:** Framer Motion

## 📁 Project Structure

```
amasi-event-platform/
├── app/
│   ├── (auth)/           # Login pages
│   ├── (dashboard)/      # Admin dashboard
│   │   ├── convocation/  # Convocation management
│   │   ├── dispatch/     # Dispatch tracking
│   │   └── events/       # Event management
│   ├── (member)/         # Member self-service portal
│   │   └── member/       # Dashboard, badge, certificates
│   ├── (public)/         # Public pages
│   │   └── address/      # Address collection forms
│   └── api/              # API routes
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   └── [feature]/        # Feature-specific components
├── lib/                  # Utilities and clients
└── types/                # TypeScript definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Airtable account
- Zepto Mail account (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/amasi-event-platform.git
   cd amasi-event-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your credentials:
   ```env
   AIRTABLE_API_KEY=pat_xxxxxxxxxxxx
   AIRTABLE_BASE_ID=appxxxxxxxxx
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:3000
   ```

## 📱 Routes

### Admin Dashboard
| Route | Description |
|-------|-------------|
| `/dashboard` | Main dashboard with analytics |
| `/events` | Event management |
| `/events/[id]` | Event detail with sidebar |
| `/events/[id]/participants` | Participant management |
| `/events/[id]/checkin` | Check-in kiosk |
| `/convocation` | Convocation records |
| `/dispatch` | Dispatch management |

### Member Portal
| Route | Description |
|-------|-------------|
| `/login` | OTP login |
| `/member` | Member dashboard |
| `/member/badge` | QR badge display |
| `/member/certificates` | Certificate downloads |
| `/member/events` | Event history |
| `/member/profile` | Profile settings |

### Public
| Route | Description |
|-------|-------------|
| `/address/[formId]` | Address collection form |
| `/certificates` | Certificate verification |

## 🗄️ Airtable Schema

### Main Tables
- **Events** - Event information
- **Participants** - Event registrations
- **Convocation_Master** - Convocation records
- **Badge_Templates** - Badge designs
- **Certificate_Templates** - Certificate designs
- **Feedback_Forms** - Feedback questionnaires
- **Users** - Admin accounts

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/amasi-event-platform)

### Environment Variables for Production

```env
AIRTABLE_API_KEY=pat_xxxxxxxxxxxx
AIRTABLE_BASE_ID=appxxxxxxxxx
NEXTAUTH_SECRET=generate-a-secure-secret
NEXTAUTH_URL=https://your-domain.com
ZEPTO_API_KEY=your-zepto-key
ZEPTO_FROM_EMAIL=noreply@amasi.org
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 📊 Key Workflows

### Check-in Flow (80% Less Manual Work!)
```
Member shows QR → Staff scans → System validates → One-click check-in → Badge auto-prints
```

### Certificate Dispatch Flow
```
Exam Passed → Convocation Number → Address Form → Certificate Generated → Dispatched → Delivered
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📄 License

This project is proprietary software for AMASI.

## 🙏 Acknowledgments

- [AMASI](https://amasi.org) - Association of Minimal Access Surgeons of India
- [shadcn/ui](https://ui.shadcn.com) - UI Components
- [Vercel](https://vercel.com) - Deployment Platform

---

Built with ❤️ for AMASI
