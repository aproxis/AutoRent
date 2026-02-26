#!/usr/bin/env python3
"""
Script pentru actualizarea TUTUROR culorilor orange pe site-ul RentAutoPark
Culoare veche: #FF6B00, #ff6b00, #ff6b03, #ff8534, #ff7a1a  
Culoare nouă (din logo): #FE5001
Hover nouă: #E54801
"""

import os
import re
from pathlib import Path

# Maparea culorilor
color_map = {
    '#FF6B00': '#FE5001',
    '#ff6b00': '#FE5001',
    '#ff6b03': '#FE5001',
    '#ff8534': '#E54801',
    '#ff7a1a': '#E54801',
}

def update_colors_in_file(file_path):
    """Actualizează culorile într-un fișier"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Înlocuiește fiecare culoare
        for old_color, new_color in color_map.items():
            content = content.replace(old_color, new_color)
        
        # Scrie înapoi doar dacă s-a schimbat ceva
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"❌ Eroare la {file_path}: {e}")
        return False

def main():
    """Funcția principală"""
    src_dir = Path('src/app')
    
    if not src_dir.exists():
        print("❌ Directorul src/app nu există!")
        return
    
    files_updated = 0
    total_files = 0
    
    # Parcurge toate fișierele .tsx
    for tsx_file in src_dir.rglob('*.tsx'):
        total_files += 1
        if update_colors_in_file(tsx_file):
            files_updated += 1
            print(f"✅ Actualizat: {tsx_file}")
    
    print(f"\n{'='*60}")
    print(f"✅ FINALIZAT!")
    print(f"📁 Fișiere verificate: {total_files}")
    print(f"🎨 Fișiere actualizate: {files_updated}")
    print(f"\n🔶 Culoare nouă principală: #FE5001 (din logo)")
    print(f"🔶 Culoare nouă hover: #E54801")
    print(f"{'='*60}")

if __name__ == '__main__':
    main()
