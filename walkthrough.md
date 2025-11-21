# Restaurant POS App Walkthrough

This document provides a guide on how to install and use the Restaurant POS App.

## Installation

1.  **Get the App**: Clone this repository into your Frappe Bench `apps` directory.
    ```bash
    cd frappe-bench/apps
    git clone <repo-url> restaurant_pos
    ```

2.  **Install the App**: Install the app on your site.
    ```bash
    bench --site <site-name> install-app restaurant_pos
    ```

3.  **Migrate**: Run migration to create Doctypes.
    ```bash
    bench --site <site-name> migrate
    ```

## Usage

### 1. Setup Data
- Go to **Desk > Restaurant POS**.
- Create **Restaurant Tables** (e.g., Table 1, Table 2).
- Create **Restaurant Menu Items** (e.g., Burger, Pizza, Coke).

### 2. Point of Sale (POS)
- Navigate to `/pos` in your browser (e.g., `http://localhost:8000/pos`).
- **Select a Table**: Click on an available table.
- **Add Items**: Click on menu items to add them to the cart.
- **Place Order**: Click "Place Order". This will create a "Restaurant Order" and a "Kitchen Order Ticket" (KOT).

### 3. Kitchen Display System (KDS)
- Navigate to `/kds` in your browser (e.g., `http://localhost:8000/kds`).
- You will see active KOTs.
- **Update Status**:
    - Click **Start** to move to "Preparing".
    - Click **Ready** when food is cooked.
    - Click **Served** when delivered to the table.

### 4. Reports
- Go to **Desk > Restaurant POS > Reports**.
- View **Daily Sales Report** to see total sales per day.
- View **Item Sales Report** to see popularity of items.

## Technical Details
- **Doctypes**: Defined in `restaurant_pos/doctype`.
- **Frontend**: Vue.js standalone apps in `restaurant_pos/www`.
- **Reports**: Script reports in `restaurant_pos/report`.
