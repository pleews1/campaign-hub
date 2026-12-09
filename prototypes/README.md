# Prototypes

Lane 1 builds clickable prototypes here, one folder each, for example `prototypes/campaign-preview/`.

Each prototype is plain HTML, CSS and JavaScript, and keeps everything it needs in its own folder. Copy `app/campaign-hub-data.js` into the prototype's folder and load it with
`<script src="campaign-hub-data.js"></script>`. To reuse the app's logic, copy `app/segments.js` too.

Never load files from another folder (`../`): the GitHub Copilot app's integrated browser only opens files in the page's own folder. A prototype built this way also opens by double-clicking `index.html`. If the sample data changes, copy it again.
