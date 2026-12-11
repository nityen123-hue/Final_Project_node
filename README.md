


A full-stack **e-commerce web application** built with a **React (Vite)** frontend and a **Node.js / Express / MongoDB** backend. Customers can browse products by category, view catalog and sale items, and an admin page lets you add new products to the database.

---

## Screenshots

![ Screenshots1](screenshots/img1.png) 
![ Screenshots2](screenshots/img2.png) 
![ Screenshots3](screenshots/img4.png) 
![ Screenshots4](screenshots/img5.png) 
![ Screenshots5](screenshots/img6.png) 
![ Screenshots6](screenshots/img7.png) 
![ Screenshots7](screenshots/img8.png) 
![ Screenshots8](screenshots/img9.png)
                



---

## Features

- Responsive storefront with hero slider, categories, deals, sellers, brands and gift sections
- Collection pages by category (clothing, computers, furniture, jewelry, pet supplies, sports and more)
- Product details page
- Catalog page with grid/list view, wishlist and filters
- Sale page and sale product details
- Account page with Sign in / Register forms
- Admin page to add products (name, stock, price, image URL, category) saved to MongoDB
- REST API built with Express and Mongoose

## Tech Stack

**Frontend:** React 19, Vite, React Router DOM 7, Axios, Bootstrap 5, React Icons
**Backend:** Node.js, Express 5, Mongoose (MongoDB), CORS, dotenv, bcryptjs, Nodemon

## Project Structure

```
Final_Project_node/
├── backend/
│   ├── server.js          # Express server, schemas and API routes
│   ├── package.json
│   └── .env               # MONGODB_URI and PORT (do not commit)
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx        # Routes and product data
│       ├── main.jsx
│       ├── component/     # Header, Footer, Herosection, Categories, Deals ...
│       │   └── ui/        # Component CSS files
│       ├── pages/         # Home, Collection, Catalog, Sale, Blog, About, Account ...
│       └── admin/pages/   # Addproduct.jsx
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository

```bash
git clone https://github.com/nityen123-hue/Final_Project_node.git
cd Final_Project_node
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

> The frontend calls the API at `http://localhost:3000`, so keep the backend `PORT` set to `3000`.

## API Endpoints

| Method | Endpoint        | Description                                      |
|--------|-----------------|--------------------------------------------------|
| GET    | `/allcategory`  | Get all categories                               |
| GET    | `/category`     | Seed a sample category ("Sport And Fitness")     |
| POST   | `/addproduct`   | Add a new product                                |
| GET    | `/getproduct`   | Get all products (with category populated)       |

**POST `/addproduct` body**

```json
{
  "productName": "Yoga Mat",
  "stock": 20,
  "price": 25,
  "imgurl": "https://example.com/yoga-mat.jpg",
  "category": "<category _id>"
}
```

## Frontend Routes

| Route                    | Page                      |
|--------------------------|---------------------------|
| `/`                      | Home                      |
| `/collection`            | All collections           |
| `/collection/:category`  | Products of a category    |
| `/product/:id`           | Product details           |
| `/catalog`               | Catalog                   |
| `/catalog/product/:id`   | Catalog product details   |
| `/sale`                  | Sale                      |
| `/sale-product/:id`      | Sale product details      |
| `/blog`                  | Blog                      |
| `/about-us`              | About us                  |
| `/account`               | Login / Register          |
| `/addproduct`            | Admin: add product        |

## Scripts

**Backend:** `npm run dev` - start with Nodemon
**Frontend:** `npm run dev` (dev server), `npm run build` (production build), `npm run preview`, `npm run lint`

 
