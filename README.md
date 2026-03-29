# Product Inventory Management System

A simple, easy-to-use Full Stack web application built for managing product inventory explicitly designed to meet typical Full Stack Developer assessment requirements.

---

## 🚀 Features Included
- **Add Products**: Forms include Name, Category dropdown, Price, Quantity, and Description.
- **View Products**: Read-only table of all stored inventory.
- **Update Products**: Edit button directly updates specific fields of the product.
- **Delete Products**: Remove unused items with a strict confirmation prompt.
- **Search & Filter**: Search items by name dynamically or drop-down to filter by category.
- **Validation**: Strict browser and database constraints on empty inputs and negative numbers.

## 🛠️ Tech Stack Used
- **Frontend Layer**: React.js with Tailwind CSS
- **Backend API Layer**: Node.js & Express.js
- **Database Model**: MySQL via Sequelize ORM

---

## ⚙️ How to Run This Project on Your Machine

### Step 1: Requirements
You only need two things installed on your computer:
1. **Node.js**: Expected to run the Javascript code environments.
2. **MySQL**: Used to store the product data locally. (Tip: **XAMPP** is the easiest way to launch MySQL if you don't use the standalone client).

### Step 2: Set up Environment Variables
This project requires environment variables (`.env` files) to run securely. We have provided `.env.example` files as a template in both the frontend and backend folders.
1. Go into the `packages/backend` folder and duplicate the file `.env.example`. Rename that duplicate to exactly **`.env`**.
2. Go into the `packages/frontend` folder and duplicate its `.env.example` file. Rename that duplicate to exactly **`.env`**.

### Step 3: Configure Database Credentials
1. Make sure your local MySQL server is **Turned On**.
2. Open the new `packages/backend/.env` file you just created.
3. Locate the password configuration line: `DB_PASSWORD=`
   - If your local MySQL `root` user has a password, enter it here (e.g., `DB_PASSWORD=mySecretPassword`).
   - If you are using XAMPP or don't have a password on your testing database, leave it totally blank!

*(Note: You do **not** need to manually create the database or tables beforehand. The Backend will automatically create the `product_inventory` database and table the second it turns on).*

### Step 4: Install Dependencies & Start the App
Open your terminal in the root folder of this project (`product-inventory`) and install all packages:
```bash
npm install
```

Once installed, simply start the entire full-stack application with one command:
```bash
npm run dev
```

That's it! 
- The **Backend API** will automatically spin up on `http://localhost:5000` and instantly connect to your MySQL to generate your tables.
- The **Frontend App** will immediately boot up securely and show up in your browser at `http://localhost:5173`. 

Now you can add, edit, or delete products live!
