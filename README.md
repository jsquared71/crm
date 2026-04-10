# DataLogic CRM Rebuild — Project Description

## Overview

DataLogic is rebuilding its Customer Relationship Management (CRM) system to better support center directors and staff in tracking organizational relationships, interactions, and program delivery. The existing standalone Power Apps CRM is being migrated to a Microsoft Teams-based Power Apps environment to gain significantly higher record limits, reduce licensing costs under existing ECU agreements, and improve workflow integration.

## Best-Fit Tool Recommendation

The best-fit primary tool for this project is **Microsoft Power Apps in Microsoft Teams (Dataverse for Teams)**.

### Why this is the best fit

- Supports the required scale increase from 2,000 records/table to approximately 1,000,000 records/table
- Avoids additional per-user CRM licensing cost under existing ECU licensing
- Keeps data and workflows inside the team’s existing collaboration platform
- Provides natural access control through Teams membership
- Aligns with the requirement to rebuild from scratch with improved structure and integrity

### Supporting tools

- **SharePoint Form (reference only):** Used as a terminology and process alignment input for the Data Entry Form redesign
- **Microsoft Teams workspace roles:** Owner/member controls for Jason, Lauren, and Melissa as part of operational access

## Background and Rationale

The current standalone Power Apps CRM has two major limitations:

- A hard cap of **2,000 records per table**
- A per-user licensing cost of approximately **$20 per person per month**

The team also evaluated HubSpot, but costs were not feasible:

- Initial investment: **~$1,500**
- Estimated full implementation: **$6,000–$8,000**

By rebuilding in Microsoft Teams, the team expects:

- Up to **~1,000,000 records per table**
- **No additional licensing cost** under existing ECU licenses
- CRM activity inside the same collaboration environment the team already uses
- Access restricted naturally to Teams members

Tradeoff: migration from the old standalone app is not possible, so the system must be rebuilt from scratch.

## System Structure

The rebuilt CRM is organized into four sections in workflow order.

### 1) Companies / Organizations

This appears first because organizations must exist before contacts can be linked.

**Fields retained/added:**
- Company name
- Industry
- ZIP code
- Organization description (dropdown):
  - Small business
  - Medium business
  - Large business
  - Nonprofit
  - Government
  - Academic

**Removed:**
- Revenue (now tracked only in Data Entry Form)

### 2) Contacts

Represents individual people linked to organizations.

**Removed fields:**
- Position (redundant with title)
- Reporting relationships
- Personal address
- Personal email
- Personal phone number
- Revenue
- Date of hire

**Renamed:**
- “Personal Notes” → “Notes”

**Retained:**
- Projects dropdown (supports linking one contact to multiple projects)

### 3) Connects (renamed)

Tracks interactions between team members and external contacts/organizations.

**Renamed page title:**
- “Connect” → “Origin of Connect”

**Changed fields:**
- Removed project field
- Consolidated “context” + “comments” into **Interaction Notes**

### 4) Data Entry Form (formerly Projects)

This is the largest redesign and aligns terminology with an existing SharePoint form used by center directors.

**Key fields include:**
- Name
- Center
- Project title
- Beginning date
- End date
- Narrative
- Organization served
- Multi-select dropdown of organization names
- Number of attendees (count only)
- Regional status
- Event free/paid flag
- Revenue
- Faculty pay information
- Profit

**Removed:**
- Minority question (no longer permitted)

**Design note:** Usage differs by program. Some projects (e.g., 21st Century) track specific organization contacts; others (e.g., NP Summit) track only organization names and attendee totals.

## Database Design

An updated ERD is intended to reduce duplication and improve integrity using foreign keys.

Planned structure includes:
- A dedicated **Organizations** table for consistent reuse across projects
- A **junction table** for many-to-many relationships between data entries and organizations
- Many contacts to one company
- One company to many projects
- One contact to many projects

Formal relationship definitions will be finalized in a dedicated phase-two working session.

## Implementation Plan and Next Steps

- **Melanie**: Send updated form reflecting discussed changes
- **Sam**:
  - Add Jason to OES Teams workspace as owner
  - Share organization description dropdown options
  - Provide SharePoint data entry form link
- **Jason**:
  - Rebuild CRM in Microsoft Teams
  - Implement agreed field changes across Connects, Contacts, Companies, and Data Entry Form
  - Coordinate questions with Sam
- **Access updates**:
  - Add Lauren and Melissa to Teams workspace
- **Phase two**:
  - Conduct dedicated session to finalize database relationship definitions

## Demo

A lightweight interactive demo is included in `demo/` to visualize the proposed CRM redesign.

### Run locally

```bash
cd demo
python3 -m http.server 8000
```

Then open: <http://localhost:8000>

### Demo contents

- Section tabs for: Companies/Organizations, Contacts, Origin of Connect, and Data Entry Form
- Relationship preview showing many-to-many links between Data Entries and Organizations
- Sample profit calculation from revenue and faculty pay
