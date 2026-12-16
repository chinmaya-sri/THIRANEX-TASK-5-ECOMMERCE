# ShopEase – E-Commerce Product Catalog

ShopEase is a responsive e-commerce product catalog developed using HTML, CSS, and JavaScript. It provides a simple shopping experience where users can explore products, view product details, search by name, filter by category, and manage a shopping cart.

## Features

- Responsive design for desktop and mobile devices.
- Modular JavaScript architecture using ES modules.
- Client-side navigation using hash-based routing.
- Product catalog with six sample products.
- Product search and category filtering.
- Individual product detail pages.
- Add and remove products from the shopping cart.
- Automatic cart count and total price calculation.
- Cart data persistence using Local Storage.
- Lazy loading of product images.
- Minified CSS and JavaScript files for optimized loading.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Browser Local Storage
- Git and GitHub
- Render (Deployment)

## Project Structure

```text
THIRANEX-TASK-5-ECOMMERCE/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── cart.js
│   ├── products.js
│   └── router.js
│
├── dist/
│   ├── app.min.js
│   ├── cart.min.js
│   ├── products.min.js
│   ├── router.min.js
│   └── style.min.css
│
└── images/
```

## Application Modules

- **app.js:** Handles application rendering and user interactions.
- **products.js:** Stores product information.
- **cart.js:** Manages shopping cart operations and Local Storage.
- **router.js:** Handles client-side navigation.
- **style.css:** Contains the application's styling and responsive layout.
- **dist/:** Contains minified CSS and JavaScript files.

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Open `index.html` using Live Server.
5. Explore the products and test the shopping cart.

## Optimization

The application uses minified CSS and JavaScript files stored in the `dist` folder. Product images use lazy loading to help reduce unnecessary image loading.

## Data Storage

The shopping cart uses browser Local Storage to retain cart information after refreshing the page. This is a frontend demonstration and does not use a backend database or payment gateway.

## Deployment

- **GitHub Repository:** https://github.com/chinmaya-sri/THIRANEX-TASK-5-ECOMMERCE
- **Live Website:** https://thiranex-task-5-ecommerce.onrender.com

## Project Information

**Project Name:** ShopEase – E-Commerce Product Catalog

**Internship:** THIRANEX

**Task:** Task 5 – Modular Frontend Application and Deployment

---

Developed as part of the THIRANEX internship project.
