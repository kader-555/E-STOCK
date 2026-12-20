<div align="center">

<img src="docs/images/home.jpg" alt="E-STOCK home page" width="900">

# E-STOCK

**A full-stack inventory app for managing products, suppliers, clients, orders and warehouses.**

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Material UI](https://img.shields.io/badge/Material_UI-7-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Django](https://img.shields.io/badge/Django-5.2-092E20?logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Django REST Framework](https://img.shields.io/badge/DRF-3.16-A30000)](https://www.django-rest-framework.org/)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)](https://www.python.org/)

</div>

## Overview

E-STOCK gives a business one place to see what it sells, who supplies it and where it is stored. Staff work in a French-language web app, backed by a REST API that also handles carts, orders, invoices, payments and debts.

This repository contains both parts of the project: a **React** web app and a **Django REST** API. It was built at SYSKAT Technologie and is a working prototype.

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [API overview](#api-overview)
- [Current limitations](#current-limitations)

## Features

**In the web app**
- Add products, suppliers and warehouses, each with a photo
- Link every product to its supplier and warehouse, with a stock alert threshold
- Search products, suppliers, clients and warehouses as you type
- Open a detail card for any of these records
- Browse orders with their status and date
- Delete records, with a confirmation step

**In the API**
- Full create, read, update and delete endpoints for 14 resources
- Cart and checkout flow that reserves stock and rejects quantities that aren't available
- PDF invoices
- Client debts, with the unpaid balance kept up to date
- Warehouse usage and low-stock checks
- JWT login and token refresh
- Django admin for every business model

## Screenshots

| Products | Product details |
|:---:|:---:|
| <img src="docs/images/products.jpg" alt="Product list with search and actions" width="430"> | <img src="docs/images/product-detail.jpg" alt="Product card with photo, price and stock" width="430"> |

| New product | Suppliers |
|:---:|:---:|
| <img src="docs/images/add-product.jpg" alt="Form to add a product" width="430"> | <img src="docs/images/suppliers.jpg" alt="Supplier list with contact and delivery details" width="430"> |

| Warehouses | Orders |
|:---:|:---:|
| <img src="docs/images/warehouses.jpg" alt="Warehouse list with capacity and current quantity" width="430"> | <img src="docs/images/orders.jpg" alt="Order list with status and date" width="430"> |

<sub>All products, companies and clients shown are sample data.</sub>

## Architecture

```mermaid
flowchart LR
    staff([Staff]) --> web[React web app<br/>port 3000]
    web -->|REST, JSON| api[Django REST API<br/>port 8000]
    manager([Administrator]) --> admin[Django admin]
    subgraph backend [Backend]
        api --> catalog[Catalog<br/>products, suppliers,<br/>warehouses, stock]
        api --> sales[Sales<br/>clients, carts, orders]
        api --> billing[Billing<br/>invoices, payments,<br/>debts, fees]
    end
    catalog & sales & billing --> db[(SQLite)]
    admin --> db
    catalog --> media[/Uploaded images/]
```

## Repository structure

```text
E-STOCK/
├── BackEnd/
│   ├── Eproject/              # Django project
│   │   ├── Eapp/              # Models, serializers, views and routes
│   │   │   └── authentication/  # Login, registration and permissions
│   │   └── Eproject/          # Settings and URLs
│   ├── requirements.txt
│   └── Procfile               # Gunicorn start command
├── FrontEnd/
│   ├── public/
│   └── src/
│       ├── components/        # Navbar, tables, detail card, search
│       ├── data/              # API helpers
│       └── pages/             # One file per page
└── docs/images/               # README screenshots
```

## Getting started

You need Python 3.12 and Node.js 22.

```bash
git clone https://github.com/kader-555/E-STOCK.git
cd E-STOCK
```

### 1. Start the API

```bash
cd BackEnd
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cd Eproject
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The API runs at `http://127.0.0.1:8000/api/`, and the admin at `http://127.0.0.1:8000/admin/`.

### 2. Start the web app

In a second terminal, from the `E-STOCK` folder:

```bash
cd FrontEnd
npm ci
npm start
```

Open `http://localhost:3000`. The app expects the API on port 8000. Add a supplier and a warehouse first, because each product refers to them.

To show your own contact details in the app, copy `FrontEnd/.env.example` to `FrontEnd/.env.local` and fill it in.

## API overview

Every resource below supports `GET`, `POST`, `PUT`, `PATCH` and `DELETE` under `/api/<resource>/`, with 20 results per page:

| Area | Resources |
|---|---|
| Catalog | `produits`, `fournisseurs`, `entrepots`, `stocks` |
| Sales | `clients`, `paniers`, `commandes`, `lignecommandes` |
| Billing | `factures`, `paiements`, `dettes`, `frais` |
| Other | `admins`, `notifications` |

Some resources have extra actions:

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/clients/<id>/ajouter_au_panier/` | POST | Add a product to the client's cart |
| `/api/clients/<id>/passer_commande/` | POST | Turn the cart into an order |
| `/api/factures/<id>/generer_pdf/` | POST | Download an invoice as a PDF |
| `/api/entrepots/<id>/capacite/` | GET | Percentage of the warehouse in use |
| `/api/stocks/<id>/verifier_stock/` | POST | Check a product against its alert threshold |
| `/api/dettes/<id>/enregistrer_dette/` | POST | Add a debt to the client's unpaid balance |
| `/api/dettes/<id>/payer_dette/` | POST | Mark a debt as paid |
| `/api/auth/login/` | POST | Get access and refresh tokens |
| `/api/auth/refresh/` | POST | Renew the access token |
| `/api/auth/current_user/` | GET | Read the signed-in user |

For example, to add two units of product 1 to a cart:

```bash
curl -X POST http://127.0.0.1:8000/api/clients/1/ajouter_au_panier/ \
  -H "Content-Type: application/json" \
  -d '{"produit_id": 1, "quantite": 2}'
```

## Current limitations

- **Access control:** the API can issue tokens but doesn't require them yet, and the web app has no login page. Run it locally only.
- **Settings:** `DEBUG` is on and the secret key is in the settings file. Change both before any deployment.
- **Editing:** records can be edited through the API and the admin, but the edit button in the web app isn't connected yet.
- **Pages in progress:** dashboard, notifications, profile, admins, debts, profits, fees and settings show a placeholder.
- **Long lists:** each table shows the first 20 records.
- **Registration:** the sign-up endpoints are unfinished. Create an account with `python manage.py createsuperuser`.

## Author

**Mouhamed Abdelkader** · [@kader-555](https://github.com/kader-555)
