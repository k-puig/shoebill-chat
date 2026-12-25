import type { GuildRepository } from "./guild-repository.ts";

export interface GuildService {}

class GuildServiceImpl implements GuildService {
  private readonly guildRepository: GuildRepository;

  constructor(guildRepository: GuildRepository) {
    this.guildRepository = guildRepository;
  }
}

export function createGuildService(
  guildRepository: GuildRepository,
): GuildService {
  return new GuildServiceImpl(guildRepository);
}
