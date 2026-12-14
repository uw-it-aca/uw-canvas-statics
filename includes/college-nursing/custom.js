/*jslint browser: true, plusplus: true */
/*jshint esversion: 11 */

////////////////////////////////////////////////////
// DESIGNPLUS CONFIG                            //
////////////////////////////////////////////////////

// New
window.DpConfig = window.DpConfig || {
	lms: 'canvas',
    templateCourse: '1973029',
    hideButton: true,
    enableWizard: false,
    hideLti: false,
    extendedCourse: '', // added in sub-account theme
    sharedCourse: '', // added from localStorage
    courseFormats: [],
    canvasRoles: [],
    canvasUsers: [],
    canvasCourseIds: [],
    plugins: [],
    excludedModules: [],
    includedModules: [],
    lang: 'en',
};

// Merge with any extended configurations
if (window.DpExtended) {
    window.DpConfig = {...window.DpConfig, ...window.DpExtended};
}

// Minimal script loader with caching support
(function() {    
    // Determine environment and base URI
    const uriPrefix = (location.href.includes('.beta.')) ? 'beta.' : '';
    const toolsUri = (window.DpConfig.toolsUri) ? window.DpConfig.toolsUri : `https://designplus.${uriPrefix}ciditools.com/`;
    
    // Function to load script with version
    function loadScript(version) {
        const script = document.createElement('script');
        script.src = `${toolsUri}js/controller.js?v=${version}`;
        script.crossOrigin = 'anonymous';
        script.async = true;
        script.onerror = () => console.error('DesignPlus: Failed to load main application script');
        
        const firstScript = document.getElementsByTagName('script')[0];
        firstScript.parentNode.insertBefore(script, firstScript);
    }
    
    // Try to fetch version info for cache busting
    fetch(`${toolsUri}js/version.json?t=${Date.now()}`)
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
// END DESIGNPLUS CONFIG                        //
////////////////////////////////////////////////////
