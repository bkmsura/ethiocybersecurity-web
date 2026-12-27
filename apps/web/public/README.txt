Ethiocybersecurity web preview

This folder contains a portable static build of the dashboard.

To run it on Windows:
1. Extract the archive.
2. Open PowerShell in the extracted dist-preview folder.
3. Run: py -m http.server 8000
4. Visit: http://localhost:8000

The preview uses locally bundled assets and does not require npm or a network
connection for its styling. Features that call an external API require a
configured API server.
