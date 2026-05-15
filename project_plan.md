# Body by Millie - Fitness Membership Platform

## 1. Project Description

**Body by Millie** is a Netflix-style fitness membership platform for Spanish-speaking women in LATAM (primarily Argentina). Founded by Milagros ("Millie"), an Argentinian trainer and content creator, the platform offers at-home flexibility, mobility, strength, and training videos on-demand.

**Target audience:** Women 22-45 in LATAM who want premium at-home fitness content.

**Core value:** Premium feminine fitness experience — warm, encouraging, body-positive, and sustainable. No corporate or "bro-fitness" energy.

**Brand words:** premium · feminine · alive

## 2. Page Structure

### Public Pages
- [x] `/` — Home (landing page, conversion)
- [x] `/membresia` — Sales/Pricing page
- [x] `/terminos` — Terms of service
- [x] `/privacidad` — Privacy policy
- [x] `/cookies` — Cookie policy

### Auth Pages
- [x] `/login` — Login
- [x] `/registro` — Register
- [x] `/recuperar` — Forgot password
- [x] `/restablecer/:token` — Reset password
- [x] `/verificar/:token` — Verify email

### Member Area (`/app/*`)
- [ ] `/app` — Dashboard (requires active subscription)
- [x] `/app/clases` — Library/Class catalog
- [ ] `/app/clase/:slug` — Class detail
- [ ] `/app/favoritos` — Favorites
- [ ] `/app/listas` — Playlists index
- [ ] `/app/listas/:id` — Playlist detail
- [ ] `/app/perfil` — Profile
- [ ] `/app/suscripcion` — Subscription management

### Checkout
- [ ] `/checkout` — Checkout (standalone)
- [ ] `/checkout/exito` — Checkout success
- [ ] `/checkout/error` — Checkout error
- [ ] `/checkout/manual` — Manual checkout

### Admin Area (`/admin/*`)
- [x] `/admin` — Admin dashboard
- [x] `/admin/clases` — Classes list
- [x] `/admin/clases/nueva` — New class
- [x] `/admin/clases/:id` — Class editor
- [x] `/admin/categorias` — Categories
- [x] `/admin/miembros` — Members list
- [x] `/admin/miembros/:id` — Member detail
- [x] `/admin/suscripciones` — Subscriptions
- [x] `/admin/pagos` — Payments
- [x] `/admin/planes` — Plans
- [x] `/admin/configuracion` — Configuration

### Error Pages
- [x] `*` — 404 Not Found

## 3. Core Features

- [x] Public landing page with hero, value props, categories, featured classes, testimonials, FAQ
- [x] Membership/pricing page with 3 plan tiers
- [ ] User authentication (login, register, forgot/reset password, email verification)
- [ ] Member dashboard with video library, continue watching, categories
- [x] Class browsing with search and filters
- [ ] Class detail page with video player, favorites, add to playlist
- [ ] Favorites and playlists management
- [ ] User profile and password management
- [ ] Subscription management
- [ ] Admin dashboard with KPIs, class management, member management
- [ ] Admin CRUD for categories, plans, payments
- [ ] Responsive design (mobile-first)

## 4. Data Model Design

### users
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| email | string | Unique email |
| name | string | User's name |
| password_hash | string | Hashed password |
| email_verified | boolean | Email verification status |
| role | enum | 'member' or 'admin' |
| created_at | timestamp | Account creation date |

### classes
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| title | string | Class title |
| slug | string | URL-friendly slug |
| description | text | Class description |
| category_id | uuid | FK to categories |
| level | enum | 'principiante', 'intermedio', 'avanzado' |
| duration_seconds | integer | Class duration |
| equipment | string[] | Required equipment |
| video_url | string | Video URL |
| thumbnail_url | string | Thumbnail image |
| status | enum | 'draft', 'published', 'archived' |
| created_at | timestamp | Creation date |

### categories
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| name | string | Category name |
| slug | string | URL-friendly slug |
| sort_order | integer | Display order |

### subscriptions
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | FK to users |
| plan_id | uuid | FK to plans |
| status | enum | 'active', 'cancelled', 'expired', 'pending' |
| current_period_start | timestamp | Period start |
| current_period_end | timestamp | Period end |
| cancel_at_period_end | boolean | Cancel at end flag |

### plans
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| name | string | Plan name |
| slug | string | URL-friendly slug |
| interval | enum | 'monthly', 'quarterly', 'yearly' |
| price_cents | integer | Price in cents |
| currency | string | Currency code |
| features | string[] | Plan features |
| is_active | boolean | Active flag |
| sort_order | integer | Display order |

### playlists
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | FK to users |
| name | string | Playlist name |
| description | text | Optional description |
| created_at | timestamp | Creation date |

### playlist_items
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| playlist_id | uuid | FK to playlists |
| class_id | uuid | FK to classes |
| sort_order | integer | Item order |

### favorites
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | FK to users |
| class_id | uuid | FK to classes |
| created_at | timestamp | When favorited |

### payments
| Field | Type | Description |
|-------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | FK to users |
| subscription_id | uuid | FK to subscriptions |
| amount_cents | integer | Amount paid |
| currency | string | Currency |
| status | enum | 'pending', 'completed', 'failed' |
| payment_method | string | Payment method |
| created_at | timestamp | Payment date |

## 5. Backend / Third-party Integration Plan

- **Supabase:** Required for auth, database, and storage. Will use Supabase Auth for user management and PostgreSQL for data.
- **Shopify:** Not needed — this is a membership platform, not an e-commerce store.
- **Stripe:** Required for subscription payments. Will integrate Stripe Checkout for plan subscriptions.
- **Video hosting:** Bunny.net Stream for video delivery (configured via env vars).
- **Email:** Supabase Auth handles transactional emails. May need additional email service for marketing.

## 6. Development Phase Plan

### Phase 1: Brand System & Public Pages
- **Goal:** Establish the brand foundation and build the public-facing conversion pages
- **Deliverable:**
  - Brand CSS variables and Tailwind config
  - Home page (hero, value props, categories, featured classes, how it works, about, FAQ, CTA)
  - Membership/Sales page (pricing, testimonials, FAQ)
  - Site header and footer components
  - Responsive navigation

### Phase 2: Authentication Pages
- **Goal:** Build all authentication flows
- **Deliverable:**
  - Login page
  - Register page
  - Forgot/reset password pages
  - Email verification page
  - Auth layout shell

### Phase 3: Member Dashboard & Library
- **Goal:** Build the core member experience
- **Deliverable:**
  - Member layout shell with navigation
  - Dashboard with continue watching, recent classes, category rows
  - Library page with search and filters
  - Class detail page with video player
  - Favorites page

### Phase 4: Playlists & Profile
- **Goal:** Complete member area features
- **Deliverable:**
  - Playlists index and detail pages
  - Profile page
  - Subscription management page
  - All related dialogs (create playlist, add to playlist, cancel subscription)

### Phase 5: Checkout Flow
- **Goal:** Build payment and checkout experience
- **Deliverable:**
  - Checkout page
  - Checkout success/error/manual pages
  - Stripe integration

### Phase 6: Admin Dashboard
- **Goal:** Build admin management interface
- **Deliverable:**
  - Admin layout with sidebar
  - Admin dashboard with KPIs
  - Class management (list, create, edit)
  - Category management
  - Member management
  - Subscription and payment management
  - Plan management
  - Configuration page

### Phase 7: Polish & Testing
- **Goal:** Final polish, animations, and responsive testing
- **Deliverable:**
  - Animation enhancements
  - Mobile responsive fixes
  - Accessibility improvements
  - Error boundaries and loading states
  - SEO optimization