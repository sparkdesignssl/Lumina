/**
 * Lumina - Premium Web Asset & CSS Generator
 * Controller and Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Initial State Definition
    // ----------------------------------------------------
    const state = {
        activeTool: 'glass', // 'glass', 'blob', 'gradient', 'shadow'
        activeFormat: 'css', // 'css', 'tailwind', 'react'
        proUnlocked: localStorage.getItem('lumina_pro_unlocked') === 'true',
        
        // Tool Configurations
        glass: {
            opacity: 0.25,
            blur: 16,
            color: '#ffffff',
            border: 1,
            borderOpacity: 0.15,
            shadow: 20
        },
        blob: {
            edges: 5,
            spiciness: 60,
            fillType: 'gradient', // 'gradient', 'solid'
            colorStart: '#ff007f',
            colorEnd: '#7f00ff',
            colorSolid: '#8b5cf6',
            seed: Math.random()
        },
        gradient: {
            type: 'linear', // 'linear', 'radial'
            angle: 135,
            colorA: '#3b82f6',
            colorB: '#8b5cf6',
            colorC: '#ec4899',
            useC: true
        },
        shadow: {
            opacity: 0.2,
            y: 15,
            blur: 30,
            spread: -5,
            layers: 3,
            color: '#0f172a'
        },
        
        // Editor Variables
        currentBgPattern: 0,
        bgPatterns: ['bg-mesh-1', 'bg-mesh-2', 'bg-mesh-3']
    };

    // Initialize Lucide Icons
    lucide.createIcons();

    // Check Pro Access & Update Header
    updateProStateUI();

    // ----------------------------------------------------
    // 2. DOM Elements Selection
    // ----------------------------------------------------
    const elements = {
        // Nav Links
        navLinks: document.querySelectorAll('.main-nav .nav-link'),
        
        // Modals
        pricingModal: document.getElementById('pricing-modal'),
        stripeModal: document.getElementById('stripe-modal'),
        openPricingBtn: document.getElementById('open-pricing-btn'),
        closePricingBtn: document.getElementById('close-pricing-modal'),
        closeStripeBtn: document.getElementById('close-stripe-modal'),
        checkoutBtn: document.getElementById('checkout-now-btn'),
        stripeForm: document.getElementById('stripe-checkout-form'),
        stripePayBtn: document.getElementById('stripe-pay-btn'),
        stripeSpinner: document.getElementById('stripe-spinner'),
        stripeBtnText: document.getElementById('stripe-btn-text'),
        paywallUnlockBtn: document.getElementById('paywall-unlock-btn'),
        proPaywall: document.getElementById('pro-paywall'),
        
        // Control Groups
        toolTitle: document.getElementById('tool-title'),
        toolDesc: document.getElementById('tool-desc'),
        controlsGlass: document.getElementById('controls-glass'),
        controlsBlob: document.getElementById('controls-blob'),
        controlsGradient: document.getElementById('controls-gradient'),
        controlsShadow: document.getElementById('controls-shadow'),
        
        // Visual Workspace
        canvasWorkspace: document.getElementById('canvas-workspace'),
        previewTarget: document.getElementById('preview-target'),
        targetInnerContent: document.getElementById('target-inner-content'),
        blobSvgContainer: document.getElementById('blob-svg-container'),
        changeBgBtn: document.getElementById('change-bg-btn'),
        
        // Output Window
        outputTabs: document.querySelectorAll('.output-tab'),
        codeOutput: document.getElementById('code-output'),
        copyCodeBtn: document.getElementById('copy-code-btn'),
        copyText: document.getElementById('copy-text'),
        copyIcon: document.getElementById('copy-icon'),
        toast: document.getElementById('toast-notif'),
        
        // Glass Inputs
        glassOpacity: document.getElementById('glass-opacity'),
        glassBlur: document.getElementById('glass-blur'),
        glassColor: document.getElementById('glass-color'),
        glassBorder: document.getElementById('glass-border'),
        glassBorderOpacity: document.getElementById('glass-border-opacity'),
        glassShadow: document.getElementById('glass-shadow'),
        
        // Glass Values labels
        valGlassOpacity: document.getElementById('val-glass-opacity'),
        valGlassBlur: document.getElementById('val-glass-blur'),
        valGlassBorder: document.getElementById('val-glass-border'),
        valGlassBorderOpacity: document.getElementById('val-glass-border-opacity'),
        valGlassShadow: document.getElementById('val-glass-shadow'),
        glassColorHex: document.getElementById('glass-color-hex'),
        
        // Blob Inputs
        blobEdges: document.getElementById('blob-edges'),
        blobSpiciness: document.getElementById('blob-spiciness'),
        blobFillGradient: document.getElementById('blob-fill-gradient'),
        blobFillSolid: document.getElementById('blob-fill-solid'),
        blobColorStart: document.getElementById('blob-color-start'),
        blobColorEnd: document.getElementById('blob-color-end'),
        blobColorSolid: document.getElementById('blob-color-solid'),
        blobColorPair: document.getElementById('blob-color-pair'),
        blobSolidPicker: document.getElementById('blob-solid-picker'),
        randomizeBlobBtn: document.getElementById('randomize-blob-btn'),
        
        // Blob Values labels
        valBlobEdges: document.getElementById('val-blob-edges'),
        valBlobSpiciness: document.getElementById('val-blob-spiciness'),
        
        // Gradient Inputs
        gradLinear: document.getElementById('grad-linear'),
        gradRadial: document.getElementById('grad-radial'),
        gradAngle: document.getElementById('grad-angle'),
        gradColorA: document.getElementById('grad-color-a'),
        gradColorB: document.getElementById('grad-color-b'),
        gradColorC: document.getElementById('grad-color-c'),
        gradUseC: document.getElementById('grad-use-c'),
        gradAngleWrapper: document.getElementById('grad-angle-wrapper'),
        
        // Gradient Values labels
        valGradAngle: document.getElementById('val-grad-angle'),
        gradHexA: document.getElementById('grad-hex-a'),
        gradHexB: document.getElementById('grad-hex-b'),
        gradHexC: document.getElementById('grad-hex-c'),
        
        // Shadow Inputs
        shadowOpacity: document.getElementById('shadow-opacity'),
        shadowY: document.getElementById('shadow-y'),
        shadowBlur: document.getElementById('shadow-blur'),
        shadowSpread: document.getElementById('shadow-spread'),
        shadowLayers: document.getElementById('shadow-layers'),
        shadowColor: document.getElementById('shadow-color'),
        
        // Shadow Values labels
        valShadowOpacity: document.getElementById('val-shadow-opacity'),
        valShadowY: document.getElementById('val-shadow-y'),
        valShadowBlur: document.getElementById('val-shadow-blur'),
        valShadowSpread: document.getElementById('val-shadow-spread'),
        valShadowLayers: document.getElementById('val-shadow-layers'),
        shadowColorHex: document.getElementById('shadow-color-hex')
    };

    // ----------------------------------------------------
    // 3. Navigation & App Modality
    // ----------------------------------------------------
    
    // Switch Tools
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            elements.navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const tool = link.getAttribute('data-tool');
            switchTool(tool);
        });
    });

    function switchTool(tool) {
        state.activeTool = tool;
        
        // Hide all control groups
        elements.controlsGlass.classList.add('hidden');
        elements.controlsBlob.classList.add('hidden');
        elements.controlsGradient.classList.add('hidden');
        elements.controlsShadow.classList.add('hidden');
        
        // Reset preview layouts
        elements.targetInnerContent.classList.remove('hidden');
        elements.blobSvgContainer.classList.add('hidden');
        
        // Reset element base styles
        elements.previewTarget.removeAttribute('style');
        
        if (tool === 'glass') {
            elements.toolTitle.textContent = "Glassmorphism Generator";
            elements.toolDesc.textContent = "Create gorgeous frosted-glass elements with standard CSS backdrop-filter properties.";
            elements.controlsGlass.classList.remove('hidden');
        } else if (tool === 'blob') {
            elements.toolTitle.textContent = "SVG Blob Generator";
            elements.toolDesc.textContent = "Build custom organic shape vectors with unique mathematical bezier curves.";
            elements.controlsBlob.classList.remove('hidden');
            elements.targetInnerContent.classList.add('hidden'); // Hide template content for clean blob display
            elements.blobSvgContainer.classList.remove('hidden');
        } else if (tool === 'gradient') {
            elements.toolTitle.textContent = "CSS Gradient Generator";
            elements.toolDesc.textContent = "Develop rich, dynamic linear and radial backgrounds for cards and overlays.";
            elements.controlsGradient.classList.remove('hidden');
        } else if (tool === 'shadow') {
            elements.toolTitle.textContent = "Soft Shadow Generator";
            elements.toolDesc.textContent = "Layer multiple soft box-shadows to craft beautiful ambient depth patterns.";
            elements.controlsShadow.classList.remove('hidden');
        }
        
        // Trigger live refresh
        renderAsset();
    }

    // Toggle Preview Background Pattern
    elements.changeBgBtn.addEventListener('click', () => {
        elements.canvasWorkspace.classList.remove(...state.bgPatterns);
        state.currentBgPattern = (state.currentBgPattern + 1) % state.bgPatterns.length;
        elements.canvasWorkspace.classList.add(state.bgPatterns[state.currentBgPattern]);
    });

    // Code Format Selection Tabs
    elements.outputTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            elements.outputTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.activeFormat = tab.getAttribute('data-format');
            
            // Check paywall gating
            checkPaywallGate();
            
            renderCodeOutput();
        });
    });

    // Paywall Gate Verification
    function checkPaywallGate() {
        const isProTab = state.activeFormat === 'tailwind' || state.activeFormat === 'react';
        if (isProTab && !state.proUnlocked) {
            elements.proPaywall.classList.remove('hidden');
        } else {
            elements.proPaywall.classList.add('hidden');
        }
    }

    // ----------------------------------------------------
    // 4. Modals and Payments Simulation
    // ----------------------------------------------------
    
    // Open Pricing
    elements.openPricingBtn.addEventListener('click', () => {
        elements.pricingModal.classList.remove('hidden');
    });
    
    elements.paywallUnlockBtn.addEventListener('click', () => {
        elements.pricingModal.classList.remove('hidden');
    });

    // Close Pricing
    elements.closePricingBtn.addEventListener('click', () => {
        elements.pricingModal.classList.add('hidden');
    });

    // Proceed to checkout modal
    elements.checkoutBtn.addEventListener('click', () => {
        elements.pricingModal.classList.add('hidden');
        elements.stripeModal.classList.remove('hidden');
    });

    // Close Stripe
    elements.closeStripeBtn.addEventListener('click', () => {
        elements.stripeModal.classList.add('hidden');
    });

    // Close modals on clicking backdrop
    window.addEventListener('click', (e) => {
        if (e.target === elements.pricingModal) {
            elements.pricingModal.classList.add('hidden');
        }
        if (e.target === elements.stripeModal) {
            elements.stripeModal.classList.add('hidden');
        }
    });

    // Handle payment simulation
    elements.stripeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable checkout interaction & show loader animation
        elements.stripePayBtn.disabled = true;
        elements.stripeSpinner.classList.remove('hidden');
        elements.stripeBtnText.textContent = "Processing Secure Payment...";

        setTimeout(() => {
            // Unlocked State
            state.proUnlocked = true;
            localStorage.setItem('lumina_pro_unlocked', 'true');
            
            // Re-enable interface
            elements.stripePayBtn.disabled = false;
            elements.stripeSpinner.classList.add('hidden');
            elements.stripeBtnText.textContent = "Pay $9.00";
            
            // Close checkout modals
            elements.stripeModal.classList.add('hidden');
            
            // Show toast feedback
            showToast("Welcome to Lumina Pro! Premium formats are now unlocked.");
            
            // Re-render
            updateProStateUI();
            checkPaywallGate();
            renderCodeOutput();
        }, 1800);
    });

    function updateProStateUI() {
        if (state.proUnlocked) {
            elements.openPricingBtn.innerHTML = '<i data-lucide="award"></i> Lumina Pro Active';
            elements.openPricingBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            elements.openPricingBtn.style.borderColor = 'rgba(16, 185, 129, 0.3)';
            elements.openPricingBtn.style.boxShadow = '0 0 15px rgba(16, 185, 129, 0.2)';
            
            // Remove PRO locks on formatting tabs
            document.querySelectorAll('.pro-tag').forEach(tag => tag.remove());
        }
    }

    // Toast Manager
    function showToast(message) {
        elements.toast.querySelector('.toast-msg').textContent = message;
        elements.toast.classList.remove('hidden');
        setTimeout(() => {
            elements.toast.classList.add('hidden');
        }, 4000);
    }

    // ----------------------------------------------------
    // 5. Input Listeners & State Synchronization
    // ----------------------------------------------------
    
    // Color Hex update helper
    function updateHexLabel(inputEl, labelEl) {
        labelEl.textContent = inputEl.value;
    }

    // A. Glass Controls listeners
    elements.glassOpacity.addEventListener('input', (e) => {
        state.glass.opacity = parseFloat(e.target.value);
        elements.valGlassOpacity.textContent = state.glass.opacity;
        renderAsset();
    });
    elements.glassBlur.addEventListener('input', (e) => {
        state.glass.blur = parseInt(e.target.value);
        elements.valGlassBlur.textContent = `${state.glass.blur}px`;
        renderAsset();
    });
    elements.glassColor.addEventListener('input', (e) => {
        state.glass.color = e.target.value;
        updateHexLabel(elements.glassColor, elements.glassColorHex);
        renderAsset();
    });
    elements.glassBorder.addEventListener('input', (e) => {
        state.glass.border = parseFloat(e.target.value);
        elements.valGlassBorder.textContent = `${state.glass.border}px`;
        renderAsset();
    });
    elements.glassBorderOpacity.addEventListener('input', (e) => {
        state.glass.borderOpacity = parseFloat(e.target.value);
        elements.valGlassBorderOpacity.textContent = state.glass.borderOpacity;
        renderAsset();
    });
    elements.glassShadow.addEventListener('input', (e) => {
        state.glass.shadow = parseInt(e.target.value);
        elements.valGlassShadow.textContent = `${state.glass.shadow}px`;
        renderAsset();
    });

    // B. Blob Controls listeners
    elements.blobEdges.addEventListener('input', (e) => {
        state.blob.edges = parseInt(e.target.value);
        elements.valBlobEdges.textContent = state.blob.edges;
        renderAsset();
    });
    elements.blobSpiciness.addEventListener('input', (e) => {
        state.blob.spiciness = parseInt(e.target.value);
        elements.valBlobSpiciness.textContent = `${state.blob.spiciness}%`;
        renderAsset();
    });
    elements.blobFillGradient.addEventListener('click', () => {
        state.blob.fillType = 'gradient';
        elements.blobFillGradient.classList.add('active');
        elements.blobFillSolid.classList.remove('active');
        elements.blobColorPair.classList.remove('hidden');
        elements.blobSolidPicker.classList.add('hidden');
        renderAsset();
    });
    elements.blobFillSolid.addEventListener('click', () => {
        state.blob.fillType = 'solid';
        elements.blobFillSolid.classList.add('active');
        elements.blobFillGradient.classList.remove('active');
        elements.blobColorPair.classList.add('hidden');
        elements.blobSolidPicker.classList.remove('hidden');
        renderAsset();
    });
    elements.blobColorStart.addEventListener('input', (e) => {
        state.blob.colorStart = e.target.value;
        renderAsset();
    });
    elements.blobColorEnd.addEventListener('input', (e) => {
        state.blob.colorEnd = e.target.value;
        renderAsset();
    });
    elements.blobColorSolid.addEventListener('input', (e) => {
        state.blob.colorSolid = e.target.value;
        renderAsset();
    });
    elements.randomizeBlobBtn.addEventListener('click', () => {
        state.blob.seed = Math.random();
        renderAsset();
    });

    // C. Gradient Controls listeners
    elements.gradLinear.addEventListener('click', () => {
        state.gradient.type = 'linear';
        elements.gradLinear.classList.add('active');
        elements.gradRadial.classList.remove('active');
        elements.gradAngleWrapper.classList.remove('hidden');
        renderAsset();
    });
    elements.gradRadial.addEventListener('click', () => {
        state.gradient.type = 'radial';
        elements.gradRadial.classList.add('active');
        elements.gradLinear.classList.remove('active');
        elements.gradAngleWrapper.classList.add('hidden');
        renderAsset();
    });
    elements.gradAngle.addEventListener('input', (e) => {
        state.gradient.angle = parseInt(e.target.value);
        elements.valGradAngle.textContent = `${state.gradient.angle}°`;
        renderAsset();
    });
    elements.gradColorA.addEventListener('input', (e) => {
        state.gradient.colorA = e.target.value;
        updateHexLabel(elements.gradColorA, elements.gradHexA);
        renderAsset();
    });
    elements.gradColorB.addEventListener('input', (e) => {
        state.gradient.colorB = e.target.value;
        updateHexLabel(elements.gradColorB, elements.gradHexB);
        renderAsset();
    });
    elements.gradColorC.addEventListener('input', (e) => {
        state.gradient.colorC = e.target.value;
        updateHexLabel(elements.gradColorC, elements.gradHexC);
        renderAsset();
    });
    elements.gradUseC.addEventListener('change', (e) => {
        state.gradient.useC = e.target.checked;
        if (e.target.checked) {
            elements.gradColorC.disabled = false;
            elements.gradHexC.style.opacity = '1';
        } else {
            elements.gradColorC.disabled = true;
            elements.gradHexC.style.opacity = '0.4';
        }
        renderAsset();
    });

    // D. Soft Shadows listeners
    elements.shadowOpacity.addEventListener('input', (e) => {
        state.shadow.opacity = parseFloat(e.target.value);
        elements.valShadowOpacity.textContent = state.shadow.opacity;
        renderAsset();
    });
    elements.shadowY.addEventListener('input', (e) => {
        state.shadow.y = parseInt(e.target.value);
        elements.valShadowY.textContent = `${state.shadow.y}px`;
        renderAsset();
    });
    elements.shadowBlur.addEventListener('input', (e) => {
        state.shadow.blur = parseInt(e.target.value);
        elements.valShadowBlur.textContent = `${state.shadow.blur}px`;
        renderAsset();
    });
    elements.shadowSpread.addEventListener('input', (e) => {
        state.shadow.spread = parseInt(e.target.value);
        elements.valShadowSpread.textContent = `${state.shadow.spread}px`;
        renderAsset();
    });
    elements.shadowLayers.addEventListener('input', (e) => {
        state.shadow.layers = parseInt(e.target.value);
        elements.valShadowLayers.textContent = `${state.shadow.layers} Layers`;
        renderAsset();
    });
    elements.shadowColor.addEventListener('input', (e) => {
        state.shadow.color = e.target.value;
        updateHexLabel(elements.shadowColor, elements.shadowColorHex);
        renderAsset();
    });

    // ----------------------------------------------------
    // 6. Algorithmic Generators & Rendering
    // ----------------------------------------------------
    
    // Seeded Random helper for deterministic blobs
    function seedRandom(seed) {
        let x = Math.sin(seed++) * 10000;
        return function() {
            x = Math.sin(x) * 10000;
            return x - Math.floor(x);
        };
    }

    // SVG Blob path creation formula
    function generateBlobPath(edges, spiciness, seed) {
        const points = [];
        const center = 130;
        const baseRadius = 75;
        const angleStep = (Math.PI * 2) / edges;
        
        const rand = seedRandom(seed);
        
        for (let i = 0; i < edges; i++) {
            const angle = i * angleStep;
            // Spiciness variance modifier
            const maxVariance = (spiciness / 100) * 35;
            const variance = (rand() - 0.5) * 2 * maxVariance;
            const r = baseRadius + variance;
            const x = center + Math.cos(angle) * r;
            const y = center + Math.sin(angle) * r;
            points.push({ x, y });
        }
        
        // Smooth closed cubic bezier interpolation
        let d = `M ${points[0].x} ${points[0].y}`;
        const n = points.length;
        
        for (let i = 0; i < n; i++) {
            const p0 = points[i];
            const p1 = points[(i + 1) % n];
            const p2 = points[(i + 2) % n];
            const pPrev = points[(i - 1 + n) % n];
            
            // Smoothing tension coefficient
            const tension = 0.22;
            
            // Control points math
            const cp1x = p0.x + (p1.x - pPrev.x) * tension;
            const cp1y = p0.y + (p1.y - pPrev.y) * tension;
            const cp2x = p1.x - (p2.x - p0.x) * tension;
            const cp2y = p1.y - (p2.y - p0.y) * tension;
            
            d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        }
        
        return d + " Z";
    }

    // Color converter helper (Hex -> RGB / RGBA)
    function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 255, g: 255, b: 255 };
    }
    
    function hexToRgba(hex, alpha) {
        const rgb = hexToRgb(hex);
        return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
    }

    // Main Asset Renderer
    function renderAsset() {
        const target = elements.previewTarget;
        
        if (state.activeTool === 'glass') {
            const rgbColor = hexToRgb(state.glass.color);
            const bgColor = `rgba(${rgbColor.r}, ${rgbColor.g}, ${rgbColor.b}, ${state.glass.opacity})`;
            const borderCol = `rgba(255, 255, 255, ${state.glass.borderOpacity})`;
            
            target.style.background = bgColor;
            target.style.backdropFilter = `blur(${state.glass.blur}px)`;
            target.style.webkitBackdropFilter = `blur(${state.glass.blur}px)`;
            target.style.border = `${state.glass.border}px solid ${borderCol}`;
            target.style.boxShadow = `0 10px ${state.glass.shadow}px 0 rgba(0, 0, 0, 0.25)`;
            
        } else if (state.activeTool === 'blob') {
            const pathData = generateBlobPath(state.blob.edges, state.blob.spiciness, state.blob.seed);
            
            // Build the dynamic inline SVG content
            let fillAttr = '';
            let defsHtml = '';
            
            if (state.blob.fillType === 'solid') {
                fillAttr = state.blob.colorSolid;
            } else {
                fillAttr = 'url(#blob-dynamic-grad)';
                defsHtml = `
                    <defs>
                        <linearGradient id="blob-dynamic-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="${state.blob.colorStart}" />
                            <stop offset="100%" stop-color="${state.blob.colorEnd}" />
                        </linearGradient>
                    </defs>
                `;
            }
            
            elements.blobSvgContainer.innerHTML = `
                <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
                    ${defsHtml}
                    <path fill="${fillAttr}" d="${pathData}" />
                </svg>
            `;
            
        } else if (state.activeTool === 'gradient') {
            let gradVal = '';
            const stops = [state.gradient.colorA, state.gradient.colorB];
            if (state.gradient.useC) stops.push(state.gradient.colorC);
            
            if (state.gradient.type === 'linear') {
                gradVal = `linear-gradient(${state.gradient.angle}deg, ${stops.join(', ')})`;
            } else {
                gradVal = `radial-gradient(circle, ${stops.join(', ')})`;
            }
            
            target.style.background = gradVal;
            target.style.border = '1px solid rgba(255, 255, 255, 0.15)';
            target.style.boxShadow = 'var(--shadow-md)';
            
        } else if (state.activeTool === 'shadow') {
            let shadowStyles = [];
            const y = state.shadow.y;
            const blur = state.shadow.blur;
            const spread = state.shadow.spread;
            const opacity = state.shadow.opacity;
            const color = state.shadow.color;
            const layers = state.shadow.layers;
            
            // Layer shadows with math coefficients
            for (let i = 1; i <= layers; i++) {
                const ratio = i / layers;
                const offset = Math.round(y * ratio);
                const b = Math.round(blur * ratio);
                const s = Math.round(spread * ratio);
                const o = (opacity / layers).toFixed(3);
                
                shadowStyles.push(`0px ${offset}px ${b}px ${s}px ${hexToRgba(color, o)}`);
            }
            
            target.style.background = '#1e293b';
            target.style.border = '1px solid rgba(255, 255, 255, 0.05)';
            target.style.boxShadow = shadowStyles.join(', ');
        }
        
        // Update output code text box
        renderCodeOutput();
    }

    // Code Output Formatter
    function renderCodeOutput() {
        let code = '';
        const format = state.activeFormat;
        
        if (state.activeTool === 'glass') {
            const rgbColor = hexToRgb(state.glass.color);
            const bgStr = `rgba(${rgbColor.r}, ${rgbColor.g}, ${rgbColor.b}, ${state.glass.opacity})`;
            const borderStr = `rgba(255, 255, 255, ${state.glass.borderOpacity})`;
            
            if (format === 'css') {
                code = `.glassmorphism-card {\n`;
                code += `  background: ${bgStr};\n`;
                code += `  backdrop-filter: blur(${state.glass.blur}px);\n`;
                code += `  -webkit-backdrop-filter: blur(${state.glass.blur}px);\n`;
                if (state.glass.border > 0) {
                    code += `  border: ${state.glass.border}px solid ${borderStr};\n`;
                }
                if (state.glass.shadow > 0) {
                    code += `  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.25);\n`;
                }
                code += `}`;
            } else if (format === 'tailwind') {
                const borderClass = state.glass.border > 0 ? ` border border-white/[${state.glass.borderOpacity}]` : '';
                const shadowClass = state.glass.shadow > 0 ? ` shadow-[0_8px_32px_0_rgba(0,0,0,0.25)]` : '';
                code = `<!-- Tailwind UI Card -->\n`;
                code += `<div class="bg-[${state.glass.color}]/[${state.glass.opacity}] backdrop-blur-[${state.glass.blur}px]${borderClass}${shadowClass}">\n`;
                code += `  <!-- Card Content -->\n`;
                code += `</div>`;
            } else if (format === 'react') {
                code = `import React from 'react';\n\n`;
                code += `export default function GlassCard({ children }) {\n`;
                code += `  return (\n`;
                code += `    <div style={{\n`;
                code += `      background: "${bgStr}",\n`;
                code += `      backdropFilter: "blur(${state.glass.blur}px)",\n`;
                code += `      WebkitBackdropFilter: "blur(${state.glass.blur}px)",\n`;
                if (state.glass.border > 0) {
                    code += `      border: "${state.glass.border}px solid ${borderStr}",\n`;
                }
                if (state.glass.shadow > 0) {
                    code += `      box-shadow: "0 8px 32px 0 rgba(0, 0, 0, 0.25)",\n`;
                }
                code += `      borderRadius: "14px",\n`;
                code += `      padding: "24px"\n`;
                code += `    }}>\n`;
                code += `      {children}\n`;
                code += `    </div>\n`;
                code += `  );\n`;
                code += `}`;
            }
            
        } else if (state.activeTool === 'blob') {
            const pathData = generateBlobPath(state.blob.edges, state.blob.spiciness, state.blob.seed);
            
            if (format === 'css') {
                code = `/* Standard SVG Inline Code */\n`;
                code += `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">\n`;
                if (state.blob.fillType === 'gradient') {
                    code += `  <defs>\n`;
                    code += `    <linearGradient id="blob-grad" x1="0%" y1="0%" x2="100%" y2="100%">\n`;
                    code += `      <stop offset="0%" stop-color="${state.blob.colorStart}" />\n`;
                    code += `      <stop offset="100%" stop-color="${state.blob.colorEnd}" />\n`;
                    code += `    </linearGradient>\n`;
                    code += `  </defs>\n`;
                    code += `  <path fill="url(#blob-grad)" d="${pathData}" />\n`;
                } else {
                    code += `  <path fill="${state.blob.colorSolid}" d="${pathData}" />\n`;
                }
                code += `</svg>`;
            } else if (format === 'tailwind') {
                code = `<!-- Tailwind SVG Blob -->\n`;
                if (state.blob.fillType === 'gradient') {
                    code += `<svg viewBox="0 0 260 260" class="w-64 h-64 filter drop-shadow-md" xmlns="http://www.w3.org/2000/svg">\n`;
                    code += `  <defs>\n`;
                    code += `    <linearGradient id="tg-grad" x1="0%" y1="0%" x2="100%" y2="100%">\n`;
                    code += `      <stop offset="0%" stop-color="${state.blob.colorStart}" />\n`;
                    code += `      <stop offset="100%" stop-color="${state.blob.colorEnd}" />\n`;
                    code += `    </linearGradient>\n`;
                    code += `  </defs>\n`;
                    code += `  <path fill="url(#tg-grad)" d="${pathData}" />\n`;
                } else {
                    code += `<svg viewBox="0 0 260 260" class="w-64 h-64 fill-[${state.blob.colorSolid}] drop-shadow-md" xmlns="http://www.w3.org/2000/svg">\n`;
                    code += `  <path d="${pathData}" />\n`;
                }
                code += `</svg>`;
            } else if (format === 'react') {
                code = `import React from 'react';\n\n`;
                code += `export default function SVGBlob({ className }) {\n`;
                code += `  return (\n`;
                if (state.blob.fillType === 'gradient') {
                    code += `    <svg viewBox="0 0 260 260" className={className} xmlns="http://www.w3.org/2000/svg">\n`;
                    code += `      <defs>\n`;
                    code += `        <linearGradient id="react-grad" x1="0%" y1="0%" x2="100%" y2="100%">\n`;
                    code += `          <stop offset="0%" stopColor="${state.blob.colorStart}" />\n`;
                    code += `          <stop offset="100%" stopColor="${state.blob.colorEnd}" />\n`;
                    code += `        </linearGradient>\n`;
                    code += `      </defs>\n`;
                    code += `      <path fill="url(#react-grad)" d="${pathData}" />\n`;
                } else {
                    code += `    <svg viewBox="0 0 260 260" className={className} xmlns="http://www.w3.org/2000/svg">\n`;
                    code += `      <path fill="${state.blob.colorSolid}" d="${pathData}" />\n`;
                }
                code += `    </svg>\n`;
                code += `  );\n`;
                code += `}`;
            }
            
        } else if (state.activeTool === 'gradient') {
            const stops = [state.gradient.colorA, state.gradient.colorB];
            if (state.gradient.useC) stops.push(state.gradient.colorC);
            
            let bgStyle = '';
            if (state.gradient.type === 'linear') {
                bgStyle = `linear-gradient(${state.gradient.angle}deg, ${stops.join(', ')})`;
            } else {
                bgStyle = `radial-gradient(circle, ${stops.join(', ')})`;
            }
            
            if (format === 'css') {
                code = `.gradient-bg {\n`;
                code += `  background: ${bgStyle};\n`;
                code += `}`;
            } else if (format === 'tailwind') {
                if (state.gradient.type === 'linear') {
                    // map angle range to tailwind directions (approximate)
                    let dir = 'bg-gradient-to-br';
                    const a = state.gradient.angle;
                    if (a >= 0 && a < 45) dir = 'bg-gradient-to-r';
                    else if (a >= 45 && a < 90) dir = 'bg-gradient-to-tr';
                    else if (a >= 90 && a < 135) dir = 'bg-gradient-to-t';
                    else if (a >= 135 && a < 180) dir = 'bg-gradient-to-tl';
                    else if (a >= 180 && a < 225) dir = 'bg-gradient-to-l';
                    else if (a >= 225 && a < 270) dir = 'bg-gradient-to-bl';
                    else if (a >= 270 && a < 315) dir = 'bg-gradient-to-b';
                    
                    const viaStr = state.gradient.useC ? ` via-[${state.gradient.colorB}] to-[${state.gradient.colorC}]` : ` to-[${state.gradient.colorB}]`;
                    code = `<div class="${dir} from-[${state.gradient.colorA}]${viaStr}">\n`;
                } else {
                    code = `<div class="bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-[${state.gradient.colorA}]`;
                    if (state.gradient.useC) {
                        code += ` via-[${state.gradient.colorB}] to-[${state.gradient.colorC}]`;
                    } else {
                        code += ` to-[${state.gradient.colorB}]`;
                    }
                }
                code += `  <!-- Background container -->\n`;
                code += `</div>`;
            } else if (format === 'react') {
                code = `import React from 'react';\n\n`;
                code += `export default function GradientBackground() {\n`;
                code += `  return (\n`;
                code += `    <div style={{ background: "${bgStyle}", minHeight: "100vh" }} />\n`;
                code += `  );\n`;
                code += `}`;
            }
            
        } else if (state.activeTool === 'shadow') {
            const y = state.shadow.y;
            const blur = state.shadow.blur;
            const spread = state.shadow.spread;
            const opacity = state.shadow.opacity;
            const color = state.shadow.color;
            const layers = state.shadow.layers;
            
            let shadowStrs = [];
            for (let i = 1; i <= layers; i++) {
                const ratio = i / layers;
                const offset = Math.round(y * ratio);
                const b = Math.round(blur * ratio);
                const s = Math.round(spread * ratio);
                const o = (opacity / layers).toFixed(3);
                shadowStrs.push(`0px ${offset}px ${b}px ${s}px ${hexToRgba(color, o)}`);
            }
            
            if (format === 'css') {
                code = `.layered-shadow-card {\n`;
                code += `  box-shadow: ${shadowStrs.join(',\n              ')};\n`;
                code += `}`;
            } else if (format === 'tailwind') {
                // Tailwind custom arbitrary value shadows require replacing spaces with underscores
                const tailwindShadow = shadowStrs.map(s => s.replace(/\s+/g, '_')).join(',_');
                code = `<div class="shadow-[${tailwindShadow}] bg-[#1e293b] rounded-xl p-6">\n`;
                code += `  <!-- Soft depth card -->\n`;
                code += `</div>`;
            } else if (format === 'react') {
                code = `import React from 'react';\n\n`;
                code += `export default function SoftShadowCard({ children }) {\n`;
                code += `  return (\n`;
                code += `    <div style={{\n`;
                code += `      boxShadow: "${shadowStrs.join(', ')}",\n`;
                code += `      background: "#1e293b",\n`;
                code += `      borderRadius: "12px",\n`;
                code += `      padding: "24px"\n`;
                code += `    }}>\n`;
                code += `      {children}\n`;
                code += `    </div>\n`;
                code += `  );\n`;
                code += `}`;
            }
        }
        
        elements.codeOutput.textContent = code;
    }

    // ----------------------------------------------------
    // 7. Clipboard copy logic with success animation
    // ----------------------------------------------------
    elements.copyCodeBtn.addEventListener('click', () => {
        // If copying premium format and not unlocked, intercept and show modal
        const isProTab = state.activeFormat === 'tailwind' || state.activeFormat === 'react';
        if (isProTab && !state.proUnlocked) {
            elements.pricingModal.classList.remove('hidden');
            return;
        }

        const textToCopy = elements.codeOutput.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Success Feedback Micro-animation
            elements.copyIcon.setAttribute('data-lucide', 'circle-check');
            elements.copyIcon.style.color = 'var(--success)';
            elements.copyText.textContent = "Copied!";
            lucide.createIcons();
            
            showToast("Copied to clipboard successfully!");
            
            setTimeout(() => {
                elements.copyIcon.setAttribute('data-lucide', 'copy');
                elements.copyIcon.removeAttribute('style');
                elements.copyText.textContent = "Copy Code";
                lucide.createIcons();
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            showToast("Error! Clipboard access failed.");
        });
    });

    // ----------------------------------------------------
    // 8. Run Initial Render
    // ----------------------------------------------------
    renderAsset();
});
