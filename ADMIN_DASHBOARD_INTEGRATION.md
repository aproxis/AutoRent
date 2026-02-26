# 🔧 AdminDashboard - Ghid de Integrare CarsContext

## 📍 Locație
`/src/app/pages/AdminDashboard.tsx`

---

## 🎯 Obiectiv

Conectarea AdminDashboard la **CarsContext** pentru:
1. ✅ CRUD complet pe automobile (Create, Read, Update, Delete)
2. ✅ Gestionare rezervări (View, Approve, Cancel, Complete)
3. ✅ Sincronizare automată cu tot site-ul

---

## 📦 Import Necesar

La începutul fișierului, adaugă:

```typescript
import { useCars } from '../contexts/CarsContext';
import type { Car, Booking } from '../contexts/CarsContext';
```

---

## 🔄 Înlocuire Date Mock cu Date Reale

### **Înainte (Mock Data):**
```typescript
const [cars, setCars] = useState([/* mock data */]);
const [bookings, setBookings] = useState([/* mock data */]);
```

### **După (Live Data din Context):**
```typescript
const { 
  cars,                    // Lista completă de mașini
  bookings,                // Lista completă de rezervări
  addCar,                  // Adaugă mașină nouă
  updateCar,               // Modifică mașină existentă
  deleteCar,               // Șterge mașină
  approveBooking,          // Aprobă rezervare (pending → confirmed)
  cancelBooking,           // Anulează rezervare
  completeBooking,         // Finalizează rezervare (active → completed)
  getCarBookedDates,       // Perioadele rezervate pentru calendar
} = useCars();
```

---

## 🚗 Secțiunea AUTOMOBILE (Cars Tab)

### **1. Afișare Liste Mașini**

```typescript
// În funcția de render, în Cars tab:
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {cars
    .filter(car => {
      // Filtrare după search query
      const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filtrare după status
      if (carsFilter === 'available') return car.status === 'available' && matchesSearch;
      if (carsFilter === 'rented') return car.status === 'rented' && matchesSearch;
      if (carsFilter === 'maintenance') return car.status === 'maintenance' && matchesSearch;
      
      return matchesSearch; // 'all'
    })
    .map(car => (
      <CarCard
        key={car.id}
        car={car}
        onEdit={() => handleEditCar(car)}
        onDelete={() => handleDeleteCar(car.id)}
        onViewDetails={() => handleViewCarDetails(car)}
      />
    ))}
</div>
```

### **2. Adaugare Mașină Nouă**

```typescript
const handleAddCar = (carFormData: Omit<Car, 'id' | 'status'>) => {
  try {
    addCar(carFormData);
    
    // Închide modalul
    setAddCarModalOpen(false);
    
    // Notificare success
    showSuccessNotification('Mașină adăugată cu succes!');
    
    // ✅ Mașina apare IMEDIAT pe:
    //    - CarsPage
    //    - HomePage (dacă featured: true)
    //    - AdminDashboard Cars tab
    
  } catch (error) {
    showErrorNotification('Eroare la adăugarea mașinii');
  }
};
```

**În JSX - Buton Adaugă:**
```tsx
<Button 
  onClick={() => setAddCarModalOpen(true)}
  className="bg-[#FE5001] hover:bg-[#E54801]"
>
  <Plus className="w-5 h-5 mr-2" />
  Adaugă Mașină
</Button>

{/* Modal */}
<CarFormModal
  isOpen={addCarModalOpen}
  onClose={() => setAddCarModalOpen(false)}
  onSave={handleAddCar}
  mode="add"
/>
```

### **3. Editare Mașină**

```typescript
const [selectedCar, setSelectedCar] = useState<Car | null>(null);

const handleEditCar = (car: Car) => {
  setSelectedCar(car);
  setEditCarModalOpen(true);
};

const handleSaveEditedCar = (carId: string, updates: Partial<Car>) => {
  try {
    updateCar(carId, updates);
    
    // Închide modalul
    setEditCarModalOpen(false);
    setSelectedCar(null);
    
    // Notificare
    showSuccessNotification('Mașină actualizată!');
    
    // ✅ Modificările apar IMEDIAT pe tot site-ul
    
  } catch (error) {
    showErrorNotification('Eroare la actualizare');
  }
};
```

