# Instrukcja Uruchomienia - E-commerce MERN Stack

## Krok 1: Instalacja zależności

### Backend
```bash
npm install
```

### Frontend
```bash
cd client
npm install
cd ..
```

## Krok 2: Konfiguracja MongoDB

### Opcja A: MongoDB lokalnie
1. Zainstaluj MongoDB na swoim komputerze
2. Uruchom MongoDB:
   ```bash
   mongod
   ```

### Opcja B: MongoDB Atlas (Cloud)
1. Utwórz konto na https://www.mongodb.com/cloud/atlas
2. Utwórz nowy cluster
3. Skopiuj connection string

## Krok 3: Konfiguracja zmiennych środowiskowych

Utwórz plik `.env` w głównym katalogu projektu:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=twoj_sekretny_klucz_jwt_tutaj
```

Dla MongoDB Atlas użyj:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
```

## Krok 4: Inicjalizacja danych testowych (opcjonalne)

```bash
npm run seed
```

To doda przykładowe kategorie i produkty do bazy danych.

## Krok 5: Uruchomienie aplikacji

### Opcja A: Uruchomienie osobno (2 terminale)

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

### Opcja B: Uruchomienie razem (1 terminal)

```bash
npm run dev
```

## Krok 6: Dostęp do aplikacji

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## Rozwiązywanie problemów

### Port 3000 zajęty
Zmień port frontendu w `client/package.json`:
```json
"scripts": {
  "start": "PORT=3001 react-scripts start"
}
```

### Port 5000 zajęty
Zmień port w pliku `.env`:
```env
PORT=5001
```

### Błąd połączenia z MongoDB
- Sprawdź czy MongoDB jest uruchomione
- Sprawdź connection string w `.env`
- Sprawdź czy port 27017 jest otwarty

### Błędy instalacji
```bash
# Wyczyść cache i zainstaluj ponownie
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json
npm install
cd client && npm install && cd ..
```

## Struktura projektu

```
ecommerce/
├── client/              # Frontend React
│   ├── public/
│   └── src/
│       ├── components/  # Komponenty React
│       ├── pages/      # Strony aplikacji
│       └── context/    # Context API
├── models/             # Modele MongoDB
├── routes/             # API Routes
├── scripts/            # Skrypty pomocnicze
├── server.js          # Główny plik serwera
└── package.json
```

## Funkcjonalności

✅ Strona główna z kategoriami
✅ Strona kategorii z sidebar
✅ Strona szczegółów produktu
✅ Koszyk zakupów
✅ Logowanie/Rejestracja
✅ Sticky cart bar
✅ Obliczanie rachunku i oszczędności

## Następne kroki

Po uruchomieniu możesz:
1. Zarejestrować nowe konto użytkownika
2. Przeglądać kategorie i produkty
3. Dodawać produkty do koszyka
4. Przejść do checkout (wymaga logowania)

