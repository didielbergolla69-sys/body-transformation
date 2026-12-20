# Monetization guide (for the buyer)

## What is already coded
- `S.isPro` flag persisted in localStorage
- License codes: `PROGRESSFITT-PRO`, `PF-PRO-2026`, `BUYER-UNLOCK`
- Demo toggle in More (remove before production store release)
- Free tier: full workout logging, recovery, weight, measures, 3 accent colors, backup
- Pro tier: all accent colors, advanced report share, fewer backup nags

## Wire Google Play Billing (your job after purchase)
1. Remove `#proDemo` button from `www/index.html`
2. Replace `proUnlock` / codes with Play Billing Library via a Capacitor plugin or native bridge
3. On successful purchase: `S.isPro = true; save(); render();`
4. Optionally verify purchase server-side if you add a backend later

## Other models
- Paid app (remove free/Pro split, charge on install)
- White-label: change `appId`, name, icons, colors for gyms/coaches
