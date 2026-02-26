# 🔄 Sistemul de Sincronizare - Rent AutoPark

## Prezentare Generală

Site-ul Rent AutoPark folosește un sistem complet sincronizat bazat pe **Context API + localStorage** pentru a asigura că toate modificările (de la admin sau utilizatori) sunt reflectate imediat pe întreg site-ul.

---

## 🏗️ Arhitectură

### **CarsContext** - Sursa Centrală a Adevărului

Toate datele despre automobile și rezervări sunt gestionate printr-un singur context global: `CarsContext.tsx`

```typescript
// Locație: /src/app/contexts/CarsContext.tsx

export interface Car {
  id: string;
  name: string;
  brand: string;
  // ... alte proprietăți
  status: 'available' | 'rented' | 'maintenance';
}

export interface Booking {
  id: string;
  carId: string;
  userId: string;
  // ... alte proprietăți
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
}
```

---

## 🔄 Fluxuri de Sincronizare

### 1. **Admin Adaugă/Editează/Șterge Automobile**

```
Admin → CarFormModal → useCars().addCar() → 
→ Context actualizează state-ul global →
→ localStorage sincronizare →
→ Toate componentele care folosesc useCars() primesc automat datele actualizate →
→ CarsPage, HomePage, CarDetailPage se actualizează instant
```

**Cod Exemplu:**
```typescript
// În AdminDashboard.tsx
import { useCars } from '../contexts';

const { addCar, updateCar, deleteCar, cars } = useCars();

const handleSaveCar = (carData) => {
  if (mode === 'add') {
    addCar(carData); // ✅ Se sincronizează automat
  } else {
    updateCar(selectedCar.id, carData); // ✅ Se sincronizează automat
  }
};
```

### 2. **Utilizator Face Rezervare**

```
User → BookingModal → completeBooking() →
→ useCars().addBooking() →
→ Booking cu status: 'pending' →
→ Context actualizează state-ul global →
→ localStorage sincronizare →
→ Admin Dashboard primește notificare (via bookings array) →
→ Calendar se actualizează automat
```

**Cod Exemplu:**
```typescript
// În BookingModal/PaymentModal
import { useCars } from '../contexts';
import { useAuth } from '../contexts';

const { addBooking } = useCars();
const { user } = useAuth();

const handleConfirmPayment = () => {
  addBooking({
    carId: car.id,
    carName: car.name,
    carImage: car.imageUrls[0],
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    userPhone: user.phone,
    pickupLocation: bookingData.pickupLocation,
    pickupDate: bookingData.pickupDate,
    returnDate: bookingData.returnDate,
    totalDays: bookingData.totalDays,
    pricePerDay: bookingData.pricePerDay,
    totalPrice: bookingData.totalPrice,
    deposit: car.deposit,
    status: 'pending', // ✅ Va fi aprobată de admin
  });
};
```

### 3. **Admin Aprobă Rezervare**

```
Admin → Dashboard Bookings Tab → 
→ Click "Aprobă" →
→ useCars().approveBooking(bookingId) →
→ Booking status: 'pending' → 'confirmed' →
→ Context actualizează state-ul global →
→ localStorage sincronizare →
→ Calendar blochează automat datele (gri) →
→ Car status devine automat 'rented' dacă data e activă →
→ User Dashboard arată rezervarea ca "Confirmată"
```

**Cod Exemplu:**
```typescript
// În AdminDashboard.tsx
import { useCars } from '../contexts';

const { approveBooking, bookings } = useCars();

const handleApproveBooking = (bookingId: string) => {
  approveBooking(bookingId); // ✅ Status: pending → confirmed
  // Automat: Car status devine 'rented' dacă data e activă
  // Automat: Calendar blochează perioadele rezervate
};
```

### 4. **Calendar Auto-Blocare Date Rezervate**

