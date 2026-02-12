# Space Management System - Project Context

## Project Overview
Building a space management system where seats are arranged as icons representing actual seat blocks in a room. Users can design room layouts flexibly.

## Architecture
- Frontend: React + Fabric.js v7
- Backend: MongoDB for data persistence
- Canvas-based seat layout editor

## Data Persistence Strategy
Store relative coordinates (0-1 scale) instead of absolute pixels for cross-device compatibility.

## MongoDB Schema for Seats
```javascript
{
  _id: ObjectId,
  layoutId: ObjectId,
  seatNumber: "A1",
  type: "regular" | "vip" | "wheelchair" | "blocked",
  position: {
    x: 0.25,        // 25% from left edge
    y: 0.40,        // 40% from top edge
    rotation: 0     // Degrees
  },
  dimensions: {
    width: 0.05,    // 5% of canvas width
    height: 0.08    // 8% of canvas height
  },
  style: {
    fill: "#e3e3e3",
    stroke: "#333",
    strokeWidth: 1,
    opacity: 1
  },
  metadata: {
    row: "A",
    column: 1,
    section: "orchestra",
    price: 45.00,
    status: "available" | "reserved" | "sold"
  }
}
```

## Key Features
- Cross-device compatibility (responsive design)
- Drag-and-drop seat positioning
- Layout persistence and restoration
- Real-time canvas editing

## Technical Notes
- Fabric.js v7 uses Promise-based API
- SVG icons for seat representation
- Relative positioning for consistent UI across devices
- Canvas dimensions can be resized without breaking layout

## Current Implementation Status
- Basic canvas setup with Fabric.js v7
- SVG seat icon loading and rendering
- Working on seat positioning and scaling logic