**În JSX:**
```tsx
<CarFormModal
  isOpen={editCarModalOpen}
  onClose={() => {
    setEditCarModalOpen(false);
    setSelectedCar(null);
  }}
  onSave={(updates) => handleSaveEditedCar(selectedCar.id, updates)}
  mode="edit"
  initialData={selectedCar}
/>
```

### **4. Ștergere Mașină (cu Protecție)**

```typescript
const handleDeleteCar = (carId: string) => {
  // Confirmă ștergerea
  const confirmed = window.confirm(
    'Sigur vrei să ștergi această mașină? Acțiunea nu poate fi anulată.'
  );
  
  if (!confirmed) return;
  
  try {
    deleteCar(carId);
    
    showSuccessNotification('Mașină ștearsă cu succes!');
    
    // ✅ Mașina dispare IMEDIAT de pe tot site-ul
    
  } catch (error) {
    // Eroare: mașina are rezervări active
    showErrorNotification(
      'Nu se poate șterge! Mașina are rezervări active sau confirmate.'
    );
  }
};
```

### **5. Schimbare Status Mașină (Mentenanță)**

```typescript
const handleSetMaintenance = (carId: string, inMaintenance: boolean) => {
  updateCar(carId, { 
    status: inMaintenance ? 'maintenance' : 'available' 
  });
  
  showSuccessNotification(
    inMaintenance 
      ? 'Mașină pusă în mentenanță' 
      : 'Mașină disponibilă din nou'
  );
};
```

**În JSX - Toggle Mentenanță:**
```tsx
<button
  onClick={() => handleSetMaintenance(car.id, car.status !== 'maintenance')}
  className={`px-4 py-2 rounded ${
    car.status === 'maintenance' 
      ? 'bg-green-600 hover:bg-green-700' 
      : 'bg-yellow-600 hover:bg-yellow-700'
  } text-white`}
>
  {car.status === 'maintenance' ? 'Scoate din Mentenanță' : 'Pune în Mentenanță'}
</button>
```

---

## 📅 Secțiunea REZERVĂRI (Bookings Tab)

### **1. Afișare Rezervări (Tabs: Toate / Pending / Confirmed / Active / Completed)**

```typescript
const [bookingsFilter, setBookingsFilter] = useState<'all' | 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled'>('all');

// Filtrare rezervări
const filteredBookings = bookings.filter(booking => {
  if (bookingsFilter === 'all') return true;
  return booking.status === bookingsFilter;
});

// Statistici
const pendingCount = bookings.filter(b => b.status === 'pending').length;
const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
const activeCount = bookings.filter(b => b.status === 'active').length;
```

**În JSX - Tabs:**
```tsx
<div className="flex gap-2 mb-6 overflow-x-auto">
  {[
    { value: 'all', label: 'Toate', count: bookings.length },
    { value: 'pending', label: 'În Așteptare', count: pendingCount },
    { value: 'confirmed', label: 'Confirmate', count: confirmedCount },
    { value: 'active', label: 'Active', count: activeCount },
    { value: 'completed', label: 'Finalizate', count: completedCount },
  ].map(tab => (
    <button
      key={tab.value}
      onClick={() => setBookingsFilter(tab.value)}
      className={`px-4 py-2 rounded-lg ${
        bookingsFilter === tab.value
          ? 'bg-[#FE5001] text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {tab.label}
      <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-sm">
        {tab.count}
      </span>
    </button>
  ))}
