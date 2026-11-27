# Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every path not explicitly matched under `/databases/{database}/documents` is denied for both reads and writes.
2. **Verified Account Ownership**: All user documents and subcollections require `request.auth != null`, `request.auth.token.email_verified == true`, and `request.auth.uid == userId`.
3. **PII Isolation**: User email and profile photo URL live exclusively in `/users/{userId}/private/{docId}` (`docId == 'account'`), readable and writable solely by the verified owner.
4. **Master Gate & Relational Integrity**:
   - Subcollections under `/users/{userId}/...` verify parent `/users/{userId}` existence on single-document operations (`get`, `create`, `update`, `delete`).
   - `/users/{userId}/quizQuestions/{questionId}` requires the referenced `sessionId` to exist (or be created atomically in the same batch via `existsAfter`).
   - `/users/{userId}/quizAttempts/{attemptId}` requires the referenced `questionId` to exist (or be created atomically in the same batch via `existsAfter`).
5. **Immutable Identity & Temporal Integrity**:
   - `ownerId` must equal `request.auth.uid` on create and remain unchanged on update.
   - `createdAt` must equal `request.time` on create and remain immutable on update.
   - `updatedAt` must equal `request.time` on both create and update.
6. **Strict Schema & Bounds**:
   - Every document enforces exact allowed/required keys (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update).
   - Every string field enforces explicit `.size()` upper bounds, and document IDs are guarded with `^[a-zA-Z0-9_\\-]+$` (`<= 128` chars).
7. **Secure List Queries**: Every `allow list` rule evaluates `isVerifiedOwner(userId) && resource.data.ownerId == request.auth.uid` with zero `get()`/`exists()` lookups.

## 2. "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Write**: Creating `/users/alice` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof**: Creating `/users/alice` when `request.auth.uid == 'alice'` but `email_verified == false` -> `PERMISSION_DENIED`.
3. **Cross-User Profile Hijack**: Authenticated user `bob` reading or writing `/users/alice` or `/users/alice/private/account` -> `PERMISSION_DENIED`.
4. **OwnerId Impersonation**: User `bob` creating `/users/bob/savedItems/s1` with `ownerId: 'alice'` -> `PERMISSION_DENIED`.
5. **Ghost / Shadow Field Injection**: User `alice` creating `/users/alice` with extra `{ isAdmin: true }` -> `PERMISSION_DENIED` (`hasOnly` rejects).
6. **Client Timestamp Forgery**: Creating `/users/alice/doubts/d1` with a backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
7. **Immutable Field Tampering**: Updating `/users/alice/quizSessions/s1` to change `createdAt` or `ownerId` -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Creating `/users/alice/savedItems/` with a 500-char or invalid-character ID (`a/b:c`) -> `PERMISSION_DENIED` (`isValidId` rejects).
9. **Orphaned Quiz Question**: Creating `/users/alice/quizQuestions/q1` referencing non-existent `sessionId: 'fake'` -> `PERMISSION_DENIED` (Master Gate rejects).
10. **Orphaned Quiz Attempt**: Creating `/users/alice/quizAttempts/a1` referencing non-existent `questionId: 'fake'` -> `PERMISSION_DENIED` (Master Gate rejects).
11. **Oversized String DoS / Denial-of-Wallet**: Creating a doubt with `prompt` > 5000 chars or `resolution.sections` array > 20 items -> `PERMISSION_DENIED`.
12. **Blanket List Without Owner Filter**: Querying `/users/bob/doubts` as `alice`, or any doc missing `ownerId == request.auth.uid` -> `PERMISSION_DENIED`.
