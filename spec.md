# Water Shortage Risk Checker (Kenya)

## Current State
New project. Motoko backend scaffold and React frontend scaffold exist but no app logic.

## Requested Changes (Diff)

### Add
- Backend: Kenya-specific regional data (all 47 counties) with water shortage risk levels (low/medium/high/critical), contributing factors, and conservation tips
- Backend: Public queries to list all counties and get risk details by county
- Backend: Admin CRUD for updating county risk data (authorized admin only)
- Frontend: Public landing page with county selector/search to check water shortage risk
- Frontend: Risk detail view showing risk level, contributing factors, and conservation tips per county
- Frontend: Color-coded risk indicators (green/yellow/orange/red)
- Frontend: Admin panel to update county risk levels and data (login required)
- Frontend: Overview dashboard showing all 47 counties and their risk levels

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Generate Motoko backend with county data model, seed data for Kenya's 47 counties, public query endpoints, and admin update endpoints protected by authorization
2. Build React frontend with public risk checker, county overview grid, and admin panel