```
User deschide BookingModal →
→ Calendar component se încarcă →
→ Apelează useCars().getCarBookedDates(carId) →
→ Returnează array cu toate perioadele rezervate (status: confirmed/active) →
→ Calendar afișează datele în gri (disabled) →
→ User nu poate selecta aceste date
```

**Cod Exemplu:**
```typescript
// În Calendar component
import { useCars } from '../contexts';

const { getCarBookedDates, isCarAvailable } = useCars();

const bookedDates = getCarBookedDates(carId);
// Returns: [{ start: '2024-02-10', end: '2024-02-15' }, ...]

const handleDateSelect = (startDate, endDate) => {
  const available = isCarAvailable(carId, startDate, endDate);
  if (!available) {
    alert('Mașina nu este disponibilă în această perioadă');
    return;
  }
  // Continue cu rezervarea...
};
```

### 5. **Status Automobil Auto-Actualizare**

```
Context effect hook monitorizează bookings →
→ Verifică pentru fiecare car dacă există booking activ →
→ Dacă pickupDate <= today <= returnDate && status='active' →
→ Car status devine automat 'rented' →
→ Altfel, car status rămâne 'available' (sau 'maintenance' dacă setat manual) →
→ Toate componentele primesc automat noul status
```

**Cod din CarsContext.tsx:**
```typescript
// Auto-update car status based on active bookings
useEffect(() => {
  const today = new Date().toISOString().split('T')[0];
  
  setCars(prevCars => 
    prevCars.map(car => {
      const activeBooking = bookings.find(
        b => b.carId === car.id && 
        b.status === 'active' && 
        b.pickupDate <= today && 
        b.returnDate >= today
      );
      
      return {
        ...car,
        status: activeBooking ? 'rented' : (car.status === 'maintenance' ? 'maintenance' : 'available')
      };
    })
  );
}, [bookings]); // ✅ Se execută automat la orice schimbare în bookings
```

---

## 📦 Persistență Date (localStorage)

Toate datele sunt salvate automat în **localStorage** pentru a persista între refresh-uri de pagină:

```typescript
// Auto-save to localStorage
useEffect(() => {
  localStorage.setItem('rentautopark_cars', JSON.stringify(cars));
}, [cars]);

useEffect(() => {
  localStorage.setItem('rentautopark_bookings', JSON.stringify(bookings));
}, [bookings]);
```

**Storage Keys:**
- `rentautopark_cars` - Lista completă de automobile
- `rentautopark_bookings` - Lista completă de rezervări

---

## 🔧 Funcții Disponibile în useCars()

### **Automobile:**
- `cars: Car[]` - Lista tuturor automobilelor
- `addCar(car)` - Adaugă automobil nou
- `updateCar(id, updates)` - Actualizează automobil existent
- `deleteCar(id)` - Șterge automobil (doar dacă nu are rezervări active)
- `getCarById(id)` - Găsește automobil după ID

### **Rezervări:**
- `bookings: Booking[]` - Lista tuturor rezervărilor
- `addBooking(booking)` - Creează rezervare nouă (status: pending)
- `updateBooking(id, updates)` - Actualizează rezervare
- `approveBooking(id)` - Aprobă rezervare (status: pending → confirmed)
- `cancelBooking(id)` - Anulează rezervare (status → cancelled)
- `completeBooking(id)` - Marchează rezervare ca finalizată (status → completed)
- `getBookingById(id)` - Găsește rezervare după ID
- `getBookingsByCarId(carId)` - Toate rezervările pentru un automobil
- `getBookingsByUserId(userId)` - Toate rezervările unui utilizator

### **Verificări Disponibilitate:**
- `isCarAvailable(carId, startDate, endDate)` - Verifică dacă mașina e liberă
- `getCarBookedDates(carId)` - Returnează toate perioadele rezervate pentru calendar

---

## ✅ Cazuri de Utilizare

