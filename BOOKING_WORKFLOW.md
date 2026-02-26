# 🚗 RENT AUTOPARK - WORKFLOW COMPLET DE ÎNCHIRIERE

## 📋 PREZENTARE GENERALĂ

Site-ul Rent AutoPark oferă un sistem complet de închiriere auto cu următoarele caracteristici:
- ✅ Închiriere cu CONT sau FĂRĂ CONT
- ✅ Creare automată cont după booking (opțional)
- ✅ Pop-up intuitiv pentru închiriere rapidă
- ✅ Pagină dedicată pentru detalii complete
- ✅ Flux de plată simplu (Card sau Numerar)
- ✅ **4 opțiuni de locații ridicare:**
  1. 📍 **Rent AutoPark (Oficiu)** - ridicare de la sediu
  2. ✈️ **Aeroport Chișinău** - ridicare din aeroport
  3. ✈️ **Aeroport Iași** - ridicare din aeroport
  4. 🚚 **Livrare la adresă** - mașina vine la client

---

## 🎯 CELE 2 FLUXURI PRINCIPALE

### **1. FLUX RAPID - "Rent Now" (Pop-up)**
Utilizatorul apasă pe butonul **"Rent Now"** din cardul mașinii:
```
Card Mașină → Buton "Rent Now" → BookingModal (Pop-up)
```

### **2. FLUX DETALIAT - "View Details" (Pagină completă)**
Utilizatorul apasă pe butonul **"View Details"** din cardul mașinii:
```
Card Mașină → Buton "View Details" → CarDetailPage (Pagină completă)
```

---

## 📊 WORKFLOW COMPLET PAS CU PAS

### **PASUL 1: UTILIZATORUL SELECTEAZĂ MAȘINA**

**Opțiunea A: Buton "Rent Now"**
- Deschide **BookingModal** (pop-up)
- Formular rapid cu:
  - Nume complet *
  - Email *
  - Telefon *
  - Locație ridicare *
  - Data ridicare *
  - Data returnare *
- Calcul automat preț total
- Buton: "Continuă la plată"

**Opțiunea B: Buton "View Details"**
- Navigare la **CarDetailPage**
- Galerie foto (4 imagini)
- Descriere completă
- Caracteristici detaliate
- Formular de booking similar
- Buton: "Book Now"

---

### **PASUL 2: VERIFICARE CONT**

După completarea formularului:

```
┌─────────────────────────┐
│ Are cont utilizatorul?  │
└─────────────────────────┘
         │
    ┌────┴────┐
    │         │
   DA        NU
    │         │
    │         ▼
    │    ┌──────────────────────────┐
    │    │ AccountCreationModal     │
    │    │ "Vrei să îți faci cont?" │
    │    └──────────────────────────┘
    │              │
    │         ┌────┴────┐
    │        DA        NU
    │         │         │
    │         ▼         │
    │    ┌─────────┐   │
    │    │ Setează │   │
    │    │ parolă  │   │
    │    └─────────┘   │
    │         │         │
    │         ▼         │
    │    ┌─────────┐   │
    │    │ Creează │   │
    │    │  cont   │   │
    │    └─────────┘   │
    │         │         │
    └─────────┴─────────┘
              │
              ▼
        PaymentModal
```

#### **Dacă utilizatorul NU are cont:**

**AccountCreationModal** se deschide automat cu întrebarea:
- **Titlu:** "Creează-ți cont gratuit"
- **Mesaj:** "Salvează-ți datele pentru rezervări mai rapide în viitor"
- **Info:** Arată datele utilizatorului (nume, email) deja completate

**Utilizatorul poate alege:**

**A. DA - Vreau cont:**
1. Setează parolă (minim 6 caractere)
2. Confirmă parolă
3. Cont creat automat cu datele din formular:
   - Email
   - Nume complet
   - Telefon
4. Utilizator logat automat
5. Merge la **PaymentModal**

**B. NU - Continuă fără cont:**
1. Apasă "Continuă fără cont"
2. Merge direct la **PaymentModal**
3. Rezervarea se face ca guest

#### **Dacă utilizatorul ARE cont:**
- Sare peste **AccountCreationModal**
- Merge direct la **PaymentModal**

---

### **PASUL 3: PLATA**

**PaymentModal** se deschide cu:

#### **Rezumat rezervare:**
- Imagine mașină
- Nume mașină
- Perioada: data ridicare → data returnare
- Număr zile
- Preț total (calculat automat)

#### **Metode de plată:**

**1. Card bancar**
- Icon card
- Text: "Plătește online cu cardul"
- Formular card:
  - Număr card: `1234 5678 9012 3456`
  - Data expirării: `MM/YY`
  - CVV: `123`
- Buton: **"Plătește €[TOTAL]"**

**2. Numerar**
- Icon bani
- Text: "Plătește la ridicare"
- Fără formular suplimentar
- Buton: **"Confirmă rezervarea"**

#### **Securitate:**
- Badge verde: "🛡️ Plată 100% securizată"

---

### **PASUL 4: CONFIRMARE**

După plată, **PaymentModal** arată ecranul de succes:

