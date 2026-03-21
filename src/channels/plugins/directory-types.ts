import type { EntityTronConfig } from "../../config/types.js";

export type DirectoryConfigParams = {
  cfg: EntityTronConfig;
  accountId?: string | null;
  query?: string | null;
  limit?: number | null;
};
