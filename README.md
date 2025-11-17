# E-commerce Mobile App - MERN Stack

Aplikacja sklepu internetowego zbudowana w technologii MERN Stack (MongoDB, Express, React, Node.js), inspirowana aplikacją Blinkit.

## Funkcjonalności

- 🏠 Strona główna z kategoriami produktów
- 📱 Strona kategorii z sidebar i listą produktów
- 🛍️ Strona szczegółów produktu z wyborem jednostki
- 🛒 Koszyk zakupów z obliczaniem rachunku
- 👤 Logowanie i rejestracja użytkowników
- 📊 Sticky cart bar na dole ekranu
- 💰 Obliczanie oszczędności i opłat

## Technologie

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs

### Frontend
- React 18
- React Router DOM
- Axios
- React Icons
- CSS3

## Instalacja

### Wymagania
- Node.js (v14 lub wyższa)
- MongoDB (lokalnie lub MongoDB Atlas)
- npm lub yarn

### Kroki instalacji

1. **Sklonuj repozytorium**
```bash
git clone <repository-url>
cd ecommerce
```

2. **Zainstaluj zależności backendu**
```bash
npm install
```

3. **Zainstaluj zależności frontendu**
```bash
cd client
npm install
cd ..
```

4. **Skonfiguruj zmienne środowiskowe**
Utwórz plik `.env` w głównym katalogu:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
```

5. **Uruchom MongoDB**
Upewnij się, że MongoDB jest uruchomione lokalnie lub użyj MongoDB Atlas.

6. **Uruchom aplikację**

W jednym terminalu (backend):
```bash
npm run server
```

W drugim terminalu (frontend):
```bash
npm run client
```

Lub użyj jednego polecenia (wymaga `concurrently`):
```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Struktura projektu

```
ecommerce/
├── client/                 # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/     # Komponenty React
│   │   ├── pages/         # Strony aplikacji
│   │   ├── context/       # Context API
│   │   └── App.js
│   └── package.json
├── models/                 # Modele MongoDB
│   ├── Product.js
│   ├── Category.js
│   └── User.js
├── routes/                 # Routes Express
│   ├── products.js
│   ├── categories.js
│   ├── auth.js
│   └── cart.js
├── server.js              # Główny plik serwera
├── .env                   # Zmienne środowiskowe
└── package.json
```

## API Endpoints

### Produkty
- `GET /api/products` - Pobierz wszystkie produkty
- `GET /api/products/:id` - Pobierz pojedynczy produkt
- `POST /api/products` - Utwórz produkt (admin)

### Kategorie
- `GET /api/categories` - Pobierz wszystkie kategorie
- `GET /api/categories/:slug` - Pobierz pojedynczą kategorię
- `POST /api/categories` - Utwórz kategorię (admin)

### Autoryzacja
- `POST /api/auth/register` - Rejestracja
- `POST /api/auth/login` - Logowanie

### Koszyk
- `GET /api/cart/:userId` - Pobierz koszyk
- `POST /api/cart/:userId` - Dodaj do koszyka
- `PUT /api/cart/:userId/:itemId` - Aktualizuj pozycję
- `DELETE /api/cart/:userId/:itemId` - Usuń z koszyka

## Dodawanie danych testowych

Możesz użyć MongoDB Compass lub narzędzi CLI do dodania przykładowych danych:

### Przykładowa kategoria:
```json
{
  "name": "Vegetables & Fruits",
  "slug": "vegetables-fruits",
  "image": "https://via.placeholder.com/100",
  "icon": "https://via.placeholder.com/40",
  "isActive": true
}
```

### Przykładowy produkt:
```json
{
  "name": "Amul Taaza Toned Milk",
  "categoryName": "vegetables-fruits",
  "images": ["https://via.placeholder.com/300"],
  "units": [
    {
      "unit": "500 ml",
      "price": 29,
      "originalPrice": 35,
      "inStock": true
    },
    {
      "unit": "1 ltr",
      "price": 57,
      "originalPrice": 65,
      "inStock": true
    }
  ],
  "rating": 4.5,
  "reviewCount": 529000,
  "deliveryTime": "8 MINS",
  "isVegetarian": true,
  "brand": "Amul"
}
```

## Uwagi

- Aplikacja jest zoptymalizowana pod urządzenia mobilne
- Wersja desktop będzie dodana w późniejszym etapie
- Upewnij się, że MongoDB jest uruchomione przed startem aplikacji
- Dla produkcji zmień `JWT_SECRET` na bezpieczny klucz

## Licencja

MIT

