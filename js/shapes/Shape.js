import { GameConfig } from '../config.js';

export class Shape extends PIXI.Graphics {
    constructor(x, y, size, color, shapeType) {
        super();
        
        this.shapeSize = size;
        this.shapeColor = color;
        this.shapeType = shapeType;
        this.velocity = { x: 0, y: GameConfig.PHYSICS.INITIAL_GRAVITY };
        this.isActive = true;
        this.surfaceArea = 0;
        
        this.x = x;
        this.y = y;
        
        this.interactive = true;
        this.buttonMode = true;
        this.cursor = 'pointer';
        
        this._renderShape();
        this.calculateSurfaceArea();
    }
    
    _renderShape() {
        this.clear();
        this.beginFill(this.shapeColor);
        this.lineStyle(2, 0xffffff, 0.3);
    
        switch(this.shapeType.name) {
            case 'triangle':
                this._createRegularPolygon(3);
                break;
            case 'square':
                this._createRegularPolygon(4);
                break;
            case 'pentagon':
                this._createRegularPolygon(5);
                break;
            case 'hexagon':
                this._createRegularPolygon(6);
                break;
            case 'circle':
                this._createCircleShape();
                break;
            case 'ellipse':
                this._createEllipseShape();
                break;
            case 'star':
                this._createStarShape();
                break;
            default:
                this._createIrregularShape();
        }
        
        this.endFill();
        this.visible = true;
        this.alpha = 1.0;
    }
    
    _createRegularPolygon(sides) {
        const points = [];
        const radius = this.shapeSize / 2;
        const angleStep = (Math.PI * 2) / sides;
        const startAngle = sides === 4 ? Math.PI / 4 : -Math.PI / 2;
        
        for (let i = 0; i < sides; i++) {
            const angle = startAngle + i * angleStep;
            points.push(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius
            );
        }
        
        super.drawPolygon(points);
    }
    
    _createCircleShape() {
        const radius = this.shapeSize / 2;
        super.drawCircle(0, 0, radius);
    }
    
    _createEllipseShape() {
        const radiusX = this.shapeSize / 2;
        const radiusY = this.shapeSize / 3;
        super.drawEllipse(0, 0, radiusX, radiusY);
    }
    
    _createStarShape() {
        const points = [];
        const outerRadius = this.shapeSize / 2;
        const innerRadius = this.shapeSize / 4;
        const spikes = 5;
        const step = Math.PI / spikes;
        
        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = i * step - Math.PI / 2;
            points.push(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius
            );
        }
        
        super.drawPolygon(points);
    }
    
    _createIrregularShape() {
        const points = [];
        const numPoints = Math.floor(Math.random() * 5) + 5;
        const baseRadius = this.shapeSize / 2;
        
        for (let i = 0; i < numPoints; i++) {
            const angle = (Math.PI * 2 * i) / numPoints;
            const radiusVariation = 0.5 + Math.random() * 0.5;
            const radius = baseRadius * radiusVariation;
            points.push(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius
            );
        }
        
        super.drawPolygon(points);
    }
    
    calculateSurfaceArea() {
        const size = this.shapeSize;
        const halfSize = size / 2;
        
        switch(this.shapeType.name) {
            case 'triangle':
                this.surfaceArea = (Math.sqrt(3) / 4) * size * size;
                break;
            case 'square':
                this.surfaceArea = (size / Math.sqrt(2)) * (size / Math.sqrt(2));
                break;
            case 'pentagon':
                this.surfaceArea = (5 * halfSize * halfSize * Math.tan(Math.PI / 5)) / 2;
                break;
            case 'hexagon':
                this.surfaceArea = (3 * Math.sqrt(3) * halfSize * halfSize) / 2;
                break;
            case 'circle':
                this.surfaceArea = Math.PI * halfSize * halfSize;
                break;
            case 'ellipse':
                const radiusX = halfSize;
                const radiusY = size / 3;
                this.surfaceArea = Math.PI * radiusX * radiusY;
                break;
            case 'star':
                this.surfaceArea = halfSize * halfSize * 2.5;
                break;
            default:
                this.surfaceArea = size * size * 0.7;
        }
    }
    
    update(deltaTime = 1) {
        if (!this.isActive) return;
        
        this.y += this.velocity.y * deltaTime;
        this.x += this.velocity.x * deltaTime;
        
        this.rotation += 0.02 * deltaTime;
    }
    
    setGravity(gravity) {
        this.velocity.y = gravity;
    }
    
    getSurfaceArea() {
        return this.surfaceArea;
    }
    
    destroy(options) {
        this.isActive = false;
        this.interactive = false;
        super.destroy(options);
    }
}

