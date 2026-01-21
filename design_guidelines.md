# Fleet Management System - Design Guidelines

## Design Approach

**Selected System**: Material Design 3
**Rationale**: Fleet management is a data-intensive, utility-focused application requiring efficient information presentation, clear hierarchy, and standardized component patterns. Material Design 3 excels at organizing complex data while maintaining clarity and usability.

**Design Principles**:
1. **Data Primacy**: Information architecture prioritizes quick access to critical fleet metrics
2. **Operational Efficiency**: Minimize clicks and cognitive load for frequent tasks
3. **Visual Clarity**: Use clear hierarchy and spacing to differentiate data types
4. **Scalability**: Design accommodates growing fleet sizes and data volumes

## Typography

**Font Family**: 
- Primary: 'Roboto' (Google Fonts)
- Monospace: 'Roboto Mono' for VINs, license plates, numerical data

**Type Scale**:
- Page Headers: text-4xl (36px), font-bold
- Section Headers: text-2xl (24px), font-semibold
- Card/Component Headers: text-xl (20px), font-medium
- Body Text: text-base (16px), font-normal
- Captions/Meta: text-sm (14px), font-normal
- Data Labels: text-xs (12px), font-medium, uppercase tracking-wide

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: gap-8, space-y-8
- Card margins: m-4, gap-4
- Tight groupings: space-y-2, gap-2

**Grid System**:
- Dashboard: 12-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4)
- Data tables: Full-width with responsive horizontal scroll
- Stat cards: 2-4 columns based on viewport
- Forms: Single column max-w-2xl for focused data entry

**Container Strategy**:
- Main content: max-w-7xl mx-auto px-4
- Forms: max-w-2xl
- Full-width tables: w-full with inner constraints

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with system logo/branding, primary navigation links, user profile dropdown
- Height: h-16
- Search bar for quick vehicle/driver lookup
- Notification icon with badge for maintenance alerts

**Sidebar Navigation** (Desktop):
- Width: w-64, collapsible to w-20 (icon-only)
- Primary sections: Dashboard, Vehicles, Drivers, Maintenance, Trips, Analytics, Settings
- Active state indicator on left edge
- Icons from Material Icons (via CDN)

### Dashboard Components

**Metric Cards** (KPI Display):
- Structure: Icon + Large number + Label + Trend indicator
- Layout: grid arrangement, min-h-32
- Sections: Total Vehicles, Active Trips, Maintenance Due, Fuel Costs (Monthly)
- Include small sparkline or comparison text

**Status Overview Cards**:
- Vehicle Status breakdown (Available, In-Use, Maintenance, Out-of-Service)
- Horizontal bar chart showing distribution
- Clickable segments to filter vehicle list

**Quick Actions Panel**:
- Prominent CTAs: "Add Vehicle", "Log Trip", "Schedule Maintenance"
- Button group with icons

### Data Tables

**Vehicle List Table**:
- Columns: Status Badge, Vehicle ID/Name, Make/Model, Year, License Plate, Mileage, Next Service, Assigned Driver, Actions
- Sticky header on scroll
- Sortable columns
- Row hover state with subtle elevation
- Alternating row pattern for readability
- Pagination: 25/50/100 per page

**Responsive Behavior**:
- Mobile: Card-based layout with key fields
- Tablet: Horizontal scroll with fixed first column
- Desktop: Full table display

### Forms

**Add/Edit Vehicle Form**:
- Grouped sections: Vehicle Details, Registration Info, Maintenance Schedule, Assignment
- Input types: Text, number, date pickers, dropdowns, file upload (documents)
- Inline validation with helper text
- Multi-step for complex entries with progress indicator

**Trip Logging Form**:
- Quick entry: Date, Vehicle (dropdown), Driver (dropdown), Start/End Odometer, Route/Purpose
- Compact single-page layout with submit button

### Status Indicators
- Vehicle status: Small filled circles or rounded badges with text
- Maintenance urgency: Badge variants (upcoming, due, overdue)
- Driver availability: Status dots next to names

### Charts & Analytics

**Fuel Consumption Graph**:
- Line chart showing cost/consumption over time
- Vehicle comparison mode
- Time range selector (Week, Month, Quarter, Year)

**Maintenance Timeline**:
- Gantt-style view of scheduled services
- Vehicle grouping with expandable details

**Mileage Tracker**:
- Bar chart per vehicle showing monthly/quarterly mileage

### Modals & Overlays

**Detail Views**:
- Vehicle profile modal: Full specifications, maintenance history, trip log, documents
- Driver profile: License info, assigned vehicles, trip history, performance metrics

**Confirmation Dialogs**:
- Delete/archive actions with explicit consequences
- Standard: Header, description, Cancel/Confirm buttons

### Navigation Patterns
**Breadcrumbs**: Show hierarchy (Dashboard > Vehicles > [Vehicle Name])
**Tabs**: For switching between related views (Overview, Maintenance, Trips within vehicle detail)

## Images

**No Hero Images**: This is an operational dashboard, not marketing content
**Icon Usage**: Material Icons via CDN for all UI elements (navigation, actions, status indicators)
**Vehicle Photos**: Small thumbnails in list views (80x80px), larger in detail modals (200x200px)
- Placeholder: Vehicle icon silhouette if no photo available
**Document Previews**: Thumbnail previews for uploaded registration/insurance documents

## Additional Specifications

**Empty States**: Friendly messages with "Add [Item]" CTAs when no data exists
**Loading States**: Skeleton loaders for tables, shimmer effect for cards
**Notifications**: Toast-style alerts (top-right) for action confirmations, errors
**Responsive Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
**Accessibility**: High contrast text, keyboard navigation for all interactions, ARIA labels on interactive elements, focus indicators on form inputs