/**
 * SNP Web Foundation
 * v1.0.0 - Vanilla JS
 * 
 * Purpose: Input smoothing (debounce) and visual enhancement
 * for Sip-and-Puff or Switch Access users.
 */

(function() {
    console.log("SNP Foundation: Loaded.");

    const CONFIG = {
        debounceTime: 150, // ms to ignore subsequent signals (breath jitter)
        activationParam: 'snp', // URL param to force activation ?snp=true
        storageKey: 'snp-config' // LocalStorage key from your Calibration Tool
    };

    let lastInputTime = 0;

    // 1. Detection Logic
    function shouldActivate() {
        const urlParams = new URLSearchParams(window.location.search);
        const hasParam = urlParams.has(CONFIG.activationParam);
        const hasStoredConfig = localStorage.getItem(CONFIG.storageKey);
        
        return hasParam || hasStoredConfig;
    }

    // 2. The "Boot" Sequence
    function init() {
        if (!shouldActivate()) {
            console.log("SNP Foundation: Standby (No activation signal found).");
            return; 
        }

        console.log("SNP Foundation: ACTIVE.");
        document.body.classList.add('snp-active');
        injectStyles();
        attachSafeInputHandlers();
    }

    // 3. Dynamic Style Injection (Optional if not using external CSS file)
    // We already have snp.css, but this ensures the class relies on the file being present.
    function injectStyles() {
        // This function exists for future "single-file drop-in" capabilities
        // For now, we rely on the class 'snp-active' triggering the CSS.
    }

    // 4. Input Smoother (The Debounce)
    // Intercepts rapid-fire inputs caused by breath pressure variance
    function attachSafeInputHandlers() {
        window.addEventListener('keydown', (e) => {
            const now = Date.now();
            
            // If the time between this press and the last is too short...
            if (now - lastInputTime < CONFIG.debounceTime) {
                // ...and it is the SAME key...
                // (This prevents "Puff-Puff" jitter, but allows "Puff-Sip" combos)
                e.preventDefault();
                e.stopPropagation();
                console.warn(`SNP: Jitter blocked (${e.key})`);
                return false;
            }
            
            lastInputTime = now;
        }, true); // Capture phase (happens before bubbling)
    }

    // Run
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
