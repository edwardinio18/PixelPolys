export const GameConfig = {
    CANVAS: {
        BACKGROUND_COLOR: 0x0a0e27,
        ANTIALIAS: true,
        RESOLUTION: window.devicePixelRatio || 1,
        AUTO_DENSITY: true,
    },
    
    SHAPES: {
        MIN_SIZE: 30,
        MAX_SIZE: 60,
        INITIAL_Y_OFFSET: -100,
        TYPES: [
            { name: 'triangle' },
            { name: 'square' },
            { name: 'pentagon' },
            { name: 'hexagon' },
            { name: 'circle' },
            { name: 'ellipse' },
            { name: 'star' }
        ],
        COLORS: [
            0xFF6B6B, 0x4ECDC4, 0x45B7D1, 0xFFA07A,
            0x98D8C8, 0xF7DC6F, 0xBB8FCE, 0x85C1E2,
            0xF8B739, 0x52B788, 0xE63946, 0x06FFA5,
            0xFF006E, 0x8338EC, 0x3A86FF, 0xFB5607
        ]
    },
    
    PHYSICS: {
        INITIAL_GRAVITY: 2.0,
        MIN_GRAVITY: 0.5,
        MAX_GRAVITY: 10.0,
        GRAVITY_STEP: 0.5,
    },
    
    GENERATION: {
        MIN_RATE: 0.1,
        MAX_RATE: 5.0,
        RATE_STEP: 0.1,
    },
    
    PERFORMANCE: {
        MAX_SHAPES: 200,
        CLEANUP_THRESHOLD: 150,
    }
};

export class EventEmitter {
    constructor() {
        this.events = {};
    }
    
    on(event, listener) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }
    
    emit(event, data) {
        if (!this.events[event]) return;
        this.events[event].forEach(listener => listener(data));
    }
}