</div>
```

### **2. Card Rezervare cu Acțiuni**

```tsx
{filteredBookings.map(booking => (
  <div key={booking.id} className="bg-white p-6 rounded-xl shadow-md">
    {/* Header */}
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="font-bold text-lg">{booking.carName}</h3>
        <p className="text-gray-600">{booking.userName}</p>
        <p className="text-sm text-gray-500">{booking.userEmail} • {booking.userPhone}</p>
      </div>
      
      {/* Status Badge */}
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
        booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
        booking.status === 'active' ? 'bg-green-100 text-green-800' :
        booking.status === 'completed' ? 'bg-gray-100 text-gray-800' :
        'bg-red-100 text-red-800'
      }`}>
        {booking.status === 'pending' && 'În Așteptare'}
        {booking.status === 'confirmed' && 'Confirmată'}
        {booking.status === 'active' && 'Activă'}
        {booking.status === 'completed' && 'Finalizată'}
        {booking.status === 'cancelled' && 'Anulată'}
      </span>
    </div>

    {/* Detalii */}
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div>
        <p className="text-sm text-gray-600">Preluare</p>
        <p className="font-medium">{booking.pickupDate} • {booking.pickupLocation}</p>
      </div>
      <div>
        <p className="text-sm text-gray-600">Returnare</p>
        <p className="font-medium">{booking.returnDate}</p>
      </div>
      <div>
        <p className="text-sm text-gray-600">Durată</p>
        <p className="font-medium">{booking.totalDays} zile</p>
      </div>
      <div>
        <p className="text-sm text-gray-600">Total</p>
        <p className="font-medium text-[#FE5001]">€{booking.totalPrice}</p>
      </div>
    </div>

    {/* Acțiuni (în funcție de status) */}
    <div className="flex gap-2">
      {booking.status === 'pending' && (
        <>
          <Button
            onClick={() => handleApproveBooking(booking.id)}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <Check className="w-4 h-4 mr-2" />
            Aprobă
          </Button>
          <Button
            onClick={() => handleCancelBooking(booking.id)}
            variant="destructive"
            className="flex-1"
          >
            <X className="w-4 h-4 mr-2" />
            Refuză
          </Button>
        </>
      )}
      
      {booking.status === 'confirmed' && (
        <>
          <Button
            onClick={() => handleStartBooking(booking.id)}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            Activează Rezervare
          </Button>
          <Button
            onClick={() => handleCancelBooking(booking.id)}
            variant="outline"
          >
            Anulează
          </Button>
        </>
      )}
      
      {booking.status === 'active' && (
        <Button
          onClick={() => handleCompleteBooking(booking.id)}
          className="flex-1 bg-[#FE5001] hover:bg-[#E54801]"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Finalizează Rezervare
        </Button>
      )}
    </div>
  </div>
))}
```

### **3. Aprobare Rezervare**

```typescript
const handleApproveBooking = (bookingId: string) => {
  try {
    approveBooking(bookingId);
    
    showSuccessNotification('Rezervare aprobată!');
    
    // ✅ EFECTE AUTOMATE:
    // 1. Booking status: pending → confirmed
    // 2. Calendar blochează datele (gri)
    // 3. User vede "Confirmată" în UserDashboard
    // 4. Se trimite email/notificare utilizatorului (optional - implementare viitoare)
    
  } catch (error) {
    showErrorNotification('Eroare la aprobare');
  }
};
```

### **4. Anulare Rezervare**

```typescript
const handleCancelBooking = (bookingId: string) => {
  const confirmed = window.confirm(
    'Sigur vrei să anulezi această rezervare?'
  );
  
  if (!confirmed) return;
  
  try {
    cancelBooking(bookingId);
    
    showSuccessNotification('Rezervare anulată');
    
    // ✅ EFECTE AUTOMATE:
    // 1. Booking status → cancelled
    // 2. Calendar deblochează datele (disponibile din nou)
    // 3. User vede "Anulată" în UserDashboard
    
  } catch (error) {
    showErrorNotification('Eroare la anulare');
  }
};
```

### **5. Activare Rezervare (confirmed → active)**

```typescript
const handleStartBooking = (bookingId: string) => {
  // Când clientul ridică efectiv mașina
  try {
    updateBooking(bookingId, { status: 'active' });
    
    showSuccessNotification('Rezervare activată - client a ridicat mașina');
    
    // ✅ EFECTE AUTOMATE:
    // 1. Booking status: confirmed → active
    // 2. Car status devine 'rented' (dacă data e astăzi)
    
  } catch (error) {
    showErrorNotification('Eroare');
  }
};
```

### **6. Finalizare Rezervare (active → completed)**

```typescript
const handleCompleteBooking = (bookingId: string) => {
  // Când clientul returnează mașina
  try {
    completeBooking(bookingId);
    
    showSuccessNotification('Rezervare finalizată - mașină returnată');
    
    // ✅ EFECTE AUTOMATE:
    // 1. Booking status: active → completed
    // 2. Car status devine 'available' (dacă nu e în maintenance)
    // 3. Mașina devine disponibilă pentru noi rezervări
    
  } catch (error) {
    showErrorNotification('Eroare');
  }
};
```

---

## 📊 Dashboard Statistics (Overview Tab)

```typescript
// Calculează statistici din date reale
const stats = {
  totalCars: cars.length,
  availableCars: cars.filter(c => c.status === 'available').length,
  rentedCars: cars.filter(c => c.status === 'rented').length,
  maintenanceCars: cars.filter(c => c.status === 'maintenance').length,
  
  totalBookings: bookings.length,
  pendingBookings: bookings.filter(b => b.status === 'pending').length,
  confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
  activeBookings: bookings.filter(b => b.status === 'active').length,
  
  // Venit total (doar completed bookings)
  totalRevenue: bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + b.totalPrice, 0),
  
  // Venit așteptat (confirmed + active)
  expectedRevenue: bookings
    .filter(b => b.status === 'confirmed' || b.status === 'active')
    .reduce((sum, b) => sum + b.totalPrice, 0),
};
```

**În JSX - Stats Cards:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  <StatCard
    icon={Car}
    title="Total Automobile"
    value={stats.totalCars}
    subtitle={`${stats.availableCars} disponibile`}
    color="blue"
  />
  
  <StatCard
    icon={Calendar}
    title="Rezervări Active"
    value={stats.activeBookings}
    subtitle={`${stats.pendingBookings} în așteptare`}
    color="green"
  />
  
  <StatCard
    icon={DollarSign}
    title="Venit Total"
    value={`€${stats.totalRevenue}`}
    subtitle={`+€${stats.expectedRevenue} așteptat`}
    color="orange"
  />
  
  <StatCard
    icon={Users}
    title="Clienți Unici"
    value={new Set(bookings.map(b => b.userId)).size}
    subtitle="Total utilizatori"
    color="purple"
  />
</div>
```

---

## 🔔 Notificări / Alertă Rezervări Noi

```typescript
// În useEffect, monitorizează pending bookings
useEffect(() => {
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  
  if (pendingCount > 0) {
    // Afișează badge/notificare în header
    document.title = `(${pendingCount}) Admin - Rent AutoPark`;
    
    // Sau afișează toast notification
    // showInfo(`Ai ${pendingCount} rezervări noi în așteptare`);
  } else {
    document.title = 'Admin - Rent AutoPark';
  }
}, [bookings]);
```

---

## ✅ Checklist Implementare AdminDashboard

### **Cars Tab:**
- [ ] Afișează `cars` din `useCars()`
- [ ] Buton "Adaugă Mașină" → `addCar()`
- [ ] Buton "Editează" pe fiecare mașină → `updateCar()`
- [ ] Buton "Șterge" → `deleteCar()` (cu protecție)
- [ ] Toggle "Mentenanță" → `updateCar(id, { status })`
- [ ] Filtrare: All / Available / Rented / Maintenance
- [ ] Search bar funcțional

### **Bookings Tab:**
- [ ] Afișează `bookings` din `useCars()`
- [ ] Tabs: All / Pending / Confirmed / Active / Completed
- [ ] Buton "Aprobă" (pending) → `approveBooking()`
- [ ] Buton "Refuză" (pending) → `cancelBooking()`
- [ ] Buton "Activează" (confirmed) → `updateBooking({ status: 'active' })`
- [ ] Buton "Finalizează" (active) → `completeBooking()`
- [ ] Afișează detalii complete pentru fiecare booking
- [ ] Badge status colorat

### **Overview Tab:**
- [ ] Statistici calculate din date reale (`cars`, `bookings`)
- [ ] Charts: Ocupare, Venit, Booking-uri pe lună
- [ ] Activitate recentă din `bookings`
- [ ] Notificare vizibilă pentru pending bookings

### **Customers Tab (Bonus):**
- [ ] Listă utilizatori unici din `bookings`
- [ ] Istoric rezervări per client
- [ ] Total cheltuit per client

---

## 🎯 Rezultat Final

După integrare, AdminDashboard va avea:

✅ **Sincronizare completă** cu site-ul  
✅ **CRUD complet** pe automobile  
✅ **Gestionare rezervări** (approve, cancel, complete)  
✅ **Calendar auto-blocare** la aprobare  
✅ **Status auto-update** pentru mașini  
✅ **Statistici în timp real**  
✅ **Protecții** (nu șterge mașini cu rezervări)  

---

**Succes cu integrarea! 🚀**
