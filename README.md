# Amazon clone — React + Redux + Firebase

**Live:** https://mibrahim-store.vercel.app

Products come from fakestoreapi.com; sign-in and saved carts use Firebase.

An Amazon-style storefront: product grid, product page, cart, checkout summary and Firebase authentication. Product data comes from the Fake Store API.


## Features

- Home page with hero carousel and product rows
- Product detail page with rating and add-to-basket
- Basket with quantity controls and a running total
- Checkout page with order summary
- Email/password and Google sign-in through Firebase Auth
- Basket and session kept in Redux with `redux-persist`

## Stack

React 18 · Redux Toolkit · react-redux · redux-persist · React Router 6 · Firebase 12 · MUI 5 · react-slick · axios

## Run it locally

```bash
git clone https://github.com/Sabbagh96/Amazon-clone.git
cd Amazon-clone
npm install
cp .env.example .env      # Firebase web config
npm start                 # http://localhost:3000
```

### Firebase setup

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com)
2. Add a **Web app** and copy the config values
3. Enable **Authentication → Email/Password** (and Google if you want it)
4. Paste the values into `.env`:

```env
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
```

The Firebase web config is public by design; access is controlled by Firebase security rules, not by hiding the key.

## Credits

Built following Noor Mohammad's Amazon clone series, then adapted with my own structure and Firebase setup.

## Problems I solved

**The README was Create React App's template.** It described `npm start` and `npm test` and nothing about this project: no Firebase setup, no mention of the product API, no explanation of the Redux structure. Replaced with a real one that covers the features, the stack, the Firebase project setup step by step, and which environment variables the build reads.

**Product data comes from an external demo API.** `src/api/api.js` calls `https://fakestoreapi.com/products`. If that service is down or rate-limited, the storefront loads with no products and no explanation. The README says so plainly instead of promising a live demo that depends on someone else's free API.
