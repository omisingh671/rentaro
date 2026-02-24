# Rentaro -- Project Architecture & Product Specification

Version: 1.0 (Locked Foundation)

------------------------------------------------------------------------

# 1. Project Overview

**Product Name:** Rentaro\
**System Type:** Multi-Tenant Property Rental Management SaaS

Rentaro is a production-grade SaaS platform designed to manage rental
properties with strict tenant isolation, intelligent booking logic, and
enterprise-grade architecture discipline.

------------------------------------------------------------------------

# 2. Core Product Vision

Rentaro is NOT a CRUD demo.

It is:

-   Shared-database multi-tenant system
-   Strict organization-based data isolation
-   Concurrency-safe booking engine
-   Partial + manual payment support
-   Architected for long-term extensibility

------------------------------------------------------------------------

# 3. Multi-Tenant Architecture (NON-NEGOTIABLE)

## Database Model

All business entities must include:

``` ts
organizationId: string
```

Except global Super Admin data.

## Organization Resolution

-   Header: `x-organization-slug` (current)
-   Subdomain resolution (future)

## Enforcement Rules

-   Every repository query must include organizationId
-   No repository allowed without org scoping
-   Services never bypass org enforcement
-   Super Admin override must be explicit

------------------------------------------------------------------------

# 4. Domain Hierarchy

Organization\
└── Property\
  └── Unit\
    └── Room\
      └── Booking\
        └── Payment

------------------------------------------------------------------------

# 5. Booking Model (LOCKED)

## Booking Fields

-   checkIn
-   checkOut
-   nights (derived)
-   guestCount (stored)
-   status (enum)
-   totalAmount (Decimal(10,2))
-   organizationId
-   roomId

## Rules

-   Rooms are booked as whole units
-   No partial occupancy
-   Single capacity = 1
-   Double capacity = 2
-   Guest count \> capacity → room combinations required
-   30+ nights → quote flow
-   Instant confirmation
-   Payment not required before confirmation
-   Partial payments supported

------------------------------------------------------------------------

# 6. Technology Stack

## Backend

-   Node.js LTS
-   ESM (NodeNext)
-   TypeScript strict mode
-   exactOptionalPropertyTypes: true
-   Compile-first (tsc → dist)
-   Prisma (prisma-client-js)
-   PrismaMariaDb adapter
-   Repository pattern
-   Zod validation
-   Centralized error handling

## Frontend

-   React + TypeScript
-   React Query
-   React Hook Form
-   3-state auth model
-   API_ENDPOINTS constant
-   No hardcoded URLs

------------------------------------------------------------------------

# 7. Layered Architecture

Controller → Service → Repository → Prisma

Rules:

-   Controllers never access DB
-   Services never import Prisma
-   Repositories are sole DB access layer
-   DTOs never expose Prisma models

------------------------------------------------------------------------

# 8. Financial Discipline

-   Money uses Decimal(10,2)
-   Never trust client totals
-   Aggregate payments server-side
-   Validate all financial calculations

------------------------------------------------------------------------

# 9. Development Discipline

-   No `any`
-   No unscoped queries
-   No raw request mutation
-   All input validated via Zod
-   Production build must succeed before merge

------------------------------------------------------------------------

END OF DOCUMENT
