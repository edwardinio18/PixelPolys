import { EventEmitter } from '../config.js';

export class UIManager extends EventEmitter {
    constructor(shapeManager) {
        super();
        
        this.shapeManager = shapeManager;
        
        this.elements = {
            shapeCount: document.getElementById('shape-count'),
            shapeArea: document.getElementById('shape-area'),
            rateValue: document.getElementById('rate-value'),
            gravityValue: document.getElementById('gravity-value'),
            increaseRate: document.getElementById('increase-rate'),
            decreaseRate: document.getElementById('decrease-rate'),
            increaseGravity: document.getElementById('increase-gravity'),
            decreaseGravity: document.getElementById('decrease-gravity')
        };
        
        this.setupEventListeners();
        this.updateStats();
        this.updateControls();
    }
    
    setupEventListeners() {
        this.elements.increaseRate.addEventListener('click', () => {
            this.shapeManager.increaseGenerationRate();
        });
        
        this.elements.decreaseRate.addEventListener('click', () => {
            this.shapeManager.decreaseGenerationRate();
        });
        
        this.elements.increaseGravity.addEventListener('click', () => {
            this.shapeManager.increaseGravity();
        });
        
        this.elements.decreaseGravity.addEventListener('click', () => {
            this.shapeManager.decreaseGravity();
        });
        
        this.shapeManager.on('shapeAdded', () => this.updateStats());
        this.shapeManager.on('shapeRemoved', () => this.updateStats());
        this.shapeManager.on('gravityChanged', (data) => this.updateGravityDisplay(data.gravity));
        this.shapeManager.on('rateChanged', (data) => this.updateRateDisplay(data.rate));
        
        this.preventMobileScrollOnButtons();
    }
    
    preventMobileScrollOnButtons() {
        Object.values(this.elements).forEach(element => {
            if (element && element.tagName === 'BUTTON') {
                element.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                }, { passive: false });
            }
        });
    }
    
    updateStats() {
        requestAnimationFrame(() => {
            const count = this.shapeManager.getShapeCount();
            const area = this.shapeManager.getTotalSurfaceArea();
            
            if (this.elements.shapeCount) {
                this.elements.shapeCount.textContent = count;
            }
            
            if (this.elements.shapeArea) {
                this.elements.shapeArea.textContent = `${Math.round(area)} px²`;
            }
        });
    }
    
    updateControls() {
        this.updateGravityDisplay(this.shapeManager.gravity);
        this.updateRateDisplay(this.shapeManager.generationRate);
    }
    
    updateGravityDisplay(gravity) {
        if (this.elements.gravityValue) {
            this.elements.gravityValue.textContent = gravity.toFixed(1);
        }
    }
    
    updateRateDisplay(rate) {
        if (this.elements.rateValue) {
            this.elements.rateValue.textContent = `${rate.toFixed(1)}/s`;
        }
    }
    
    destroy() {
        Object.keys(this.elements).forEach(key => {
            const element = this.elements[key];
            if (element && element.tagName === 'BUTTON') {
                element.replaceWith(element.cloneNode(true));
            }
        });
    }
}

