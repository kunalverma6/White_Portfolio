# Extract the zip, then:
cd portfolio-final

npm install
npm run build
# ✓ Should build successfully now

# Deploy
npx wrangler deploy
npx wrangler pages deploy dist --project-name=kunal-portfolio