# PixelPolys

An interactive physics-based shape-falling game built with Pixi.js featuring dynamic shape generation, user interaction, and responsive design.

## Features

- **7 Shape Types**: Triangles, squares, pentagons, hexagons, circles, ellipses, stars, and irregular shapes
- **Interactive Gameplay**: Click to spawn shapes or remove them by clicking
- **Physics Simulation**: Gravity-based falling animation with adjustable parameters
- **Real-time Stats**: Live shape count and total surface area display
- **Adjustable Controls**: Modify generation rate (0.1-5.0/s) and gravity (0.5-10.0)
- **Mobile Responsive**: Touch-optimized with responsive design for all devices

## Tech Stack

- **Pixi.js 7.3.2**: WebGL/Canvas rendering engine
- **ES6+ JavaScript**: Modern JavaScript with modules
- **HTML5/CSS3**: Semantic markup with mobile-first responsive design
- **Object-Oriented Programming**: Clean class-based architecture
- **Design Patterns**: Factory, Observer, and Module patterns

## Architecture

```
js/
├── app.js              # Main application & game loop
├── config.js           # Configuration & EventEmitter
├── shapes/
│   ├── Shape.js        # Base Shape class (extends PIXI.Graphics)
│   └── ShapeFactory.js # Factory pattern for shape creation
└── managers/
    ├── ShapeManager.js # Physics, lifecycle & memory management
    └── UIManager.js    # HTML UI controls & stats
```

**Key OOP Concepts:**
- **Inheritance**: Shape extends PIXI.Graphics, Managers extend EventEmitter
- **Encapsulation**: Private methods, property encapsulation
- **Polymorphism**: Unified shape interface for different types
- **Factory Pattern**: Centralized shape creation logic
- **Observer Pattern**: Event-driven component communication

## Quick Start

1. **Clone/Download** the project
2. **Run a local server**:
   ```bash
   python -m http.server 8000
   ```
3. **Open** `http://localhost:8000` in your browser

## How to Play

- **Auto-generation**: Shapes fall automatically every second
- **Click canvas**: Spawn shapes at cursor position
- **Click shapes**: Remove individual shapes
- **Use controls**: Adjust generation rate and gravity with +/- buttons
- **Watch stats**: Monitor shape count and total area in top-left

## Performance Features

- **Memory Management**: Automatic cleanup of off-screen shapes
- **Shape Limits**: Max 200 shapes with cleanup at 150
- **Mobile Optimization**: Touch events, retina support, responsive design
- **WebGL Acceleration**: Hardware-accelerated rendering via Pixi.js

---

Built with modern web standards and industry-best practices for maintainable, scalable code. 🎮✨