### **Caz 1: Admin adaugă automobil nou**
1. Admin deschide CarFormModal din AdminDashboard
2. Completează formularul și click "Salvează"
3. `addCar()` este apelat
4. Automobil apare instant în:
   - Admin Dashboard (Cars tab)
   - CarsPage (pentru utilizatori)
   - HomePage (dacă e marcat ca featured)
   - Favorites (dacă utilizatorul îl adaugă la favorite)

### **Caz 2: Utilizator rezervă automobil**
1. User selectează mașină → click "Rezervă Acum"
2. Completează BookingModal cu date și perioade
3. Confirmă plata în PaymentModal
4. `addBooking()` creează rezervare cu status: 'pending'
5. Rezervarea apare instant în:
   - Admin Dashboard (Bookings tab) - vede cererea nouă
   - User Dashboard - vede rezervarea ca "În așteptare"

### **Caz 3: Admin aprobă rezervare**
1. Admin merge la Bookings tab în Dashboard
2. Click "Aprobă" pe rezervarea cu status 'pending'
3. `approveBooking()` schimbă status în 'confirmed'
4. Efecte automate:
   - Calendar blochează datele (gri)
   - Dacă data e astăzi sau în trecut, car status → 'rented'
   - User Dashboard arată "Confirmată"
   - User nu mai poate anula singur (doar admin)

### **Caz 4: Utilizator încearcă să rezerve date deja ocupate**
1. User selectează mașină care are deja rezervări
2. Deschide Calendar în BookingModal
3. `getCarBookedDates()` returnează toate perioadele rezervate
4. Calendar afișează acele date în gri (disabled)
5. User nu poate selecta datele blocate
6. Dacă încearcă manual, `isCarAvailable()` returnează false

### **Caz 5: Admin șterge automobil**
1. Admin click "Șterge" pe un automobil
2. `deleteCar()` verifică dacă există rezervări active/confirmate
3. Dacă DA → Eroare: "Cannot delete car with active bookings"
4. Dacă NU → Automobil șters din:
   - Admin Dashboard
   - CarsPage
   - HomePage
   - Favorites (auto-cleanup)

---

## 🔐 Protecții Implementate

1. **Nu se poate șterge automobil cu rezervări active**
   ```typescript
   const hasActiveBookings = bookings.some(
     b => b.carId === id && (b.status === 'active' || b.status === 'confirmed')
   );
   if (hasActiveBookings) {
     throw new Error('Cannot delete car with active bookings');
   }
   ```

2. **Verificare disponibilitate la rezervare**
   ```typescript
   const isAvailable = isCarAvailable(carId, startDate, endDate);
   if (!isAvailable) {
     // Blochează rezervarea
   }
   ```

3. **Status automobil auto-sync cu rezervări active**
   - Effect hook monitorizează constant
   - Actualizează automat status-ul fiecărui automobil

---

## 🎯 Beneficii

✅ **Sincronizare în timp real** - Toate modificările sunt reflectate instant  
✅ **Sursă unică a adevărului** - CarsContext este autoritatea centrală  
✅ **Persistență date** - localStorage păstrează datele între sesiuni  
✅ **Protecții anti-dublă rezervare** - Calendar blocat + verificări  
✅ **Status auto-actualizat** - Mașinile închiritate sunt marcate automat  
✅ **Scalabil** - Ușor de extins cu noi funcționalități  
✅ **Type-safe** - TypeScript asigură integritatea datelor  

---

## 🔮 Viitor: Integrare Backend

Când vei adăuga Supabase/backend, va fi foarte simplu:

```typescript
// În CarsContext.tsx - adaugă sincronizare cu Supabase

const addCar = async (carData) => {
  // 1. Salvează în Supabase
  const { data, error } = await supabase.from('cars').insert(carData);
  
  // 2. Actualizează state-ul local
  if (!error) {
    setCars(prev => [...prev, data]);
  }
};

// Similar pentru toate celelalte operații CRUD
```

---

**Autor:** Rent AutoPark Development Team  
**Data:** Februarie 2024  
**Versiune:** 1.0
