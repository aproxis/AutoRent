# 📍 RENT AUTOPARK - OPȚIUNI LOCAȚII RIDICARE

## 🎯 PREZENTARE GENERALĂ

Rent AutoPark oferă **4 opțiuni flexibile** pentru ridicarea mașinii închiriate, adaptate nevoilor fiecărui client.

---

## 📋 CELE 4 OPȚIUNI DE RIDICARE

### **1. 🏢 Rent AutoPark (Oficiu)**

**Descriere:**  
Ridicare standard de la sediul Rent AutoPark în Chișinău.

**Avantaje:**
- ✅ Gratuit
- ✅ Personal disponibil pentru consultanță
- ✅ Inspecție mașină împreună cu agent
- ✅ Program: Non-Stop

**Proces:**
1. Client vine la adresa oficiului
2. Prezintă documentele (act identitate, permis conducere)
3. Semnează contract
4. Primește cheile mașinii
5. Pleacă cu mașina

**Adresă:**  
*[Adresa oficiului Rent AutoPark în Chișinău]*

---

### **2. ✈️ Aeroport Chișinău**

**Descriere:**  
Ridicare direct din Aeroportul Internațional Chișinău.

**Avantaje:**
- ✅ Perfect pentru călători internaționali
- ✅ Economie timp - mașina te așteaptă
- ✅ Agent Rent AutoPark la terminal
- ✅ Disponibil 24/7

**Proces:**
1. Client aterizează la Chișinău
2. Contactează agentul la numărul din email confirmare
3. Agent vine la zona de sosiri cu mașina
4. Semnare contract rapid
5. Client pleacă direct cu mașina

**Costuri suplimentare:**
- Taxa serviciu aeroport: **+€10-15** (în funcție de oră)

**Locație:**  
Aeroportul Internațional Chișinău  
str. Dacia 80/3, Chișinău 2026

---

### **3. ✈️ Aeroport Iași**

**Descriere:**  
Ridicare din Aeroportul Internațional Iași (România).

**Avantaje:**
- ✅ Perfect pentru clienți din România
- ✅ Mașina livrată la aeroport
- ✅ Fără griji pentru transport
- ✅ Agent dedicat

**Proces:**
1. Client aterizează la Iași
2. Agent Rent AutoPark așteaptă la sosiri
3. Verificare documente + contract
4. Predare mașină cu rezervor plin
5. Client pornește călătoria

**Costuri suplimentare:**
- Taxa serviciu Aeroport Iași: **+€25-30**
- Distanță Chișinău-Iași: ~450 km

**Locație:**  
Aeroportul Internațional Iași  
Șos. Aeroportului Nr. 5, Iași, România

---

### **4. 🚚 Livrare la Adresă**

**Descriere:**  
Mașina este livrată direct la adresa specificată de client în Chișinău sau împrejurimi.

**Avantaje:**
- ✅ Confort maxim - mașina vine la tine
- ✅ Perfect pentru evenimente, hoteluri, afaceri
- ✅ Economie timp - nu trebuie să te deplasezi
- ✅ Livrare precisă la oră setată

**Proces:**
1. Client specifică adresa exactă de livrare
2. Alege data și ora dorită
3. Șofer Rent AutoPark livrează mașina
4. Semnare contract la fața locului
5. Șoferul pleacă cu taxi/rideshare

**Costuri suplimentare:**
- În Chișinău (centru): **+€5**
- În Chișinău (periferie): **+€8-10**
- În afara Chișinăului: **+€1/km**

**Zone acoperite:**
- ✅ Centru Chișinău
- ✅ Botanica, Buiucani, Ciocana, Rîșcani
- ✅ Vadul lui Vodă, Durleşti, Codru
- ✅ Alte localități (la cerere)

**Exemplu adrese:**
- Hotel Radisson Blu, Chișinău
- Piața Marii Adunări Naționale
- Str. 31 August 1989, nr. 78

---

## 🖥️ IMPLEMENTARE TEHNICĂ

### **Dropdown în formular:**

```tsx
<select value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)}>
  <option value="office">Rent AutoPark (Oficiu)</option>
  <option value="chisinau_airport">Aeroport Chișinău</option>
  <option value="iasi_airport">Aeroport Iași</option>
  <option value="delivery">Livrare la adresă</option>
</select>
```

### **Câmp condiționat pentru adresă:**

```tsx
{pickupLocation === 'delivery' && (
  <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: 'auto' }}
  >
    <label>Adresa de livrare *</label>
    <input
      type="text"
      value={deliveryAddress}
      onChange={(e) => setDeliveryAddress(e.target.value)}
      placeholder="Introduceți adresa completă de livrare"
      required
    />
  </motion.div>
)}
```

---

## 📊 STATISTICI PREFERINȚE (estimativ)

```
📍 Rent AutoPark (Oficiu)     ████████████████ 65%
✈️ Aeroport Chișinău          ██████████ 20%
🚚 Livrare la Adresă          ████ 10%
✈️ Aeroport Iași              ██ 5%
```

