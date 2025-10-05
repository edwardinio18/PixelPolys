import { GameConfig } from './config.js';
import { ShapeManager } from './managers/ShapeManager.js';
import { UIManager } from './managers/UIManager.js';

class PixelPolysGame {
    constructor() {
        this.app = null;
        this.shapeManager = null;
        this.uiManager = null;
        this.canvasWrapper = document.getElementById('canvas-wrapper');
        this.isInitialized = false;
        
        this.init();
    }
    
    init() {
        this.createApplication();
        this.setupManagers();
        this.setupInteraction();
        this.setupResizeHandler();
        this.startGameLoop();
        
        this.isInitialized = true;
    }
    
    createApplication() {
        this.app = new PIXI.Application({
            width: this.canvasWrapper.clientWidth,
            height: this.canvasWrapper.clientHeight,
            backgroundColor: GameConfig.CANVAS.BACKGROUND_COLOR,
            antialias: GameConfig.CANVAS.ANTIALIAS,
            resolution: GameConfig.CANVAS.RESOLUTION,
            autoDensity: GameConfig.CANVAS.AUTO_DENSITY,
        });
        
        this.canvasWrapper.appendChild(this.app.view);
        
        this.app.stage.interactive = true;
        this.app.stage.hitArea = new PIXI.Rectangle(
            0, 0, 
            this.app.screen.width, 
            this.app.screen.height
        );
    }
    
    setupManagers() {
        this.shapeManager = new ShapeManager(this.app);
        this.uiManager = new UIManager(this.shapeManager);
    }
    
    setupInteraction() {
        let isPointerDown = false;
        let pointerDownPosition = { x: 0, y: 0 };
        
        this.app.stage.on('pointerdown', (event) => {
            isPointerDown = true;
            pointerDownPosition = {
                x: event.data.global.x,
                y: event.data.global.y
            };
        });
        
        this.app.stage.on('pointerup', (event) => {
            if (!isPointerDown) return;
            
            const pointerUpPosition = {
                x: event.data.global.x,
                y: event.data.global.y
            };
            
            const distance = Math.sqrt(
                Math.pow(pointerUpPosition.x - pointerDownPosition.x, 2) +
                Math.pow(pointerUpPosition.y - pointerDownPosition.y, 2)
            );
            
            if (distance < 5) {
                this.handleCanvasClick(event.data.global.x, event.data.global.y);
            }
            
            isPointerDown = false;
        });
        
        this.app.stage.on('pointerupoutside', () => {
            isPointerDown = false;
        });
        
        this.app.view.style.touchAction = 'none';
    }
    
    handleCanvasClick(x, y) {
        this.shapeManager.handleCanvasClick(x, y);
    }
    
    setupResizeHandler() {
        let resizeTimeout;
        
        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.resize();
            }, 250);
        };
        
        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);
        
        this.resize();
    }
    
    resize() {
        const width = this.canvasWrapper.clientWidth;
        const height = this.canvasWrapper.clientHeight;
        
        if (width > 0 && height > 0) {
            this.app.renderer.resize(width, height);
            
            this.app.stage.hitArea = new PIXI.Rectangle(0, 0, width, height);
            
            if (this.shapeManager) {
                this.shapeManager.resize();
            }
        }
    }
    
    startGameLoop() {
        this.app.ticker.add((delta) => {
            this.update(delta);
        });
    }
    
    update(deltaTime) {
        if (this.shapeManager) {
            this.shapeManager.update(deltaTime);
        }
    }
    
    destroy() {
        if (this.shapeManager) {
            this.shapeManager.destroy();
        }
        
        if (this.uiManager) {
            this.uiManager.destroy();
        }
        
        if (this.app) {
            this.app.destroy(true, { children: true, texture: true, baseTexture: true });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.game = new PixelPolysGame();
});

window.addEventListener('beforeunload', () => {
    if (window.game) {
        window.game.destroy();
    }
});

