# API Endpoints

Base URL: `http://localhost:5000/api` (set via `VITE_API_BASE_URL` on the frontend).
All routes except `/health` require `Authorization: Bearer <Firebase ID token>`.

## Auth — `/auth`
| Method | Path | Role | Description |
|---|---|---|---|
| POST | `/create-employee` | owner, teamLeader | Creates Firebase Auth user + `employees` doc |
| GET | `/profile` | any | Returns caller's profile |
| PUT | `/update-password` | any | Updates caller's own password |

## Properties — `/properties`
| Method | Path | Role | Description |
|---|---|---|---|
| GET | `/` | any | List, with query filters: `type, status, location, facing, dtcp, rera, minPrice, maxPrice, sortBy` |
| GET | `/:id` | any | Single property |
| POST | `/` | owner, teamLeader | Create |
| PUT | `/:id` | owner, teamLeader | Update |
| DELETE | `/:id` | owner | Delete |

## Leads — `/leads`
| Method | Path | Role | Description |
|---|---|---|---|
| GET | `/` | any (scoped) | List — owner sees all, teamLeader sees team, salesEmployee sees own |
| GET | `/:id` | any | Single lead |
| POST | `/` | any | Create lead |
| PUT | `/:id/status` | any | Update status, appends to timeline |
| POST | `/:id/follow-up` | any | Log a follow-up (call/whatsapp/sms/email/meeting), appends to timeline |

## Employees — `/employees`
| Method | Path | Role | Description |
|---|---|---|---|
| GET | `/` | any (scoped) | List — teamLeader sees only their reports |
| GET | `/:id` | any | Single employee |
| PUT | `/:id` | owner, teamLeader | Update |
| DELETE | `/:id` | owner | Deactivate (disables Auth account, sets status inactive) |

## Reports — `/reports`
| Method | Path | Role | Description |
|---|---|---|---|
| GET | `/revenue` | any (scoped) | Total revenue, properties sold, average sale price |
| GET | `/lead-conversion` | any (scoped) | Lead counts by status + conversion rate |
| GET | `/performance/:employeeId?` | any | Per-employee leads/sales/revenue (defaults to caller) |

## Company — `/company`
| Method | Path | Role | Description |
|---|---|---|---|
| GET | `/` | any | Company profile |
| PUT | `/` | owner | Update company profile |

## Not yet wired to routes (stubbed as services — see backend/src/services)
- `commissionService.calculateCommission()` — call this from a `properties` status-change hook when a property flips to `sold`.
- `notificationService` — call from lead-create / follow-up-due / property-sold events.
- `pdfService.generateVisitingCardPDF` / `generateReportPDF` — wire to e.g. `GET /employees/:id/visiting-card.pdf` and `GET /reports/:type/pdf` once needed.
