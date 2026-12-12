<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/101dd191-229c-4e19-a051-346d2cdc4465

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

To use the Google Maps Embed API in the location section, set
`VITE_GOOGLE_MAPS_API_KEY` in `.env.local`. Without this key, the section uses
Google Maps' standard embedded search map.