---

## 💰 SUMAR COSTURI SUPLIMENTARE

| Opțiune                    | Cost Suplimentar      | Observații                          |
|---------------------------|-----------------------|-------------------------------------|
| Rent AutoPark (Oficiu)    | **GRATUIT**           | Opțiune standard                    |
| Aeroport Chișinău         | **+€10-15**           | În funcție de ora sosirii           |
| Aeroport Iași             | **+€25-30**           | Include transport Chișinău-Iași     |
| Livrare Chișinău (centru) | **+€5**               | Zona centrală                       |
| Livrare Chișinău (periferie) | **+€8-10**         | Cartiere periferice                 |
| Livrare în afara orașului | **+€1/km**            | Vadul lui Vodă, Durleşti, etc.      |

---

## ✅ BENEFICII PENTRU CLIENȚI

### **Flexibilitate maximă:**
- 🎯 Client alege ce i se potrivește
- ⏰ Economie timp
- 💰 Transparență costuri
- 🚗 Proces simplu

### **Cazuri de utilizare:**

**Turist străin:**
- Aterizează la Chișinău → Alege "Aeroport Chișinău"
- Agent îl așteaptă cu mașina → Pleacă direct în city

**Business traveler:**
- Sosire târzie la hotel → Alege "Livrare la Adresă"
- Mașina livrată dimineața la hotel → Ready to go

**Călătorie România-Moldova:**
- Zbor la Iași → Alege "Aeroport Iași"
- Mașina îl așteaptă → Trece granița comod

**Local din Chișinău:**
- Vrea să vadă mașina → Alege "Rent AutoPark (Oficiu)"
- Merge la sediu → Inspecție detaliată

---

## 🔄 FLUX COMPLET CU LOCAȚII

```
┌─────────────────────────┐
│  Client alege mașină    │
└─────────────────────────┘
            │
            ▼
┌─────────────────────────┐
│  Completează formular   │
│  booking                │
└─────────────────────────┘
            │
            ▼
┌─────────────────────────┐
│  Selectează locație:    │
│                         │
│  [Dropdown cu 4 opțiuni]│
└─────────────────────────┘
            │
     ┌──────┴──────┐
     │             │
 "delivery"    altele
     │             │
     ▼             │
┌─────────┐       │
│ Adresă  │       │
│ livrare │       │
└─────────┘       │
     │             │
     └──────┬──────┘
            ▼
┌─────────────────────────┐
│  Confirmare rezervare   │
└─────────────────────────┘
            │
            ▼
┌─────────────────────────┐
│  Email cu detalii:      │
│  - Locație ridicare     │
│  - Contact agent        │
│  - Indicații            │
└─────────────────────────┘
```

---

## 📧 EMAIL CONFIRMARE (exemplu)

```
Bună, Ion Popescu!

Rezervarea ta a fost confirmată! ✅

🚗 Mașină: Renault Captur GRI 2017
📅 Perioada: 15.01.2026 - 20.01.2026 (5 zile)
💰 Total: €175

📍 RIDICARE:
Locație: Aeroport Chișinău
Data/Ora: 15.01.2026, 14:30
Agent: Andrei Moraru (+373 60 123 456)

📋 INSTRUCȚIUNI:
1. Ajungi la Sosiri (Terminal Internațional)
2. Sună agentul la +373 60 123 456
3. Agentul vine cu mașina în max 5 minute
4. Pregătește: pașaport + permis conducere
5. Semnezi contract (2 minute)
6. Pleacă cu mașina!

🛡️ Include:
✓ Asigurare CASCO completă
✓ GPS navigație
✓ Rezervor plin
✓ Anulare gratuită în 24h

Ne vedem pe 15.01! 🚗💨

--
Rent AutoPark
Chișinău, Moldova
📞 +373 60 000 000
📧 info@rentautopark.md
```

---

## 🎨 UI/UX DETALII

### **Icoane pentru fiecare opțiune:**

- 🏢 **Oficiu:** Icon `Building2` sau `MapPin`
- ✈️ **Aeroport Chișinău:** Icon `Plane` cu flag 🇲🇩
- ✈️ **Aeroport Iași:** Icon `Plane` cu flag 🇷🇴
- 🚚 **Livrare:** Icon `Truck` sau `Home`

### **Culori indicative:**

- **Oficiu:** Verde (economie, standard)
- **Aeroport:** Albastru (călătorie, convenience)
- **Livrare:** Portocaliu #FE5001 (premium, confort)

### **Animație select:**

- Dropdown animat cu Motion
- Câmp adresă apare smooth (fade + slide)
- Hover states pe opțiuni

---

## 📱 RESPONSIVE DESIGN

**Mobile:**
- Dropdown full-width
- Touch-friendly (min 44px height)
- Câmp adresă pe linie separată

**Desktop:**
- Dropdown cu width fix
- Icoane vizibile în select
- Hover cu highlight

---

**Creat pentru:** Rent AutoPark  
**Ultima actualizare:** 02.01.2026  
**Versiune:** 1.0
