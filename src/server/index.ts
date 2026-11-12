// ============================================================================
// ITIHAS UNCOVERED – Server Entry Point
// ============================================================================

import { createItihasServer } from './app.ts';

const PORT = Number(process.env.PORT || 3000);
const server = createItihasServer();

server.listen(PORT, '127.0.0.1', () => {
  console.log(`====================================================================`);
  console.log(`🏛️  ITIHAS UNCOVERED – Smart Heritage Platform running on:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   Supabase Project: ibetdqlxywaysddmqniq (Sudurpashchim Province)`);
  console.log(`====================================================================`);
});
