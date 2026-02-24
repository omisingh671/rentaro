# Rentaro -- Implementation Guide

Version: 1.1 (Execution Locked)

------------------------------------------------------------------------

# EXECUTION PROTOCOL (MANDATORY)

For every task:

1.  Read objective carefully
2.  Request architectural explanation
3.  Study production reference implementation
4.  Close reference
5.  Rebuild from scratch yourself
6.  Compare implementations
7.  Ask clarification questions
8.  Complete reflection
9.  Commit changes

Never skip reflection.\
Never blindly copy-paste.

------------------------------------------------------------------------

# CHAT MANAGEMENT STRATEGY

-   One Phase per Chat
-   Do not mix domains
-   Start new chat when phase changes
-   Keep discussions focused on current task

------------------------------------------------------------------------

# PHASE 1 -- Multi-Tenant Core

Goal: Enforce tenant isolation at architecture level.

## Task 1 -- RequestContext

Understand: - Middleware order - Typed context injection - Why raw
request mutation is dangerous

Verification: - req.context exists - organizationId resolved - Types
compile without any

Reflection: Explain why context must be request-scoped.

------------------------------------------------------------------------

## Task 2 -- BaseRepository

Understand: - Constructor injection - Abstract enforcement - Automatic
org scoping

Verification: - Repository cannot exist without orgId - No unscoped
query possible

Reflection: What happens if one query forgets orgId?

------------------------------------------------------------------------

## Task 3 -- Organization Module

Understand: - Controller-Service-Repository flow - DTO boundary
pattern - Zod validation discipline

Verification: - No Prisma import in service - Controller returns DTOs
only

Reflection: Why must Prisma models not leak to API?

------------------------------------------------------------------------

# PHASE 2 -- Inventory Layer

Tasks: - Unit Module - Room Module

Focus: - FK validation - Decimal pricing - Enum correctness - Capacity
validation

------------------------------------------------------------------------

# PHASE 3 -- Booking Engine

Tasks: - Availability logic - Overlap detection - InventoryLock -
Transaction safety

Reflection: What concurrency issue can break naive booking logic?

------------------------------------------------------------------------

# PHASE 4 -- Payment System

Tasks: - Partial payment aggregation - Booking status transitions -
Financial consistency

Reflection: Why should payment logic never exist in controller?

------------------------------------------------------------------------

# FINAL COMPLETION CHECK

You should be able to explain:

-   How tenant isolation is enforced
-   How repository pattern prevents leakage
-   How booking overlap detection works
-   How payment aggregation remains accurate

If you cannot explain without code, revisit the phase.

------------------------------------------------------------------------

END OF DOCUMENT
