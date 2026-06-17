import { LocalAuthService } from '@/services/impl/local/LocalAuthService';
import { sharedLocalProgress } from '@/services/impl/local/LocalProgressService';
import { LocalStoreService } from '@/services/impl/local/LocalStoreService';
import { LocalRankingService } from '@/services/impl/local/LocalRankingService';
import { LocalFriendsService } from '@/services/impl/local/LocalFriendsService';
import { WandboxCodeRunner } from '@/services/impl/api/WandboxCodeRunner';

export const services = {
  auth: new LocalAuthService(),
  progress: sharedLocalProgress,
  store: new LocalStoreService(),
  ranking: new LocalRankingService(),
  friends: new LocalFriendsService(),
  codeRunner: new WandboxCodeRunner(),
} as const;
