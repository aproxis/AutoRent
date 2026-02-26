#!/bin/bash

# Script pentru actualizarea culorilor orange de pe tot site-ul
# Culoare veche: #FF6B00, #ff6b00, #ff8534, #ff7a1a
# Culoare nouă: #FE5001 (din logo)
# Hover nouă: #E54801

# Căutăm și înlocuim în toate fișierele .tsx
find src/app -type f -name "*.tsx" -exec sed -i 's/#FF6B00/#FE5001/g' {} +
find src/app -type f -name "*.tsx" -exec sed -i 's/#ff6b00/#FE5001/g' {} +
find src/app -type f -name "*.tsx" -exec sed -i 's/#ff6b03/#FE5001/g' {} +
find src/app -type f -name "*.tsx" -exec sed -i 's/#ff8534/#E54801/g' {} +
find src/app -type f -name "*.tsx" -exec sed -i 's/#ff7a1a/#E54801/g' {} +

echo "✅ Culorile au fost actualizate cu succes!"
echo "Culoare nouă principală: #FE5001"
echo "Culoare nouă hover: #E54801"
