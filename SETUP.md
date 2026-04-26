# TABLÉ — Setup Guide

## Files
- `customer-app.html` — Customer ordering app (open in browser / deploy to Vercel)
- `admin-app.html`    — Admin dashboard

## Firebase is already configured
Project: `system-fb58f` — your existing config is baked in.

## Firestore Collections to create

### `settings` → doc ID: `main`
| Field | Value |
|-------|-------|
| restaurant_name | TABLÉ Fine Dining |
| currency_symbol | EGP |
| tax_rate | 14 |
| service_charge | 10 |
| wifi_name | TABLÉ_Guest |
| wifi_pass | welcome2024 |
| tagline | Crafted with fire. Served with soul. |
| site_url | https://YOUR-DOMAIN.com/customer-app.html |
| instapay_link | (paste your Instapay link here) |
| accent_color | #D4A843 |

### `categories` (add one doc per category)
| Field | Value |
|-------|-------|
| name | Pizza |
| name_ar | بيتزا |
| icon | 🍕 |
| sort_order | 1 |

Repeat for: Burgers🍔 Chicken🍗 Pasta🍝 Wraps🌯 Salads🥗 Sides🍟 Local Dishes🫕 Sandwiches🥙 Drinks🥤 Desserts🍰

### `menu_items` (one doc per item)
| Field | Type | Notes |
|-------|------|-------|
| name | string | English name |
| name_ar | string | Arabic name |
| price | number | in EGP |
| image_url | string | Unsplash URL or upload |
| category_id | string | doc ID of its category |
| available | boolean | true |
| featured | boolean | true for chef's picks |
| is_popular | boolean | |
| is_veg | boolean | |
| spicy_level | number | 0-3 |
| calories | number | |
| prep_time_min | number | |
| description | string | |
| sort_order | number | |

### `tables` (one doc per table)
| Field | Value |
|-------|-------|
| table_number | 1 |
| capacity | 4 |
| active | true |

### `meta` → doc ID: `counters`
| Field | Value |
|-------|-------|
| order_number | 0 |

### Firestore Rules (test mode)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

## Admin Login
- Username: `admin`
- Password: `admin123`

## NFC Tags
Program each chip with:
`https://YOUR-DOMAIN.com/customer-app.html?table=5`

## Deploy (Vercel / GitHub Pages)
Just upload both HTML files — no server needed. Firebase handles everything.
