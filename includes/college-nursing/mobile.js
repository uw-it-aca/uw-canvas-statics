/*jshint esversion: 11 */
////////////////////////////////////////////////////
// DESIGNPLUS MOBILE APP                          //
////////////////////////////////////////////////////
window.DpConfig = window.DpConfig || {};

// Minimal script loader with caching support
(function() {    

    // Function to load script with version
    function loadScript(version) {
        const script = document.createElement('script');
        script.src = `https://designplus.ciditools.com/js/mobile.js?v=${version}`;
        script.crossOrigin = 'anonymous';
        script.async = true;
        script.onerror = () => console.error('DesignPlus: Failed to load main application script');
        
        const firstScript = document.getElementsByTagName('script')[0];
        firstScript.parentNode.insertBefore(script, firstScript);
    }
    
    // Try to fetch version info for cache busting
    fetch(`https://designplus.ciditools.com/js/version.json?t=${Date.now()}`)
        .then(response => response.ok ? response.json() : null)
        .then(versionInfo => {
            const version = (versionInfo && versionInfo.version) ? versionInfo.version : Date.now();
            window.DpConfig.version = version;
            loadScript(version);
        })
        .catch(() => {
            // Fallback to timestamp-based versioning
            const fallbackVersion = Date.now();
            window.DpConfig.version = fallbackVersion;
            loadScript(fallbackVersion);
        });
})();

////////////////////////////////////////////////////
// END DESIGNPLUS MOBILE APP                      //
////////////////////////////////////////////////////
