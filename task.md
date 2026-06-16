# CANVA CASH APP — Improvements

## DONE
- DB schema extended (userProfile +avatar/phone/bank/pix/theme/plan, passwordOtp table) + db:push
- Backend routes: /me/profile, /me/theme, /me/avatar/presign, /me/avatar, /me/password/request, /me/password/confirm, /me/sales, /me/plan
- email.ts (send-email CLI), s3.ts (Tigris presign)
- MY_SALES added to content.ts
- PAYMENT_URL -> Kiwify
- authUser import moved to top
- BUILD PASSES ✅

## ALL DONE ✅ (QA passed: dashboard, perfil, vendas, config, sidebar, light/dark theme all working)
Test user: ana@teste.com / senha12345

## TODO (completed)
1. [ ] Rebuild dashboard: main content TOP, secondary/upgrade BOTTOM
2. [ ] app-sidebar.tsx (hamburger, logged-in only): Perfil, Mais sobre app/ebook, Minhas vendas, Dúvidas, Configurações
3. [ ] pages/perfil.tsx (avatar upload, edit name/phone/email/bank, change password OTP)
4. [ ] pages/configuracoes.tsx (theme dark/light/auto -> /me/theme + apply class)
5. [ ] pages/minhas-vendas.tsx (from /me/sales)
6. [ ] pages/sobre-app.tsx
7. [ ] Routes in app.tsx (ProtectedRoute)
8. [ ] Upgrade gate (free clicks PRO -> Kiwify)
9. [ ] Light theme tokens in styles.css + switching logic on load
10. [ ] QA screenshots, deliver (port 4200, website)
