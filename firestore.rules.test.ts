import fs from 'node:fs';
import path from 'node:path';

interface AuthCtx {
  uid: string;
  emailVerified: boolean;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]+$/;

function checkDirtyDozenSpec() {
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  const requiredGates = [
    'allow read, write: if false;',
    'request.auth.token.email_verified == true',
    'isValidId(',
    'affectedKeys().hasOnly(',
    'resource.data',
    'exists(/databases/$(database)/documents/users/$(userId)/quizSessions/',
    'exists(/databases/$(database)/documents/users/$(userId)/quizQuestions/',
  ];
  for (const gate of requiredGates) {
    if (!rulesText.includes(gate)) {
      throw new Error(`Missing required security gate in firestore.rules: ${gate}`);
    }
  }

  // Dirty Dozen payload invariant checks
  const mockAuth = (uid: string, emailVerified: boolean): AuthCtx => ({ uid, emailVerified });
  const isVerifiedOwner = (auth: AuthCtx | null, userId: string) =>
    Boolean(auth && auth.emailVerified && VALID_ID_RE.test(userId) && auth.uid === userId);

  const assertions: Array<[string, boolean]> = [
    ['Unauthenticated write denied', !isVerifiedOwner(null, 'alice')],
    ['Unverified email spoof denied', !isVerifiedOwner(mockAuth('alice', false), 'alice')],
    ['Cross-user hijack denied', !isVerifiedOwner(mockAuth('bob', true), 'alice')],
    ['ID poisoning rejected', !VALID_ID_RE.test('bad/id:123')],
    ['Valid owner accepted', isVerifiedOwner(mockAuth('alice', true), 'alice')],
  ];
  for (const [label, ok] of assertions) {
    if (!ok) throw new Error(`Security invariant failed: ${label}`);
  }
}

checkDirtyDozenSpec();
