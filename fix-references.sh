#!/bin/bash
cd /home/ubuntu/.openclaw/workspace/evans-performance

# Fix all non-CSS-class Alpine/HVAC references across all .ts and .tsx files
# CSS class names like alpine-navy-*, alpine-blue-* stay untouched

# ===== SITE-WIDE TEXT REPLACEMENTS =====

# Business name replacements
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/Alpine Air Heating and Cooling/Evan'\''s Performance/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/Alpine Air Heating & Cooling/Evan'\''s Performance/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i "s/Alpine Air Heating \&amp; Cooling/Evan's Performance/g"
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/Alpine Air HVAC/Evan'\''s Performance/g'

# "Alpine Air" standalone (but NOT alpine-air CSS classes or image paths)
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/Alpine Air/Evan'\''s Performance/g'

# Fix "Alpine" alone in text content (not CSS classes)  
# Be careful - alpine-navy, alpine-blue are CSS classes to keep
# "Alpine" as standalone word in content
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/title="Alpine/title="Evan'\''s Performance/g'

# Phone number
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/(613) 363-9011/(613) 265-2418/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/6133639011/6132652418/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/613-363-9011/613-265-2418/g'

# URL
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|https://alpineair.ca|https://evansperformance.ca|g'

# Schema type
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/"HVACBusiness"/"AutoRepair"/g'

# HVAC -> auto repair in text content
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC Services/Auto Repair Services/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC services/auto repair services/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC service/auto repair service/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC company/auto repair shop/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC contractor/auto repair specialist/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC system/vehicle/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC equipment/vehicles/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC experts/auto repair experts/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC needs/vehicle repair needs/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC emergencies/vehicle breakdowns/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC brands/vehicle makes/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC questions/auto repair questions/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC Help/Auto Repair Help/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC FAQ/Auto Repair FAQ/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC Tips & News/Auto Repair Tips & News/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC Technician/Auto Repair Technician/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/smart HVAC/smart vehicle maintenance/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HVAC/auto repair/g'

# Heating and cooling phrases
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/heating and cooling services/auto repair services/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/Heating and Cooling/Auto Repair/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/heating and cooling/auto repair/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/Heating & Cooling/Auto Repair/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/heating & cooling/auto repair/g'
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/HEATING & COOLING/AUTO REPAIR/g'

# Service type replacements
find src/ -name "*.ts" -o -name "*.tsx" | xargs sed -i 's/serviceType: "auto repair"/serviceType: "Auto Repair"/g'

echo "Phase 1 complete - broad replacements done"