```
┌──────────────────────────────┐
│    ✓ (icon verde mare)       │
│                               │
│  Rezervare confirmată!        │
│                               │
│  Rezervarea ta pentru         │
│  [NUME MAȘINĂ]                │
│  a fost confirmată!           │
│                               │
│  Am trimis detaliile la       │
│  [EMAIL UTILIZATOR]           │
│                               │
│  [Vezi rezervările]           │
│  [Închide]                    │
└──────────────────────────────┘
```

**Butoane:**
- **"Vezi rezervările"** → Navigare la `/dashboard` (dacă are cont) sau `/`
- **"Închide"** → Închide modal-ul

---

## 🔧 IMPLEMENTARE TEHNICĂ

### **Componente create:**

1. **`/src/app/contexts/BookingContext.tsx`**
   - Gestionează starea booking-ului curent
   - Controlează deschiderea/închiderea modal-urilor
   - Stochează datele utilizatorului

2. **`/src/app/components/BookingModal.tsx`**
   - Pop-up pentru "Rent Now"
   - Formular complet de booking
   - Calcul automat preț total
   - Pre-fill cu datele utilizatorului (dacă logat)

3. **`/src/app/components/AccountCreationModal.tsx`**
   - Pop-up pentru creare cont opțională
   - Setare parolă
   - Validare parolă (min 6 caractere, match)
   - Opțiune "Continuă fără cont"

4. **`/src/app/components/PaymentModal.tsx`**
   - Rezumat rezervare
   - 2 metode de plată (Card/Numerar)
   - Formular card (dacă selectat)
   - Ecran de confirmare cu succes

5. **`/src/app/components/CarCard.tsx`** (actualizat)
   - Buton "Rent Now" → deschide **BookingModal**
   - Buton "View Details" → navigare la **CarDetailPage**

### **Integrare în App.tsx:**

```tsx
<LanguageProvider>
  <AuthProvider>
    <FavoritesProvider>
      <BookingProvider>
        <AppContent />
        {/* Global Modals */}
        <BookingModal />
        <AccountCreationModal />
        <PaymentModal />
      </BookingProvider>
    </FavoritesProvider>
  </AuthProvider>
</LanguageProvider>
```

---

## 💡 CAZURI DE UTILIZARE

### **Caz 1: Utilizator nou fără cont**
1. Apasă "Rent Now" pe Renault Captur
2. Completează formular (nume, email, telefon, date)
3. Pop-up: "Vrei să îți faci cont?" → Alege DA
4. Setează parolă → Cont creat
5. Alege plată cu card → Plătește
6. Confirmare + Email trimis
7. Acum are cont și poate vedea rezervările în Dashboard

### **Caz 2: Utilizator nou fără cont (guest)**
1. Apasă "Rent Now" pe Toyota Corolla
2. Completează formular
3. Pop-up: "Vrei să îți faci cont?" → Alege NU
4. Continuă fără cont
5. Alege plată numerar → Confirmă
6. Rezervare făcută ca guest (fără cont)

### **Caz 3: Utilizator cu cont existent**
1. Logat deja
2. Apasă "Rent Now" pe Dacia Duster
3. Formular PRE-COMPLETAT cu datele sale
4. Modifică doar datele și locația
5. Sare peste modal creare cont
6. Merge direct la plată
7. Plătește cu card → Confirmare
8. Rezervarea apare automat în Dashboard

### **Caz 4: Vizitator care vrea mai multe detalii**
1. Apasă "View Details" pe Volkswagen Golf
2. Vezi pagina completă cu galerie foto
3. Citește descrierea și caracteristicile
4. Completează formular pe pagină
5. Apasă "Book Now"
6. Flux identic: verificare cont → plată → confirmare

---

## ✅ BENEFICII SISTEM

### **Pentru utilizatori:**
- ✅ Închiriere rapidă (3 clicuri)
- ✅ Nu e obligatoriu să ai cont
- ✅ Opțiune creare cont automată (salvează timp viitor)
- ✅ Pre-fill formular dacă ești logat
- ✅ 2 metode de plată (online sau la ridicare)
- ✅ Email confirmare automat

### **Pentru Rent AutoPark:**
- ✅ Crește rata de conversie (booking simplu)
- ✅ Colectează date utilizatori
- ✅ Încurajează crearea de conturi
- ✅ Reduce abandonarea coșului
- ✅ Tracking rezervări ușor

---

## 🚀 NEXT STEPS

Pentru integrare completă, se pot adăuga:

1. **Integrare Supabase:**
   - Salvare rezervări în baza de date
   - Autentificare reală cu Supabase Auth
   - Email automat cu SendGrid/Resend

2. **Plăți reale:**
   - Stripe pentru plăți cu card
   - Webhooks pentru confirmare

3. **Dashboard Admin:**
   - Gestionare rezervări
   - Aprobare/respingere
   - Calendar disponibilitate

4. **Notificări:**
   - Email confirmare
   - SMS reminder (24h înainte)
   - Notificări push în dashboard

---

## 📝 TRADUCERI

Toate textele sunt traduse în **3 limbi** (română, rusă, engleză):
- Titluri modal-uri
- Etichete formulare
- Butoane
- Mesaje eroare
- Confirmări

---

**Creat pentru:** Rent AutoPark, Republica Moldova  
**Design:** Combinație DRIVOXE + MORENT + RENTCARS  
**Culori brand:** #FE5001 (portocaliu) + #000000 (negru)