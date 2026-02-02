# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Circular Orbit Tangent Alignment Bookshelf - An interactive bookshelf UI where books are arranged along a virtual circular orbit beneath the viewport. As users scroll, books rotate around an invisible pivot point, creating a gear-like 3D effect where books fan out from the center.

## Project Status

**Pre-implementation phase** - Currently contains only `design.md` with the technical specification in Korean. No source code, build system, or tests yet.

## Design Specification (from design.md)

### Core Concept
- Books are placed along the circumference of a virtual great circle below the viewport
- Each book's bottom edge is tangent to the circle; its vertical axis points toward the circle's center (normal orientation)
- Scrolling causes books to rotate like meshing gear teeth

### Key Parameters
| Parameter | Description |
|-----------|-------------|
| Orbit Radius (R) | Distance from book bottom to pivot point (400-600px below). Larger = gentler curve |
| Central Angle (θ) | Rotation from center (max 60°-90°). Determines tilt amount |
| Item Gap (d) | Spacing on circumference. Smaller than book width = gear-tooth overlap |
| Z-Index Curve | Center item (θ=0) always on top layer |

### Visual Effects
- **Dynamic Scaling**: Center item enlarged (~1.2x), edges shrink
- **Vertical Displacement**: Arc curve - center rises, edges dip
- **Shadows**: Deep shadows (`shadow-2xl`) for depth perception

### Implementation Notes
- Set `transform-origin` far below items (e.g., `50% 400%`)
- Convert scroll delta to `offsetFromCenter` for each item, then to rotation angle
- Use CSS transforms with Framer Motion for smooth animations

## Expected Tech Stack

Based on sibling projects in this workspace:
- Next.js with App Router (React, TypeScript)
- Tailwind CSS v4
- Framer Motion for circular orbit animations
- Zustand for state management
