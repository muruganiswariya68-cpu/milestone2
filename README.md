# ShopEase — E-Commerce Storefront

A responsive React storefront built with Vite and the free Fake Store API.

## Features
- Product listing fetched from `https://fakestoreapi.com/products`
- Product detail page at `/product/:id`
- Search by product title
- Filter by API-provided category
- Sort by price (low to high / high to low)
- Add products to a shared cart
- Increase, decrease and remove cart items
- Live cart item count and accurate subtotal
- Cart saved in `localStorage`
- Loading, error, empty-cart and 404 states
- Responsive layout for mobile, tablet and desktop

## Tech stack
React, JavaScript, Vite, React Router, Context API, Hooks, plain CSS, Fetch API.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the `ecommerce-storefront` folder in VS Code.
3. Open the VS Code terminal in this folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Deployment
Push the project to a public GitHub repository. Import that repository into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

For a Vercel SPA deployment, add a `vercel.json` file with:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

## Suggested Git commit plan
Make at least 12 meaningful commits as you build and test, for example:
1. Create Vite React project
2. Add global styles and responsive layout
3. Add React Router
4. Create shared navbar
5. Fetch products from Fake Store API
6. Add loading and error states
7. Build reusable product card
8. Add category filter
9. Add product search
10. Add price sorting
11. Add cart context and localStorage
12. Add cart quantity and remove actions
13. Build product details page
14. Add README and deployment configuration

## Screenshots and live URL
After running the project, take desktop and mobile screenshots and add them here. Add your deployed URL after publishing.

## AI usage note
AI assistance was used to help draft the starter project structure, React components, CSS styling, and README. Review, run, customize, and understand the code before submitting. Be prepared to explain the components, hooks, routing, API calls, and cart calculations during your viva.

## Important
The checkout button is a demo only; no payment or real order processing is connected. The Fake Store API provides demo product data. The cart is maintained in browser state and localStorage.
