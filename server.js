// server.ts
import express from "express";
import fs2 from "fs";
import path2 from "path";
import { fileURLToPath } from "url";
import dns from "dns/promises";
import { createHash, timingSafeEqual } from "crypto";
import dotenv from "dotenv";

// lib/team-names.ts
import fs from "fs";
import path from "path";
import crypto from "crypto";

// data/team-names.json
var team_names_default = {
  schemaVersion: 1,
  updatedAt: "2026-12-16",
  leagues: [
    {
      league: "England Premier League",
      leagueAliases: [],
      teams: [
        {
          name: "\u1021\u102C\u1006\u1004\u103A\u1014\u101A\u103A",
          aliases: [
            "Arsenal",
            "Arsenal FC",
            "Gunners",
            "\u1021\u102C\u1006\u1004\u103A\u1014\u101A\u103A FC",
            "\u1002\u1014\u103A\u1038\u1014\u102C\u1038\u1019\u103B\u102C\u1038"
          ]
        },
        {
          name: "\u1021\u1000\u103A\u1005\u1010\u103D\u1014\u103A\u1017\u102E\u101C\u102C",
          aliases: [
            "Aston Villa",
            "Aston Villa FC",
            "Villa",
            "\u1017\u102E\u101C\u102C",
            "\u1021\u1000\u103A\u1005\u1010\u103D\u1014\u103A\u1017\u102E\u101C\u102C FC"
          ]
        },
        {
          name: "\u1018\u102F\u1014\u103A\u1038\u1019\u1031\u102C\u1000\u103A",
          aliases: [
            "Bournemouth",
            "AFC Bournemouth",
            "Bournemouth FC",
            "Cherries",
            "\u1018\u102F\u1014\u103A\u1038\u1019\u1031\u102C\u1000\u103A FC"
          ]
        },
        {
          name: "\u1018\u101B\u1014\u1037\u103A\u1016\u102D\u102F\u1037\u1012\u103A",
          aliases: [
            "Brentford",
            "Brentford FC",
            "Bees",
            "\u1015\u103B\u102C\u1038\u1019\u103B\u102C\u1038",
            "\u1018\u101B\u1014\u1037\u103A\u1016\u102D\u102F\u1037\u1012\u103A FC"
          ]
        },
        {
          name: "\u1018\u101B\u102D\u102F\u1000\u103A\u1010\u1014\u103A",
          aliases: [
            "Brighton & Hove Albion",
            "Brighton",
            "Brighton and Hove Albion",
            "Seagulls",
            "\u1018\u101B\u102D\u102F\u1000\u103A\u1010\u1014\u103A FC"
          ]
        },
        {
          name: "\u1018\u102C\u1014\u103A\u101C\u1031",
          aliases: [
            "Burnley",
            "Burnley FC",
            "Clarets",
            "\u1018\u102C\u1014\u103A\u101C\u1031 FC"
          ]
        },
        {
          name: "\u1001\u103B\u1032\u101C\u103A\u1006\u102E\u1038",
          aliases: [
            "Chelsea",
            "Chelsea FC",
            "Blues",
            "\u1001\u103B\u1032\u101C\u103A\u1006\u102E\u1038 FC"
          ]
        },
        {
          name: "\u1001\u101B\u1005\u1039\u1005\u1010\u101A\u103A \u1015\u1032\u101C\u1031\u1037\u1005\u103A",
          aliases: [
            "Crystal Palace",
            "Crystal Palace FC",
            "Palace",
            "\u1015\u1032\u101C\u1031\u1037\u1005\u103A",
            "\u1001\u101B\u1005\u1039\u1005\u1010\u101A\u103A\u1015\u1032\u101C\u1031\u1037\u1005\u103A FC"
          ]
        },
        {
          name: "\u1021\u1032\u1017\u102C\u1010\u1014\u103A",
          aliases: [
            "Everton",
            "Everton FC",
            "Toffees",
            "\u1021\u1032\u1017\u102C\u1010\u1014\u103A FC"
          ]
        },
        {
          name: "\u1016\u1030\u101C\u103A\u101F\u1019\u103A",
          aliases: [
            "Fulham",
            "Fulham FC",
            "Cottagers",
            "\u1016\u1030\u101C\u103A\u101F\u1019\u103A FC"
          ]
        },
        {
          name: "\u101C\u102D\u1012\u103A\u1005\u103A \u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A",
          aliases: [
            "Leeds United",
            "Leeds",
            "Leeds Utd",
            "Leeds United FC",
            "\u101C\u102D\u1012\u103A\u1005\u103A",
            "\u101C\u102D\u1012\u103A\u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A"
          ]
        },
        {
          name: "\u101C\u102E\u1017\u102C\u1015\u1030\u1038",
          aliases: [
            "Liverpool",
            "Liverpool FC",
            "Reds",
            "Liverpool Reds",
            "\u101C\u102E\u1017\u102C\u1015\u1030\u1038 FC"
          ]
        },
        {
          name: "\u1019\u1014\u103A\u1001\u103B\u1000\u103A\u1005\u1010\u102C \u1005\u102E\u1038\u1010\u102E\u1038",
          aliases: [
            "Manchester City",
            "Man City",
            "Man City FC",
            "Manchester City FC",
            "\u1019\u1014\u103A\u1005\u102E\u1038\u1010\u102E\u1038",
            "\u1019\u1014\u103A\u1001\u103B\u1000\u103A\u1005\u1010\u102C\u1005\u102E\u1038\u1010\u102E\u1038"
          ]
        },
        {
          name: "\u1019\u1014\u103A\u1001\u103B\u1000\u103A\u1005\u1010\u102C \u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A",
          aliases: [
            "Manchester United",
            "Man Utd",
            "Man U",
            "Manchester United FC",
            "Red Devils",
            "\u1019\u1014\u103A\u101A\u1030",
            "\u1019\u1014\u103A\u1001\u103B\u1000\u103A\u1005\u1010\u102C\u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A"
          ]
        },
        {
          name: "\u1014\u101A\u1030\u1038\u1000\u102C\u1006\u101A\u103A \u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A",
          aliases: [
            "Newcastle United",
            "Newcastle",
            "Newcastle Utd",
            "Newcastle United FC",
            "Magpies",
            "\u1014\u101A\u1030\u1038\u1000\u102C\u1006\u101A\u103A",
            "\u1014\u101A\u1030\u1038\u1000\u102C\u1006\u101A\u103A\u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A"
          ]
        },
        {
          name: "\u1014\u1031\u102C\u103A\u1010\u1004\u103A\u101F\u1019\u103A \u1016\u1031\u102C\u101B\u1000\u103A\u1005\u103A",
          aliases: [
            "Nottingham Forest",
            "Nottingham Forest FC",
            "Forest",
            "Nottm Forest",
            "\u1014\u1031\u102C\u103A\u1010\u1004\u103A\u101F\u1019\u103A",
            "\u1016\u1031\u102C\u101B\u1000\u103A\u1005\u103A"
          ]
        },
        {
          name: "\u1006\u1014\u103A\u1038\u1012\u102B\u1038\u101C\u1014\u103A\u1038",
          aliases: [
            "Sunderland",
            "Sunderland FC",
            "Sunderland AFC",
            "Black Cats",
            "\u1006\u1014\u103A\u1038\u1012\u102B\u1038\u101C\u1014\u103A\u1038 FC"
          ]
        },
        {
          name: "\u1010\u1031\u102C\u1037\u1010\u1004\u103A\u101F\u1019\u103A \u101F\u1031\u102C\u1037\u1005\u1015\u102B\u1038",
          aliases: [
            "Tottenham Hotspur",
            "Tottenham",
            "Spurs",
            "Tottenham Hotspur FC",
            "\u1005\u1015\u102B\u1038",
            "\u1010\u1031\u102C\u1037\u1010\u1004\u103A\u101F\u1019\u103A"
          ]
        },
        {
          name: "\u101D\u1000\u103A\u1005\u103A\u101F\u1019\u103A\u1038 \u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A",
          aliases: [
            "West Ham United",
            "West Ham",
            "West Ham Utd",
            "West Ham United FC",
            "Hammers",
            "\u101D\u1000\u103A\u1005\u103A\u101F\u1019\u103A\u1038",
            "\u101D\u1000\u103A\u1005\u103A\u101F\u1019\u103A\u1038\u101A\u1030\u1014\u102D\u102F\u1000\u103A\u1010\u1000\u103A"
          ]
        },
        {
          name: "\u101D\u102F\u1017\u103A\u1017\u102C\u101F\u1019\u103A\u1010\u1014\u103A",
          aliases: [
            "Wolverhampton Wanderers",
            "Wolves",
            "Wolverhampton Wanderers FC",
            "Wolverhampton",
            "\u101D\u102F\u1017\u103A\u1017\u102C\u101F\u1019\u103A\u1010\u1014\u103A \u101D\u1014\u103A\u1012\u102B\u1038\u101B\u102C\u1038\u1005\u103A",
            "\u101D\u102F\u101C\u103A\u1017\u103A\u1005\u103A"
          ]
        }
      ]
    }
  ]
};

// lib/team-names-types.ts
function normalizeRegistryText(raw) {
  return String(raw ?? "").normalize("NFC").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
}
function registryKey(raw) {
  return normalizeRegistryText(raw).toLocaleLowerCase();
}

// lib/team-names.ts
var MAX_LEAGUES = 400;
var MAX_LEAGUE_ALIASES = 32;
var MAX_TEAMS_PER_LEAGUE = 2e3;
var MAX_ALIASES_PER_TEAM = 64;
var MAX_NAME_LENGTH = 120;
var DEFAULT_REGISTRY_FILE = path.resolve(process.cwd(), "data", "team-names.json");
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readName(raw, where, errors, maxLength = MAX_NAME_LENGTH) {
  if (typeof raw !== "string") {
    errors.push(`${where} must be a string.`);
    return "";
  }
  const normalized = normalizeRegistryText(raw);
  if (!normalized) {
    errors.push(`${where} must not be empty.`);
    return "";
  }
  if (normalized !== raw) {
    errors.push(
      `${where} is not normalized: ${JSON.stringify(raw)} (expected ${JSON.stringify(normalized)}).`
    );
  }
  if (normalized.length > maxLength) {
    errors.push(`${where} is longer than ${maxLength} characters.`);
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(raw)) {
    errors.push(`${where} contains control characters.`);
  }
  return normalized;
}
function validateRegistry(raw) {
  const errors = [];
  const warnings = [];
  const fail = () => ({ ok: false, registry: null, errors, warnings });
  if (!isRecord(raw)) {
    errors.push("Registry root must be a JSON object.");
    return fail();
  }
  if (raw.schemaVersion !== 1) {
    errors.push(`schemaVersion must be 1 (found ${JSON.stringify(raw.schemaVersion)}).`);
  }
  const updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(updatedAt)) {
    errors.push('updatedAt must be a "YYYY-MM-DD" date.');
  } else if (Number.isNaN(Date.parse(`${updatedAt}T00:00:00Z`))) {
    errors.push(`updatedAt is not a real date: ${JSON.stringify(updatedAt)}.`);
  }
  if (!Array.isArray(raw.leagues)) {
    errors.push("leagues must be an array.");
    return fail();
  }
  if (raw.leagues.length > MAX_LEAGUES) {
    errors.push(`leagues has more than ${MAX_LEAGUES} entries.`);
  }
  const leagues = [];
  const leagueOwner = /* @__PURE__ */ new Map();
  let totalTeams = 0;
  raw.leagues.forEach((rawLeague, leagueIndex) => {
    const where = `leagues[${leagueIndex}]`;
    if (!isRecord(rawLeague)) {
      errors.push(`${where} must be an object.`);
      return;
    }
    const league = readName(rawLeague.league, `${where}.league`, errors);
    if (!league) return;
    const leagueId = registryKey(league);
    const declaredAt = leagueOwner.get(leagueId);
    if (declaredAt) {
      errors.push(
        `Duplicate league ${JSON.stringify(league)}: already declared at ${declaredAt}.`
      );
      return;
    }
    leagueOwner.set(leagueId, `${where}.league`);
    const leagueAliases = [];
    const rawAliases = rawLeague.leagueAliases;
    if (rawAliases !== void 0 && rawAliases !== null) {
      if (!Array.isArray(rawAliases)) {
        errors.push(`${where}.leagueAliases must be an array of strings.`);
      } else {
        if (rawAliases.length > MAX_LEAGUE_ALIASES) {
          errors.push(`${where}.leagueAliases has more than ${MAX_LEAGUE_ALIASES} entries.`);
        }
        rawAliases.forEach((rawAlias, aliasIndex) => {
          const aliasWhere = `${where}.leagueAliases[${aliasIndex}]`;
          const alias = readName(rawAlias, aliasWhere, errors);
          if (!alias) return;
          const aliasKey = registryKey(alias);
          if (aliasKey === leagueId) {
            errors.push(`${aliasWhere} repeats the league name ${JSON.stringify(alias)}.`);
            return;
          }
          if (leagueAliases.some((existing) => registryKey(existing) === aliasKey)) {
            errors.push(`${aliasWhere} is duplicated: ${JSON.stringify(alias)}.`);
            return;
          }
          const owner = leagueOwner.get(aliasKey);
          if (owner) {
            errors.push(
              `${aliasWhere} ${JSON.stringify(alias)} collides with ${owner}. A league name and a league alias must be unique across the registry.`
            );
            return;
          }
          leagueAliases.push(alias);
          leagueOwner.set(aliasKey, aliasWhere);
        });
      }
    }
    const teams = [];
    const teamOwner = /* @__PURE__ */ new Map();
    const aliasOwner = /* @__PURE__ */ new Map();
    if (!Array.isArray(rawLeague.teams)) {
      errors.push(`${where}.teams must be an array.`);
    } else {
      if (rawLeague.teams.length > MAX_TEAMS_PER_LEAGUE) {
        errors.push(`${where}.teams has more than ${MAX_TEAMS_PER_LEAGUE} entries.`);
      }
      rawLeague.teams.forEach((rawTeam, teamIndex) => {
        const teamWhere = `${where}.teams[${teamIndex}]`;
        if (!isRecord(rawTeam)) {
          errors.push(`${teamWhere} must be an object.`);
          return;
        }
        const name = readName(rawTeam.name, `${teamWhere}.name`, errors);
        if (!name) return;
        const nameKey = registryKey(name);
        const nameTakenAt = teamOwner.get(nameKey);
        if (nameTakenAt) {
          errors.push(
            `Duplicate team ${JSON.stringify(name)} in ${JSON.stringify(league)}: already declared at ${nameTakenAt}.`
          );
          return;
        }
        const aliasedBy = aliasOwner.get(nameKey);
        if (aliasedBy) {
          errors.push(
            `${teamWhere}.name ${JSON.stringify(name)} is already an alias of ${JSON.stringify(aliasedBy)} in this league.`
          );
          return;
        }
        teamOwner.set(nameKey, `${teamWhere}.name`);
        const aliases = [];
        if (rawTeam.aliases !== void 0 && rawTeam.aliases !== null) {
          if (!Array.isArray(rawTeam.aliases)) {
            errors.push(`${teamWhere}.aliases must be an array of strings.`);
          } else {
            if (rawTeam.aliases.length > MAX_ALIASES_PER_TEAM) {
              errors.push(`${teamWhere}.aliases has more than ${MAX_ALIASES_PER_TEAM} entries.`);
            }
            rawTeam.aliases.forEach((rawAlias, aliasIndex) => {
              const aliasWhere = `${teamWhere}.aliases[${aliasIndex}]`;
              const alias = readName(rawAlias, aliasWhere, errors);
              if (!alias) return;
              const aliasKey = registryKey(alias);
              if (aliasKey === nameKey) {
                errors.push(`${aliasWhere} repeats the team name ${JSON.stringify(alias)}.`);
                return;
              }
              if (aliases.some((existing) => registryKey(existing) === aliasKey)) {
                errors.push(`${aliasWhere} is duplicated: ${JSON.stringify(alias)}.`);
                return;
              }
              const canonicalOwner = teamOwner.get(aliasKey);
              if (canonicalOwner) {
                errors.push(
                  `${aliasWhere} ${JSON.stringify(alias)} is already a canonical team name in this league (${canonicalOwner}).`
                );
                return;
              }
              const previousAliasOwner = aliasOwner.get(aliasKey);
              if (previousAliasOwner) {
                errors.push(
                  `${aliasWhere} ${JSON.stringify(alias)} is already an alias of ${JSON.stringify(previousAliasOwner)} in this league.`
                );
                return;
              }
              aliases.push(alias);
              aliasOwner.set(aliasKey, name);
            });
          }
        }
        teams.push({ name, aliases });
      });
    }
    totalTeams += teams.length;
    leagues.push({ league, leagueAliases, teams });
  });
  if (errors.length > 0) return fail();
  if (leagues.length === 0) {
    warnings.push("Registry has no leagues yet \u2014 scans will not be corrected.");
  } else if (totalTeams === 0) {
    warnings.push("Registry has leagues but no team names yet.");
  }
  return {
    ok: true,
    registry: { schemaVersion: 1, updatedAt, leagues },
    errors,
    warnings
  };
}
function shaOf(registry) {
  return crypto.createHash("sha1").update(JSON.stringify(registry)).digest("hex");
}
function failedLoad(file, source, errors) {
  return {
    ok: false,
    registry: null,
    errors,
    warnings: [],
    source,
    file,
    modifiedAt: null,
    sha: "",
    stale: false
  };
}
function readRegistry(options = {}) {
  const file = path.resolve(options.file || process.env.TEAM_NAMES_FILE || DEFAULT_REGISTRY_FILE);
  let text = null;
  let modifiedAt = null;
  let readError = "";
  try {
    const stat = fs.statSync(file);
    text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
    modifiedAt = stat.mtime.toISOString();
  } catch (err) {
    readError = `Could not read ${file}: ${err.message}`;
  }
  if (text === null) {
    if (options.fallbackToBundled === false) {
      return failedLoad(file, "file", [readError || `Registry file not found: ${file}`]);
    }
    const validation2 = validateRegistry(team_names_default);
    return {
      ...validation2,
      source: "bundled",
      file: null,
      modifiedAt: null,
      sha: validation2.registry ? shaOf(validation2.registry) : "",
      stale: false
    };
  }
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (err) {
    return {
      ...failedLoad(file, "file", [`${file} is not valid JSON: ${err.message}`]),
      modifiedAt
    };
  }
  const validation = validateRegistry(raw);
  return {
    ...validation,
    source: "file",
    file,
    modifiedAt,
    sha: validation.registry ? shaOf(validation.registry) : "",
    stale: false
  };
}
var lastGood = null;
function loadRegistry(options = {}) {
  const requestedFile = path.resolve(
    options.file || process.env.TEAM_NAMES_FILE || DEFAULT_REGISTRY_FILE
  );
  const result = readRegistry(options);
  if (result.ok && result.registry) {
    lastGood = result;
    return result;
  }
  if (lastGood && (lastGood.source === "bundled" || lastGood.file === requestedFile)) {
    return { ...lastGood, stale: true, errors: result.errors };
  }
  return result;
}

// server.ts
var Type = {
  STRING: "STRING",
  NUMBER: "NUMBER",
  INTEGER: "INTEGER",
  BOOLEAN: "BOOLEAN",
  ARRAY: "ARRAY",
  OBJECT: "OBJECT"
};
function moduleDirname() {
  try {
    const url = typeof import.meta !== "undefined" ? import.meta.url : void 0;
    if (typeof url === "string" && url.startsWith("file:")) {
      return path2.dirname(fileURLToPath(url));
    }
  } catch {
  }
  return process.cwd();
}
var __dirname = moduleDirname();
function secretEqual(a, b) {
  const left = createHash("sha256").update(a, "utf8").digest();
  const right = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(left, right);
}
function asyncRoute(handler) {
  return (req, res, next) => {
    void handler(req, res, next).catch(next);
  };
}
try {
  dotenv.config({ path: path2.resolve(__dirname, ".env") });
  const envLocalPath = path2.resolve(__dirname, ".env.local");
  if (fs2.existsSync(envLocalPath)) {
    dotenv.config({ path: envLocalPath, override: true });
  }
} catch (err) {
  console.warn("[server] skipped .env loading:", err?.message);
}
var DEFAULT_OPENROUTER_MODEL = "google/gemini-3.8-flash";
function serverApiKeysAllowed() {
  const explicit = String(process.env.ALLOW_SERVER_API_KEY || "").trim().toLowerCase();
  if (explicit === "true" || explicit === "1" || explicit === "yes") return true;
  if (explicit === "false" || explicit === "0" || explicit === "no") return false;
  return !process.env.VERCEL;
}
function resolveGeminiKey(customApiKey) {
  const ownKey = String(customApiKey || "").trim();
  const serverKey = serverApiKeysAllowed() ? String(process.env.GEMINI_API_KEY || "").trim() : "";
  const key = ownKey || serverKey;
  if (!key || key === "MY_GEMINI_API_KEY") {
    return "";
  }
  return key;
}
function resolveOpenRouterKey(customApiKey) {
  const ownKey = String(customApiKey || "").trim();
  const serverKey = serverApiKeysAllowed() ? String(process.env.OPENROUTER_API_KEY || "").trim() : "";
  return ownKey || serverKey;
}
function resolveOpenRouterModel(customModel) {
  return (customModel || process.env.OPENROUTER_MODEL || "").trim() || DEFAULT_OPENROUTER_MODEL;
}
var DEFAULT_OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
function badRequestError(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}
function resolveOpenRouterEndpoint(customEndpoint) {
  const raw = (customEndpoint || process.env.OPENROUTER_BASE_URL || "").trim();
  if (!raw) return DEFAULT_OPENROUTER_ENDPOINT;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("Invalid endpoint protocol");
    }
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    if (cleanPath.endsWith("/chat/completions")) {
      return parsed.toString().replace(/\/+$/, "");
    }
    if (cleanPath === "" || cleanPath === "/") {
      parsed.pathname = "/api/v1/chat/completions";
      return parsed.toString();
    }
    parsed.pathname = `${cleanPath}/chat/completions`;
    return parsed.toString();
  } catch {
    throw badRequestError("Invalid OpenRouter / OpenAI-compatible Endpoint URL.");
  }
}
function ipv4ToInt(address) {
  const parts = address.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = value * 256 + octet;
  }
  return value >>> 0;
}
var BLOCKED_IPV4_RANGES = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4]
];
function isBlockedIpv4(address) {
  const value = ipv4ToInt(address);
  if (value === null) return false;
  return BLOCKED_IPV4_RANGES.some(([base, prefix]) => {
    const baseValue = ipv4ToInt(base);
    if (baseValue === null) return false;
    const mask = prefix === 0 ? 0 : 4294967295 << 32 - prefix >>> 0;
    return (value & mask) >>> 0 === (baseValue & mask) >>> 0;
  });
}
function isBlockedIp(address) {
  const value = address.trim().toLowerCase().replace(/^\[|\]$/g, "").split("%")[0];
  if (!value) return true;
  if (value.includes(".")) {
    const tail = value.slice(value.lastIndexOf(":") + 1);
    if (ipv4ToInt(tail) !== null) return isBlockedIpv4(tail);
    return isBlockedIpv4(value);
  }
  if (value === "::" || value === "::1") return true;
  if (value.startsWith("fc") || value.startsWith("fd")) return true;
  if (/^fe[89ab]/.test(value)) return true;
  if (value.startsWith("ff")) return true;
  return false;
}
function isIpLiteral(hostname) {
  return hostname.includes(":") || ipv4ToInt(hostname) !== null;
}
async function assertSafeEndpoint(endpoint) {
  const parsed = new URL(endpoint);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw badRequestError("Only http(s) endpoints are allowed.");
  }
  if (parsed.username || parsed.password) {
    throw badRequestError("Credentials in the endpoint URL are not allowed.");
  }
  const hostname = parsed.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  const allowPrivate = /^(1|true|yes|on)$/i.test(String(process.env.ALLOW_PRIVATE_AI_ENDPOINTS || ""));
  const allowedHosts = String(process.env.OPENROUTER_ALLOWED_HOSTS || "").split(",").map((host) => host.trim().toLowerCase()).filter(Boolean);
  if (allowedHosts.length > 0 && !allowedHosts.some((host) => hostname === host || hostname.endsWith(`.${host}`))) {
    throw badRequestError(`Endpoint host "${hostname}" is not in OPENROUTER_ALLOWED_HOSTS.`);
  }
  if (allowPrivate) return;
  let addresses;
  if (isIpLiteral(hostname)) {
    addresses = [hostname];
  } else {
    try {
      const records = await dns.lookup(hostname, { all: true, verbatim: true });
      addresses = records.map((record) => record.address);
    } catch {
      throw badRequestError(`Endpoint host "${hostname}" could not be resolved.`);
    }
  }
  if (addresses.length === 0) {
    throw badRequestError(`Endpoint host "${hostname}" could not be resolved.`);
  }
  if (addresses.some(isBlockedIp)) {
    throw badRequestError(
      "Endpoint host resolves to a private, loopback or link-local address. Set ALLOW_PRIVATE_AI_ENDPOINTS=true only when you trust a local model server."
    );
  }
}
function parseJsonStrict(rawText, contextLabel) {
  const cleaned = rawText.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    console.error(
      `JSON parse failed (${contextLabel}) \u2014 ${cleaned.length} chars:`,
      cleaned.slice(0, 400)
    );
    throw new Error(`AI response format invalid during ${contextLabel}. Please try scanning again.`);
  }
}
function extractProviderError(err) {
  const candidates = [err?.message, err?.error?.message, err?.toString?.()].filter((v) => typeof v === "string" && v.trim().startsWith("{"));
  for (const raw of candidates) {
    try {
      const parsed = JSON.parse(raw);
      const inner = parsed?.error ?? parsed;
      if (inner && typeof inner.message === "string") {
        return {
          code: typeof inner.code === "number" ? inner.code : void 0,
          message: inner.message,
          status: typeof inner.status === "string" ? inner.status : void 0
        };
      }
    } catch {
    }
  }
  return null;
}
function describeFetchFailure(err, target = "the AI provider") {
  const cause = err?.cause || err;
  const code = String(cause?.code || err?.code || "").trim();
  const message = String(cause?.message || err?.message || "").trim();
  const host = (() => {
    const match = /https?:\/\/([^/\s"']+)/i.exec(message);
    return match ? match[1] : "";
  })();
  const map = {
    ENOTFOUND: "DNS lookup failed \u2014 check your internet, DNS or VPN.",
    EAI_AGAIN: "DNS lookup timed out \u2014 check your internet or VPN.",
    ECONNREFUSED: "Connection refused \u2014 a firewall, proxy or VPN is blocking the request.",
    ECONNRESET: "Connection reset \u2014 the network dropped the request (VPN/proxy or firewall).",
    ETIMEDOUT: "Connection timed out \u2014 the network is slow or blocked.",
    EHOSTUNREACH: "Host unreachable \u2014 check your internet or VPN.",
    UND_ERR_CONNECT_TIMEOUT: "Connection timed out \u2014 check your internet connection or VPN.",
    CERT_HAS_EXPIRED: "TLS certificate expired \u2014 check your proxy or antivirus.",
    DEPTH_ZERO_SELF_SIGNED_CERT: "TLS certificate error \u2014 a proxy or antivirus is intercepting HTTPS.",
    SELF_SIGNED_CERT_IN_CHAIN: "TLS certificate error \u2014 a proxy or antivirus is intercepting HTTPS.",
    ERR_TLS_CERT_ALTNAME_INVALID: "TLS certificate does not match the host."
  };
  const detail = map[code];
  if (detail) return `Could not reach ${target}: ${detail}`;
  if (code) return `Could not reach ${target} (${code}) \u2014 check your internet connection or VPN.`;
  return `Could not reach ${target} \u2014 check your internet connection or VPN.`;
}
function isNetworkFailure(err) {
  const text = `${err?.message || ""} ${err?.cause?.message || ""} ${err?.cause?.code || err?.code || ""}`;
  if (!text.trim() || err?.status && Number(err.status) >= 400 && Number(err.status) < 600) return false;
  return /fetch failed|ECONNREFUSED|ECONNRESET|ENOTFOUND|EAI_AGAIN|ETIMEDOUT|EHOSTUNREACH|UND_ERR_|socket hang up|network\b|SSL|TLS|certificate/i.test(
    text
  );
}
function toApiError(err) {
  if (err?.provider === "openrouter") {
    const rawStatus = Number(err?.status) || 502;
    const status = rawStatus >= 400 && rawStatus < 500 ? rawStatus : 502;
    return { status, message: `OpenRouter: ${err?.message || "request failed."}` };
  }
  if (err?.network || !err?.status && isNetworkFailure(err)) {
    return { status: 502, message: describeFetchFailure(err, "Gemini") };
  }
  const providerError = extractProviderError(err);
  if (!providerError) {
    const status = Number(err?.status || err?.statusCode) || 502;
    return { status, message: err?.message || "AI provider request failed." };
  }
  const { code, message, status: providerStatus } = providerError;
  const isModelMissing = /no longer available|not found|not supported|does not exist/i.test(message);
  const isAuthError = /api key not valid|unauthenticated|permission|unauthorized|invalid api key/i.test(message);
  const retryAfter = message.match(/retry in ([\d.]+)s/i);
  if (isModelMissing) {
    const suggested = message.match(/use (?:models\/)?([a-z0-9.\-]+gemini[a-z0-9.\-]*)/i);
    const suggestion = suggested ? ` Suggested model: ${suggested[1].replace(/^models\//, "")} \u2014 set GEMINI_MODELS in .env to use it.` : " Set GEMINI_MODELS in .env to a currently available model.";
    return {
      status: 502,
      message: `Gemini model unavailable: ${message}${suggestion}`
    };
  }
  if (isAuthError) {
    return { status: 401, message: `Gemini API key rejected: ${message}` };
  }
  if (code === 429 || providerStatus === "RESOURCE_EXHAUSTED") {
    return {
      status: 429,
      message: retryAfter ? `Gemini \u1000\u102D\u102F \u101A\u102C\u101A\u102E \u1019\u1001\u1031\u102B\u103A\u1014\u102D\u102F\u1004\u103A\u1015\u102B \u2014 ${Math.ceil(Number(retryAfter[1]))} \u1005\u1000\u1039\u1000\u1014\u1037\u103A\u101C\u1031\u102C\u1000\u103A\u1014\u1031\u102C\u1000\u103A \u1011\u1015\u103A\u1005\u1019\u103A\u1038\u1015\u102B\u104A \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A \u1006\u1000\u103A\u1010\u1004\u103A\u1019\u103E OpenRouter \u101E\u102D\u102F\u1037 \u1015\u103C\u1031\u102C\u1004\u103A\u1038\u1015\u102B\u104B` : "Gemini \u1000\u102D\u102F \u101A\u102C\u101A\u102E \u1019\u1001\u1031\u102B\u103A\u1014\u102D\u102F\u1004\u103A\u1015\u102B \u2014 \u1014\u1031\u102C\u1000\u103A\u1019\u103E \u1011\u1015\u103A\u1005\u1019\u103A\u1038\u1015\u102B\u104A \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A \u1006\u1000\u103A\u1010\u1004\u103A\u1019\u103E OpenRouter \u101E\u102D\u102F\u1037 \u1015\u103C\u1031\u102C\u1004\u103A\u1038\u1015\u102B\u104B"
    };
  }
  return { status: 502, message: `Gemini request failed: ${message}` };
}
var DEFAULT_GEMINI_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite"
];
function resolveGeminiModels() {
  const configured = (process.env.GEMINI_MODELS || "").split(",").map((m) => m.trim()).filter(Boolean);
  return configured.length > 0 ? configured : DEFAULT_GEMINI_MODELS;
}
function getTeamNameModelChain() {
  const configured = (process.env.TEAM_NAME_MODELS || "").split(",").map((m) => m.trim()).filter(Boolean);
  if (configured.length > 0) return configured;
  const base = [...getGeminiModelChain()];
  base.sort((a, b) => Number(/lite/.test(b)) - Number(/lite/.test(a)));
  return base;
}
var RETIRED_MODEL_TTL_MS = 30 * 60 * 1e3;
var retiredModels = /* @__PURE__ */ new Map();
var slowModelMs = Math.max(3e3, Number(process.env.SLOW_MODEL_MS || 15e3));
var modelChain = null;
function isRetiredModel(model) {
  const retiredAt = retiredModels.get(model);
  if (retiredAt === void 0) return false;
  if (Date.now() - retiredAt < RETIRED_MODEL_TTL_MS) return true;
  retiredModels.delete(model);
  return false;
}
function getGeminiModelChain() {
  if (!modelChain) {
    modelChain = resolveGeminiModels();
  }
  modelChain = modelChain.filter((m) => !isRetiredModel(m));
  return modelChain.length > 0 ? modelChain : resolveGeminiModels();
}
function rememberSlowModel(model, elapsedMs) {
  const chain = getGeminiModelChain();
  const index = chain.indexOf(model);
  if (index < 0 || index >= chain.length - 1 || elapsedMs < slowModelMs) return;
  console.warn(`Model ${model} took ${elapsedMs}ms; moving it after ${chain[index + 1]} in the fallback chain.`);
  modelChain = [...chain.slice(0, index), ...chain.slice(index + 1), model];
}
var SCAN_MODE_PRESETS = {
  fast: {
    models: ["gemini-3.5-flash-lite", "gemini-3.6-flash"],
    thinkingLevel: "minimal",
    fastFallback: true
  },
  balanced: {
    models: ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash"],
    thinkingLevel: "minimal",
    fastFallback: true
  },
  accurate: {
    models: ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"],
    thinkingLevel: "medium",
    fastFallback: false
  }
};
var FAILOVER_AFTER_MS = Math.max(5e3, Number(process.env.SCAN_MODEL_FAILOVER_MS || 15e3));
function resolveScanMode(value) {
  const mode = String(value || "").toLowerCase();
  if (mode === "fast" || mode === "balanced" || mode === "accurate") return mode;
  const fromEnv = String(process.env.SCAN_MODE || "").toLowerCase();
  if (fromEnv === "fast" || fromEnv === "balanced" || fromEnv === "accurate") return fromEnv;
  return "balanced";
}
var MINIMAL_CAPABLE = /gemini-3\.(5|6|7)-flash|flash-lite|flash-preview/;
function thinkingConfigFor(model, level) {
  if (/^gemini-2\.5/.test(model)) {
    return level === "minimal" || level === "low" ? { thinkingBudget: 0 } : { thinkingBudget: 1024 };
  }
  const safeLevel = level === "minimal" && !MINIMAL_CAPABLE.test(model) ? "low" : level;
  return { thinkingLevel: safeLevel };
}
var GEMINI_RETRYABLE_STATUSES = /* @__PURE__ */ new Set([500, 502, 503, 504]);
var GEMINI_FAILOVER_STATUSES = /* @__PURE__ */ new Set([400, 404, 422]);
function toTimeoutError(model) {
  const timeoutError = new Error(`Gemini model ${model} timed out.`);
  timeoutError.status = 504;
  return timeoutError;
}
async function callGeminiModel(ai, params, model, thinkingLevel, timeoutMs = Number(process.env.GEMINI_TIMEOUT_MS || 6e4)) {
  const config = { ...params?.config, thinkingConfig: thinkingConfigFor(model, thinkingLevel) };
  const startedAt = Date.now();
  const request = ai.models.generateContent({ ...params, model, config });
  request.then(() => rememberSlowModel(model, Date.now() - startedAt)).catch(() => {
  });
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(toTimeoutError(model)), timeoutMs);
  });
  try {
    return await Promise.race([request, deadline]);
  } catch (err) {
    if (err?.status === 504) throw err;
    if (isNetworkFailure(err)) {
      err.network = true;
      throw err;
    }
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
async function callGeminiWithRetry(ai, params, options = {}) {
  const models = options.models ?? getGeminiModelChain();
  const thinkingLevel = options.thinkingLevel ?? "low";
  const maxRetries = options.maxRetries ?? 2;
  const totalBudgetMs = options.totalBudgetMs ?? Number(process.env.SCAN_TIMEOUT_MS || 5e4);
  const chainStartedAt = Date.now();
  const requestTimeoutMs = options.timeoutMs ?? Number(process.env.GEMINI_TIMEOUT_MS || 6e4);
  let lastError = null;
  let wifiPauseAlready = false;
  for (let index = 0; index < models.length; index++) {
    const model = models[index];
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      const spent = Date.now() - chainStartedAt;
      if (spent > totalBudgetMs) {
        const budgetError = new Error(
          `Scan exceeded ${Math.round(totalBudgetMs / 1e3)}s (tried ${models.join(", ")}). Try Fast mode or retry later.`
        );
        budgetError.status = 504;
        throw budgetError;
      }
      try {
        const remainingBudget = totalBudgetMs - spent;
        const attemptTimeout = Math.max(1500, Math.min(remainingBudget, requestTimeoutMs));
        const request = callGeminiModel(ai, params, model, thinkingLevel, attemptTimeout);
        const nextModel = models[index + 1];
        let hedgedTimer;
        let hedge;
        if (options.hedgeMs && nextModel) {
          hedge = new Promise((resolve, reject) => {
            hedgedTimer = setTimeout(() => {
              console.warn(`Model ${model} still running after ${options.hedgeMs}ms; starting ${nextModel} in parallel.`);
              const hedgeBudget = Math.max(
                1500,
                Math.min(totalBudgetMs - (Date.now() - chainStartedAt), requestTimeoutMs)
              );
              callGeminiModel(ai, params, nextModel, thinkingLevel, hedgeBudget).then(
                (response) => resolve({ response, model: nextModel }),
                reject
              );
            }, options.hedgeMs);
          });
        }
        try {
          const winner = hedge ? await Promise.race([
            request.then((response) => ({ response, model })),
            hedge
          ]) : { response: await request, model };
          if (winner.model !== model) {
            console.warn(`Gemini answered with hedged model ${winner.model}.`);
          }
          return winner.response;
        } finally {
          if (hedgedTimer) clearTimeout(hedgedTimer);
        }
      } catch (err) {
        lastError = err;
        const status = Number(err?.status ?? err?.code);
        const message2 = String(err?.message || err);
        console.warn(
          `Model ${model} attempt ${attempt}/${maxRetries} failed (${status || "no status"}):`,
          message2.slice(0, 300)
        );
        if (err?.network) {
          if (attempt < maxRetries && !wifiPauseAlready) {
            wifiPauseAlready = true;
            await new Promise((resolve) => setTimeout(resolve, 400));
            continue;
          }
          throw err;
        }
        const authFailure = status === 401 || status === 403 || /api key not valid|invalid api key|unauthenticated|permission denied|unauthorized/i.test(message2);
        if (authFailure) {
          throw err;
        }
        if (status === 429) {
          break;
        }
        if (GEMINI_FAILOVER_STATUSES.has(status) || status === 504) {
          if (status === 404) retiredModels.set(model, Date.now());
          break;
        }
        if (GEMINI_RETRYABLE_STATUSES.has(status) && attempt < maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
          continue;
        }
        break;
      }
    }
  }
  const message = String(lastError?.message || "");
  if (/404|not found|no longer available/i.test(message)) {
    throw new Error(
      `Gemini model unavailable (tried: ${models.join(", ")}). Set GEMINI_MODELS in .env to a model your key can use \u2014 see https://ai.google.dev/gemini-api/docs/models. Detail: ${message}`
    );
  }
  throw lastError || new Error("All Gemini models are currently unavailable. Please try again in a moment.");
}
function describeOpenRouterError(data, status) {
  const message = String(data?.error?.message || "").trim() || `OpenRouter API error (HTTP ${status})`;
  const meta = data?.error?.metadata || {};
  const details = [];
  const push = (value) => {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    if (text && !details.includes(text)) details.push(text);
  };
  const provider = String(meta.provider_name || "").trim();
  if (provider) push(`provider: ${provider}`);
  push(meta.raw);
  const previous = Array.isArray(meta.previous_errors) ? meta.previous_errors : [];
  for (const attempt of previous) {
    const attemptProvider = String(attempt?.provider_name || "").trim();
    const attemptRaw = String(attempt?.raw || attempt?.message || "").trim();
    if (attemptRaw) push(attemptProvider ? `${attemptProvider}: ${attemptRaw}` : attemptRaw);
  }
  push(meta.remedy_hint);
  const detail = details.join(" | ");
  const combined = detail ? `${message} \u2014 ${detail}` : message;
  return combined.length > 900 ? `${combined.slice(0, 900)}\u2026` : combined;
}
function isFreeOpenRouterModel(modelId) {
  const id = String(modelId || "").trim().toLowerCase();
  return /:free(?:$|[:/])/.test(id) || id === "openrouter/free" || id === "openrouter/auto";
}
function modelAcceptsImages(modelId) {
  const id = String(modelId || "").trim().toLowerCase();
  if (id === "openrouter/free" || id === "openrouter/auto") return true;
  if (/vision|vl\b|gemma-3|\bgemini\b|\bgpt-4o\b|\bclaude\b|pixtral|llava|qwen2\.5-vl|qwen3-vl|-vl-|llama-4-(scout|maverick)|mistral-small|internvl|glm-4v|step-1o|minicpm|nanonets|moondream/.test(id)) return true;
  return !/deepseek|llama-3\.(1|2|3)-|qwen[23]-(7b|14b|32b|72b|235b)|mistral-7b|mixtral|phi-|gemma-2|hermes|dolphin|nous/i.test(id);
}
function extractOpenRouterContent(data) {
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map((part) => typeof part === "string" ? part : String(part?.text ?? "")).join("");
  }
  return "";
}
var OPENROUTER_FREE_FALLBACKS = [
  "deepseek-v4.1-flash-1214-free",
  "openrouter/free",
  "google/gemma-3-27b-it:free",
  "meta-llama/llama-3.2-11b-vision-instruct:free",
  "qwen/qwen2.5-vl-72b-instruct:free"
];
var OPENROUTER_PAID_FALLBACKS = [
  "google/gemini-2.5-flash",
  "google/gemini-2.0-flash-001",
  "openai/gpt-4o-mini"
];
function getOpenRouterModelChain(selected) {
  const primary = String(selected || "").trim() || DEFAULT_OPENROUTER_MODEL;
  const free = isFreeOpenRouterModel(primary);
  const fallbacks = free ? OPENROUTER_FREE_FALLBACKS : OPENROUTER_PAID_FALLBACKS;
  const chain = [primary];
  for (const model of fallbacks) {
    if (!chain.includes(model)) chain.push(model);
  }
  return chain.slice(0, 4);
}
var OPENROUTER_RETRYABLE_STATUS = /* @__PURE__ */ new Set([408, 409, 425, 429, 502, 503, 504]);
function describeOpenRouterTimeout(model, timeoutMs) {
  return `OpenRouter \u1000 ${Math.round(timeoutMs / 1e3)} \u1005\u1000\u1039\u1000\u1014\u1037\u103A\u1021\u1010\u103D\u1004\u103A\u1038 \u1021\u1016\u103C\u1031\u1019\u1015\u103C\u1014\u103A\u1015\u102B (model: ${model})\u104B \u1014\u1031\u102C\u1000\u103A\u1019\u103E \u1011\u1015\u103A\u1005\u1019\u103A\u1038\u1015\u102B \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A \u1015\u102D\u102F\u1019\u103C\u1014\u103A\u101E\u1031\u102C model \u101B\u103D\u1031\u1038\u1015\u102B\u104B`;
}
async function callOpenRouterModel(opts) {
  const { apiKey, messages, model, targetUrl, maxTokens, timeoutMs, initialDisableReasoning, effectiveEffort } = opts;
  const attempt = async (disableReasoning) => {
    let resp;
    try {
      resp = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: maxTokens,
          response_format: { type: "json_object" },
          // OpenRouter's unified reasoning control; providers that don't
          // support it ignore the field instead of failing the request.
          reasoning: disableReasoning ? { enabled: false } : { effort: effectiveEffort }
        }),
        signal: AbortSignal.timeout(timeoutMs)
      });
    } catch (fetchErr) {
      if (fetchErr?.name === "TimeoutError" || fetchErr?.name === "AbortError") {
        const timeoutErr = new Error(describeOpenRouterTimeout(model, timeoutMs));
        timeoutErr.provider = "openrouter";
        timeoutErr.status = 504;
        throw timeoutErr;
      }
      const netErr = new Error(`OpenRouter \u101E\u102D\u102F\u1037 \u1001\u103B\u102D\u1010\u103A\u1006\u1000\u103A\u104D\u1019\u101B\u1015\u102B (${model}): ${fetchErr?.message || fetchErr}`);
      netErr.provider = "openrouter";
      netErr.status = 502;
      netErr.fatal = true;
      throw netErr;
    }
    const data2 = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const err = new Error(describeOpenRouterError(data2, resp.status));
      err.provider = "openrouter";
      err.status = resp.status;
      err.providerCode = data2?.error?.code;
      err.retryable = OPENROUTER_RETRYABLE_STATUS.has(resp.status);
      throw err;
    }
    return data2;
  };
  let data;
  try {
    data = await attempt(initialDisableReasoning);
  } catch (err) {
    if (initialDisableReasoning && err?.status === 400 && /reasoning is mandatory/i.test(err.message)) {
      data = await attempt(false);
    } else {
      throw err;
    }
  }
  let content = extractOpenRouterContent(data);
  if (!content && !initialDisableReasoning) {
    try {
      data = await attempt(true);
      content = extractOpenRouterContent(data);
    } catch (retryErr) {
      const mandatory = retryErr?.status === 400 && /reasoning is mandatory/i.test(String(retryErr?.message || ""));
      if (!mandatory) throw retryErr;
    }
  }
  if (!content) {
    const finish = data?.choices?.[0]?.finish_reason;
    const completionTokens = data?.usage?.completion_tokens;
    const err = new Error(
      "OpenRouter returned an empty response" + (finish ? ` (finish_reason: ${finish})` : "") + (completionTokens ? ` \u2014 ${completionTokens} completion tokens used` : "") + "."
    );
    err.provider = "openrouter";
    err.status = 502;
    err.retryable = true;
    throw err;
  }
  return content;
}
async function callOpenRouter(apiKey, messages, model = DEFAULT_OPENROUTER_MODEL, endpointUrl = DEFAULT_OPENROUTER_ENDPOINT, reasoningEffort = "low") {
  const targetUrl = resolveOpenRouterEndpoint(endpointUrl);
  await assertSafeEndpoint(targetUrl);
  const selectedModel = resolveOpenRouterModel(model);
  const configuredMaxTokens = Number(process.env.OPENROUTER_MAX_TOKENS || 16e3);
  const maxTokens = Number.isFinite(configuredMaxTokens) && configuredMaxTokens > 0 ? configuredMaxTokens : 16e3;
  const configuredCallTimeout = Number(process.env.OPENROUTER_TIMEOUT_MS || 3e4);
  const callTimeoutMs = Number.isFinite(configuredCallTimeout) && configuredCallTimeout > 0 ? configuredCallTimeout : 3e4;
  const totalBudgetMs = Number(process.env.SCAN_TIMEOUT_MS || 55e3);
  const reasoningOverride = String(process.env.OPENROUTER_REASONING || "").trim().toLowerCase();
  const effortOverride = ["low", "medium", "high"].includes(reasoningOverride) ? reasoningOverride : null;
  const effectiveEffort = effortOverride || reasoningEffort;
  const chain = getOpenRouterModelChain(selectedModel);
  const hasImage = messages.some(
    (message) => Array.isArray(message.content) && message.content.some((part) => part?.type === "image_url")
  );
  const startedAt = Date.now();
  const tried = [];
  let lastError = null;
  for (let index = 0; index < chain.length; index += 1) {
    const model2 = chain[index];
    if (hasImage && index > 0 && !modelAcceptsImages(model2)) {
      console.warn(`[openrouter] skipping ${model2}: text-only model, the request has an image`);
      continue;
    }
    const remaining = totalBudgetMs - (Date.now() - startedAt);
    if (remaining < 3e3) break;
    tried.push(model2);
    const timeoutMs = Math.min(callTimeoutMs, remaining);
    const initialDisableReasoning = reasoningOverride === "off" || reasoningOverride === "false" || reasoningOverride === "0" ? true : effortOverride ? false : isFreeOpenRouterModel(model2);
    try {
      const content = await callOpenRouterModel({
        apiKey,
        messages,
        model: model2,
        targetUrl,
        maxTokens,
        timeoutMs,
        initialDisableReasoning,
        effectiveEffort
      });
      if (model2 !== chain[0]) {
        console.log(`[openrouter] ${chain[0]} failed, answered by fallback model ${model2} after ${Date.now() - startedAt}ms`);
      }
      return content;
    } catch (err) {
      lastError = err;
      if (err?.fatal) break;
      const retryable = err?.status === 504 || err?.retryable === true;
      if (!retryable) break;
      if (index < chain.length - 1) {
        console.warn(
          `[openrouter] ${model2} failed after ${Date.now() - startedAt}ms (${String(err?.message || err).slice(0, 120)}); trying ${chain[index + 1]}`
        );
      }
    }
  }
  if (lastError && tried.length > 1) {
    const suffix = ` (tried: ${tried.join(" \u2192 ")})`;
    const wrapped = new Error(`${String(lastError.message || lastError).slice(0, 300)}${suffix}`);
    wrapped.status = lastError.status;
    wrapped.provider = lastError.provider;
    throw wrapped;
  }
  throw lastError || badRequestError("OpenRouter could not be reached.");
}
function normalizeOddsToken(raw) {
  const value = String(raw ?? "").replace(/\s+/g, " ").trim();
  if (!value) return "";
  const zeroWater = value.match(/^(\d+|=)\s*([+\-=])$/);
  if (zeroWater) return `${zeroWater[1]} ${zeroWater[2]}`;
  const withWater = value.match(/^(\d+|=)\s*([+\-=])\s*(\d+)$/);
  if (withWater) return `${withWater[1]} ${withWater[2]}${withWater[3]}`;
  return value;
}
var BURMESE_RANGE = /[\u1000-\u109F]/;
var WEEKDAY_TOKEN = /\b(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i;
function stripStrayWeekday(raw) {
  const value = String(raw ?? "").trim();
  if (!value || !BURMESE_RANGE.test(value)) return value;
  if (!WEEKDAY_TOKEN.test(value)) return value;
  const stripped = value.replace(new RegExp(`[\\s,/-]*${WEEKDAY_TOKEN.source}\\s*$`, "i"), "").trim();
  return stripped || value;
}
function teamNameKey(raw) {
  return String(raw ?? "").normalize("NFC").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}
var scanResponseSchema = {
  type: Type.OBJECT,
  properties: {
    scannedMatches: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          league: { type: Type.STRING },
          time: { type: Type.STRING },
          homeTeam: { type: Type.STRING },
          awayTeam: { type: Type.STRING },
          handicap: { type: Type.STRING },
          awayOdds: { type: Type.STRING },
          homeHasArrow: { type: Type.BOOLEAN },
          awayHasArrow: { type: Type.BOOLEAN },
          goalLine: { type: Type.STRING },
          goalDown: { type: Type.STRING },
          overOdds: { type: Type.STRING },
          underOdds: { type: Type.STRING },
          prevHandicap: { type: Type.STRING },
          prevAwayOdds: { type: Type.STRING },
          prevGoalLine: { type: Type.STRING },
          prevGoalDown: { type: Type.STRING },
          prevOverOdds: { type: Type.STRING },
          prevUnderOdds: { type: Type.STRING }
        },
        // `required` is a *strong* hint for Gemini: optional keys are routinely
        // dropped from the output, which is why G ↓ used to come back empty.
        // Every column the table shows must be required.
        required: [
          "league",
          "time",
          "homeTeam",
          "awayTeam",
          "handicap",
          "goalLine",
          "goalDown",
          "awayOdds",
          "overOdds",
          "underOdds",
          "homeHasArrow",
          "awayHasArrow",
          "prevHandicap",
          "prevAwayOdds",
          "prevGoalLine",
          "prevGoalDown"
        ]
      }
    }
  },
  required: ["scannedMatches"]
};
var namesResponseSchema = {
  type: Type.OBJECT,
  properties: {
    names: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          index: { type: Type.NUMBER },
          homeTeam: { type: Type.STRING },
          awayTeam: { type: Type.STRING }
        },
        required: ["index", "homeTeam", "awayTeam"]
      }
    }
  },
  required: ["names"]
};
var localNamesPrompt = `You are reading ONLY the two team-name cells of a printed Burmese football odds sheet (\u1000\u103C\u1031\u1038\u1005\u102C\u101B\u103D\u1000\u103A).
Do NOT read odds, goal lines, times or arrows. Team names only.

Every match row has a LEFT team cell (home) and a RIGHT team cell (away), with the time column
between them. Number the match rows from the top of the list starting at 0, in printed order.
Skip league header rows and the footer line \u2014 they are not matches.

For every match row return:
  index     the 0-based row number
  homeTeam  the LEFT team cell, exactly as printed
  awayTeam  the RIGHT team cell, exactly as printed

Copy the Burmese spelling character by character. Do not translate, do not romanise, do not add or
drop letters, and never append an English word (such as a weekday) that is not printed in that cell.
If a cell is hard to read, return the closest exact glyphs you can see \u2014 never leave it blank.
Return ONLY valid JSON with key "names".`;
var teamListResponseSchema = {
  type: Type.OBJECT,
  properties: {
    teams: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          burmese: { type: Type.STRING },
          aliases: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["name", "burmese"]
      }
    }
  },
  required: ["teams"]
};
var compareResponseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING },
    matches: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          time: { type: Type.STRING },
          homeTeam: { type: Type.STRING },
          awayTeam: { type: Type.STRING },
          local: {
            type: Type.OBJECT,
            properties: {
              handicap: { type: Type.STRING },
              homeOdds: { type: Type.STRING },
              awayOdds: { type: Type.STRING },
              goalLine: { type: Type.STRING },
              goalDown: { type: Type.STRING },
              overOdds: { type: Type.STRING },
              underOdds: { type: Type.STRING }
            },
            required: ["handicap", "homeOdds", "awayOdds", "goalLine", "goalDown"]
          },
          online: {
            type: Type.OBJECT,
            properties: {
              handicap: { type: Type.STRING },
              homeOdds: { type: Type.STRING },
              awayOdds: { type: Type.STRING },
              goalLine: { type: Type.STRING },
              goalDown: { type: Type.STRING },
              overOdds: { type: Type.STRING },
              underOdds: { type: Type.STRING }
            },
            required: ["handicap", "homeOdds", "awayOdds", "goalLine", "goalDown"]
          },
          status: { type: Type.STRING },
          hasDiscrepancy: { type: Type.BOOLEAN },
          discrepancyNote: { type: Type.STRING }
        },
        required: ["id", "time", "homeTeam", "awayTeam", "local", "online", "status", "hasDiscrepancy", "discrepancyNote"]
      }
    }
  },
  required: ["summary", "matches"]
};
function createRateLimiter(name, windowMs, max) {
  const hits = /* @__PURE__ */ new Map();
  return (req, res, next) => {
    const now = Date.now();
    if (hits.size > 5e3) {
      for (const [key, entry2] of hits) {
        if (entry2.resetAt <= now) hits.delete(key);
      }
    }
    const client = req.ip || "unknown";
    const entry = hits.get(client);
    if (!entry || entry.resetAt <= now) {
      hits.set(client, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }
    entry.count += 1;
    if (entry.count > max) {
      res.setHeader("Retry-After", String(Math.ceil((entry.resetAt - now) / 1e3)));
      res.status(429).json({ error: `Too many ${name} requests. Please wait a moment and try again.` });
      return;
    }
    next();
  };
}
async function createApp(options = {}) {
  const app = express();
  if (process.env.VERCEL) app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "same-origin");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });
  const maxBodySize = String(process.env.MAX_JSON_BODY_SIZE || "6mb");
  app.use(express.json({ limit: maxBodySize }));
  app.use(express.urlencoded({ limit: maxBodySize, extended: true }));
  const scanLimiter = createRateLimiter("scan", 6e4, 12);
  const compareLimiter = createRateLimiter("compare", 6e4, 20);
  const testLimiter = createRateLimiter("connection test", 6e4, 30);
  const teamNamesLimiter = createRateLimiter("team names", 6e4, 120);
  const teamGenerationLimiter = createRateLimiter("team-list generation", 6e4, 5);
  const teamSheetWriteLimiter = createRateLimiter("team-list sheet writes", 6e4, 5);
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.get("/api/sheet-status", teamNamesLimiter, (_req, res) => {
    const configured = String(process.env.TEAM_SHEETS_WRITE_TOKEN || "").trim();
    const connected = Boolean(String(process.env.TEAM_SHEETS_WEB_APP_URL || "").trim() && configured);
    const saveMode = configured === "auto" ? "auto" : configured ? "key" : "";
    res.json({ ok: true, connected, saveMode });
  });
  app.get("/api/team-names", teamNamesLimiter, (req, res) => {
    const result = loadRegistry();
    if (!result.registry) {
      res.setHeader("Cache-Control", "no-store");
      return res.status(503).json({
        ok: false,
        errors: result.errors,
        source: result.source
      });
    }
    if (!result.stale) {
      const etag = `"${result.sha}"`;
      res.setHeader("ETag", etag);
      res.setHeader("Cache-Control", "no-cache");
      if (req.headers["if-none-match"] === etag) {
        return res.status(304).end();
      }
    } else {
      res.setHeader("Cache-Control", "no-store");
    }
    return res.json({
      ok: true,
      schemaVersion: result.registry.schemaVersion,
      updatedAt: result.registry.updatedAt,
      source: result.source,
      stale: result.stale,
      sha: result.sha,
      warnings: result.warnings,
      errors: result.errors,
      leagues: result.registry.leagues
    });
  });
  app.get("/api/team-name-providers", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    return res.json({
      ok: true,
      defaultProvider: String(process.env.TEAM_NAME_DEFAULT_PROVIDER || "gemini").toLowerCase() === "openrouter" ? "openrouter" : "gemini",
      serverOpenRouterConfigured: Boolean(String(process.env.OPENROUTER_API_KEY || "").trim()),
      serverGeminiConfigured: Boolean(String(process.env.GEMINI_API_KEY || "").trim())
    });
  });
  app.post("/api/generate-team-names", teamGenerationLimiter, async (req, res) => {
    try {
      const {
        league,
        season,
        customApiKey,
        apiProvider = "gemini",
        openRouterEndpoint,
        openRouterModel
      } = req.body;
      const leagueName = String(league || "").normalize("NFC").replace(/\s+/g, " ").trim();
      const seasonName = String(season || "").normalize("NFC").replace(/\s+/g, " ").trim();
      if (!leagueName || leagueName.length > 120) {
        return res.status(400).json({ error: "\u101C\u102D\u1002\u103A\u1021\u1019\u100A\u103A\u1000\u102D\u102F \u1016\u103C\u100A\u1037\u103A\u1015\u102B\u104B \u1021\u1019\u103B\u102C\u1038\u1006\u102F\u1036\u1038 \u1021\u1000\u1039\u1001\u101B\u102C \u1041\u1042\u1040 \u1016\u103C\u1005\u103A\u101B\u1015\u102B\u1019\u100A\u103A\u104B" });
      }
      if (seasonName.length > 40) {
        return res.status(400).json({ error: "\u101B\u102C\u101E\u102E\u1021\u1019\u100A\u103A\u101E\u100A\u103A \u1021\u1000\u1039\u1001\u101B\u102C \u1044\u1040 \u1011\u1000\u103A \u1019\u1000\u103B\u1031\u102C\u103A\u101B\u1015\u102B\u104B" });
      }
      if (apiProvider !== "gemini" && apiProvider !== "openrouter") {
        return res.status(400).json({ error: "AI \u101D\u1014\u103A\u1006\u1031\u102C\u1004\u103A\u1019\u103E\u102F \u101B\u103D\u1031\u1038\u1001\u103B\u101A\u103A\u1019\u103E\u102F \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B" });
      }
      const prompt = `Create a roster of the current teams in the football competition "${leagueName}"${seasonName ? ` for the ${seasonName} season` : ""}.
Return each club's official English name as "name" and its commonly used Burmese-script name as "burmese". Burmese values must be written in Myanmar script, not romanized. Also return "aliases" as a list of common short or alternate spellings in both English and Burmese (for example "Man Utd", "Man U", "\u1019\u1014\u103A\u101A\u1030" for Manchester United; "Man City", "\u1019\u1014\u103A\u1005\u102E\u1038\u1010\u102E\u1038" for Manchester City). Aliases are matched against scanned sheets, so do not repeat the main English or Burmese name. Include the full competition roster, not just famous clubs. Do not invent clubs or include coaches, national teams, or historical clubs that are not in the requested season. If the season is ambiguous, use the latest completed or currently active season you know and return your best-known roster for human review.
Return JSON only with this shape: {"teams":[{"name":"Arsenal","burmese":"\u1021\u102C\u1006\u1004\u103A\u1014\u101A\u103A","aliases":["Arsenal FC"]}]}. The user will review and edit every row before saving.`;
      let raw = "";
      if (apiProvider === "openrouter") {
        const key = resolveOpenRouterKey(customApiKey);
        if (!key) {
          return res.status(400).json({ error: "OpenRouter API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B \u1006\u1000\u103A\u1010\u1004\u103A\u1019\u103B\u102C\u1038\u1011\u1032\u1010\u103D\u1004\u103A \u1011\u100A\u1037\u103A\u1015\u102B\u104B" });
        }
        raw = await callOpenRouter(
          key,
          [
            { role: "system", content: "Return only valid JSON matching the requested schema. Do not use markdown fences." },
            { role: "user", content: prompt }
          ],
          openRouterModel,
          openRouterEndpoint,
          "low"
        );
      } else {
        const key = resolveGeminiKey(customApiKey);
        if (!key) {
          return res.status(400).json({ error: "Gemini API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B \u1006\u1000\u103A\u1010\u1004\u103A\u1019\u103B\u102C\u1038\u1011\u1032\u1010\u103D\u1004\u103A \u1011\u100A\u1037\u103A\u1015\u102B\u104B" });
        }
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ apiKey: key });
        const response = await callGeminiWithRetry(
          ai,
          {
            contents: { parts: [{ text: prompt }] },
            config: {
              responseMimeType: "application/json",
              responseSchema: teamListResponseSchema,
              systemInstruction: "You compile football club rosters and Burmese spellings. Return structured JSON only; the human will verify every suggestion."
            }
          },
          // Team-name generation is small compared with a sheet scan: a
          // large thinking model can sit for 90s without answering. Keep the
          // first reply short so the route fails over quickly and never leaves
          // the Team Names spinner waiting a minute or more.
          {
            models: getTeamNameModelChain(),
            thinkingLevel: "minimal",
            maxRetries: 1,
            // Keep the first response prompt: wait briefly for the primary and
            // then race the next model. A long per-model timeout was consuming
            // the whole chain budget on one slow model.
            timeoutMs: 2e4,
            totalBudgetMs: 35e3,
            hedgeMs: Math.min(Number(process.env.SCAN_MODEL_FAILOVER_MS || 4e3), 4e3)
          }
        );
        raw = response.text || "";
        if (!raw.trim()) {
          const fallback = response.text || response.parsed || response.output_text;
          raw = typeof fallback === "string" ? fallback : fallback ? JSON.stringify(fallback) : "";
        }
      }
      const normalizedRaw = String(raw || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();
      if (!normalizedRaw) {
        return res.status(502).json({ error: "AI \u1019\u103E \u1021\u101E\u1004\u103A\u1038\u1005\u102C\u101B\u1004\u103A\u1038 \u1021\u101C\u103D\u1010\u103A \u1015\u103C\u1014\u103A\u101C\u102C\u1015\u102B\u101E\u100A\u103A\u104B \u1011\u1015\u103A\u1019\u1036\u1000\u103C\u102D\u102F\u1038\u1005\u102C\u1038\u1015\u102B\u104B" });
      }
      let parsed;
      try {
        parsed = JSON.parse(normalizedRaw);
      } catch {
        const fenced = normalizedRaw.match(/```(?:json)?\s*([\s\S]*?)```/i);
        if (!fenced) {
          return res.status(502).json({ error: "AI \u1019\u103E \u1005\u102C\u101B\u1004\u103A\u1038\u1000\u102D\u102F \u1016\u1010\u103A\u101B\u103E\u102F\u1014\u102D\u102F\u1004\u103A\u101E\u1031\u102C \u1015\u102F\u1036\u1005\u1036\u1016\u103C\u1004\u1037\u103A \u1019\u101B\u101B\u103E\u102D\u1015\u102B\u104B \u1011\u1015\u103A\u1019\u1036\u1000\u103C\u102D\u102F\u1038\u1005\u102C\u1038\u1015\u102B\u104B" });
        }
        try {
          parsed = JSON.parse(fenced[1].trim());
        } catch {
          return res.status(502).json({ error: "AI \u1019\u103E \u1005\u102C\u101B\u1004\u103A\u1038\u1000\u102D\u102F \u1016\u1010\u103A\u101B\u103E\u102F\u1014\u102D\u102F\u1004\u103A\u101E\u1031\u102C \u1015\u102F\u1036\u1005\u1036\u1016\u103C\u1004\u1037\u103A \u1019\u101B\u101B\u103E\u102D\u1015\u102B\u104B \u1011\u1015\u103A\u1019\u1036\u1000\u103C\u102D\u102F\u1038\u1005\u102C\u1038\u1015\u102B\u104B" });
        }
      }
      if (!Array.isArray(parsed?.teams) || parsed.teams.length < 1 || parsed.teams.length > 200) {
        return res.status(502).json({ error: "AI \u1005\u102C\u101B\u1004\u103A\u1038\u1010\u103D\u1004\u103A \u1021\u101E\u1004\u103A\u1038\u1021\u101B\u1031\u1021\u1010\u103D\u1000\u103A \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B" });
      }
      const englishKeys = /* @__PURE__ */ new Set();
      const teams = [];
      for (const [index, item] of parsed.teams.entries()) {
        const name = String(item?.name || "").normalize("NFC").replace(/\s+/g, " ").trim();
        const burmese = String(item?.burmese || "").normalize("NFC").replace(/\s+/g, " ").trim();
        if (!name || name.length > 120 || !/[A-Za-z]/.test(name) || /^[=+\-@]/.test(name)) {
          return res.status(502).json({ error: `AI \u1005\u102C\u101B\u1004\u103A\u1038\u101B\u103E\u102D \u1021\u1004\u103A\u1039\u1002\u101C\u102D\u1015\u103A\u1021\u1019\u100A\u103A \u1014\u1036\u1015\u102B\u1010\u103A ${index + 1} \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B` });
        }
        if (!burmese || burmese.length > 120 || !/[\u1000-\u109F]/.test(burmese) || /^[=+\-@]/.test(burmese)) {
          return res.status(502).json({ error: `AI \u1005\u102C\u101B\u1004\u103A\u1038\u101B\u103E\u102D \u1019\u103C\u1014\u103A\u1019\u102C\u1021\u1019\u100A\u103A \u1014\u1036\u1015\u102B\u1010\u103A ${index + 1} \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B` });
        }
        const key = name.toLocaleLowerCase();
        if (englishKeys.has(key)) {
          return res.status(502).json({ error: `AI \u1005\u102C\u101B\u1004\u103A\u1038\u1010\u103D\u1004\u103A \u1011\u1015\u103A\u1014\u1031\u101E\u1031\u102C \u1021\u101E\u1004\u103A\u1038\u1021\u1019\u100A\u103A \u1015\u102B\u101B\u103E\u102D\u101E\u100A\u103A \u2014 ${name}` });
        }
        englishKeys.add(key);
        const rawAliases = Array.isArray(item?.aliases) ? item.aliases : typeof item?.aliases === "string" ? item.aliases.split(";") : [];
        const aliases = [];
        const seenAliases = /* @__PURE__ */ new Set([key, burmese.toLocaleLowerCase()]);
        for (const rawAlias of rawAliases) {
          const alias = String(rawAlias || "").normalize("NFC").replace(/\s+/g, " ").trim();
          const aliasKey = alias.toLocaleLowerCase();
          if (!alias || alias.length > 120 || /^[=+\-@]/.test(alias) || seenAliases.has(aliasKey)) continue;
          seenAliases.add(aliasKey);
          aliases.push(alias);
        }
        teams.push({ name, burmese, aliases });
      }
      return res.json({ league: leagueName, season: seasonName, teams });
    } catch (err) {
      console.error("Team-list generation error:", err);
      try {
        const apiError = toApiError(err);
        return res.status(apiError.status).json({ error: apiError.message });
      } catch (innerErr) {
        return res.status(500).json({ error: innerErr?.message || "AI \u1005\u102C\u101B\u1004\u103A\u1038\u1011\u102F\u1010\u103A\u101B\u102C\u1010\u103D\u1004\u103A \u1021\u1019\u103E\u102C\u1038\u1016\u103C\u1005\u103A\u1015\u103D\u102C\u1038\u101E\u100A\u103A\u104B" });
      }
    }
  });
  app.post("/api/save-team-names", teamSheetWriteLimiter, asyncRoute(async (req, res) => {
    const webAppUrl = String(process.env.TEAM_SHEETS_WEB_APP_URL || "").trim();
    const configuredToken = String(process.env.TEAM_SHEETS_WRITE_TOKEN || "").trim();
    const autoMode = configuredToken === "auto";
    if (!webAppUrl || !configuredToken) {
      return res.status(503).json({ error: "Google Sheet \u1001\u103B\u102D\u1010\u103A\u1006\u1000\u103A\u1019\u103E\u102F\u1000\u102D\u102F \u1006\u102C\u1017\u102C\u1010\u103D\u1004\u103A \u1019\u101E\u1010\u103A\u1019\u103E\u1010\u103A\u101B\u101E\u1031\u1038\u1015\u102B\u104B" });
    }
    const unlockToken = String(req.body?.unlockToken || "").trim();
    const suppliedToken = String(req.body?.approvalToken || "");
    const redeemUnlock = !autoMode && /^u1\./.test(unlockToken);
    if (!autoMode && !redeemUnlock) {
      const explicit = suppliedToken.trim();
      if (explicit && !secretEqual(configuredToken, explicit)) {
        return res.status(401).json({ error: "\u1021\u1010\u100A\u103A\u1015\u103C\u102F\u101E\u1031\u102C\u1037 \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B" });
      }
    }
    const league = String(req.body?.league || "").normalize("NFC").replace(/\s+/g, " ").trim();
    const rawTeams = req.body?.teams;
    if (!league || league.length > 120 || /^[=+\-@]/.test(league) || !Array.isArray(rawTeams) || rawTeams.length < 1 || rawTeams.length > 200) {
      return res.status(400).json({ error: "\u101C\u102D\u1002\u103A\u1021\u1019\u100A\u103A \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A \u1021\u101E\u1004\u103A\u1038\u1005\u102C\u101B\u1004\u103A\u1038 \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B" });
    }
    const seen = /* @__PURE__ */ new Set();
    const seenAliases = /* @__PURE__ */ new Map();
    const teams = [];
    const normalizedTeams = [];
    for (const [index, item] of rawTeams.entries()) {
      const name = String(item?.name || "").normalize("NFC").replace(/\s+/g, " ").trim();
      const burmese = String(item?.burmese || "").normalize("NFC").replace(/\s+/g, " ").trim();
      const key = name.toLocaleLowerCase();
      if (!name || name.length > 120 || !/[A-Za-z]/.test(name) || /^[=+\-@]/.test(name) || !burmese || burmese.length > 120 || !/[\u1000-\u109F]/.test(burmese) || /^[=+\-@]/.test(burmese) || seen.has(key)) {
        return res.status(400).json({ error: `\u1021\u1010\u100A\u103A\u1015\u103C\u102F\u101E\u102D\u1019\u103A\u1038\u1019\u100A\u1037\u103A \u1005\u102C\u101B\u1004\u103A\u1038\u101B\u103E\u102D \u1021\u1001\u103B\u1000\u103A\u1021\u101C\u1000\u103A \u1014\u1036\u1015\u102B\u1010\u103A ${index + 1} \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B` });
      }
      seen.add(key);
      const aliasKey = burmese.toLocaleLowerCase();
      if (seenAliases.has(aliasKey)) {
        return res.status(400).json({ error: `\u1011\u1015\u103A\u1014\u1031\u101E\u1031\u102C \u1019\u103C\u1014\u103A\u1019\u102C\u1021\u1019\u100A\u103A \u1015\u102B\u101B\u103E\u102D\u101E\u100A\u103A \u2014 ${burmese}` });
      }
      seenAliases.set(aliasKey, key);
      normalizedTeams.push({ name, burmese, key });
    }
    for (const [aliasKey, ownerKey] of seenAliases) {
      if (seen.has(aliasKey) && aliasKey !== ownerKey) {
        return res.status(400).json({ error: "\u1019\u103C\u1014\u103A\u1019\u102C\u1021\u1019\u100A\u103A\u1010\u1005\u103A\u1001\u102F\u101E\u100A\u103A \u1021\u1001\u103C\u102C\u1038\u1021\u101E\u1004\u103A\u1038\u104F \u1021\u1004\u103A\u1039\u1002\u101C\u102D\u1015\u103A\u1021\u1019\u100A\u103A\u1014\u103E\u1004\u1037\u103A \u1010\u1030\u1014\u1031\u101E\u100A\u103A\u104B" });
      }
    }
    for (const [index, item] of rawTeams.entries()) {
      const base = normalizedTeams[index];
      const rawAliases = Array.isArray(item?.aliases) ? item.aliases : typeof item?.aliases === "string" ? item.aliases.split(";") : [];
      const aliases = [];
      const ownKeys = /* @__PURE__ */ new Set([base.key, base.burmese.toLocaleLowerCase()]);
      for (const rawAlias of rawAliases) {
        const alias = String(rawAlias || "").normalize("NFC").replace(/\s+/g, " ").trim();
        const aliasKey = alias.toLocaleLowerCase();
        if (!alias || alias.length > 120 || /^[=+\-@]/.test(alias)) {
          return res.status(400).json({ error: `\u1021\u101E\u1004\u103A\u1038 ${index + 1} \u104F \u1021\u1001\u103C\u102C\u1038\u1021\u1019\u100A\u103A \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B` });
        }
        if (ownKeys.has(aliasKey)) continue;
        const owner = seenAliases.get(aliasKey) || (seen.has(aliasKey) ? aliasKey : "");
        if (owner && owner !== base.key) {
          return res.status(400).json({ error: `\u1021\u1001\u103C\u102C\u1038\u1021\u1019\u100A\u103A ${alias} \u101E\u100A\u103A \u1021\u1001\u103C\u102C\u1038\u1021\u101E\u1004\u103A\u1038\u1010\u1005\u103A\u101E\u1004\u103A\u1038\u1014\u103E\u1004\u1037\u103A \u1010\u1030\u1014\u1031\u101E\u100A\u103A\u104B` });
        }
        if (ownKeys.has(aliasKey)) continue;
        ownKeys.add(aliasKey);
        seenAliases.set(aliasKey, base.key);
        aliases.push(alias);
      }
      teams.push({ name: base.name, burmese: base.burmese, aliases });
    }
    let endpoint;
    try {
      endpoint = new URL(webAppUrl);
    } catch {
      return res.status(503).json({ error: "Google Sheet \u1001\u103B\u102D\u1010\u103A\u1006\u1000\u103A\u101C\u102D\u1015\u103A\u1005\u102C \u1019\u1019\u103E\u1014\u103A\u1015\u102B\u104B" });
    }
    const loopback = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(endpoint.hostname);
    const isDevEndpoint = process.env.NODE_ENV !== "production" && loopback;
    if (!isDevEndpoint && (endpoint.protocol !== "https:" || endpoint.hostname !== "script.google.com" || !endpoint.pathname.startsWith("/macros/s/"))) {
      return res.status(503).json({ error: "Apps Script Web App \u101C\u102D\u1015\u103A\u1005\u102C\u1000\u102D\u102F \u1019\u103E\u1014\u103A\u1000\u1014\u103A\u1005\u103D\u102C \u1011\u100A\u1037\u103A\u1015\u102B\u104B" });
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15e3);
    const endpointIsLoopback = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(endpoint.hostname);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(redeemUnlock ? { action: "save", mode: "open", unlock: unlockToken, league, teams } : { action: "save", token: configuredToken, league, teams }),
        redirect: endpointIsLoopback ? "manual" : "follow",
        signal: controller.signal
      });
      const raw = await response.text();
      let result = {};
      try {
        result = raw ? JSON.parse(raw) : {};
      } catch {
      }
      if (!response.ok || result?.ok !== true) {
        const looksLikeHtml = /^\s*</.test(raw);
        const message = looksLikeHtml ? "Apps Script \u1019\u103E JSON \u1019\u101F\u102F\u1010\u103A\u1018\u1032 \u101D\u1000\u103A\u1018\u103A\u1005\u102C\u1019\u103B\u1000\u103A\u1014\u103E\u102C \u1015\u103C\u1014\u103A\u101C\u102C\u101E\u100A\u103A\u104B Web App \u1000\u102D\u102F \u201CAnyone\u201D \u1016\u103C\u1004\u1037\u103A deploy \u1011\u102C\u1038\u1000\u103C\u1031\u102C\u1004\u103A\u1038 \u1005\u1005\u103A\u1015\u102B\u104B" : String(result?.error || `Google Sheet \u1000 HTTP ${response.status} \u1015\u103C\u1014\u103A\u1015\u1031\u1038\u101E\u100A\u103A\u104B`);
        const hint = result?.needsKey ? " Sheet \u101B\u103E\u1004\u103A\u1000 Apps Script \u1011\u1032 \u201C\u1021\u1010\u100A\u103A\u1015\u103C\u102F\u101E\u1031\u102C\u1037 \u1011\u100A\u1037\u103A\u1019\u100A\u103A\u201D \u1000\u102D\u102F \u1010\u1005\u103A\u1001\u102B \u1014\u103E\u102D\u1015\u103A\u1015\u1031\u1038\u101B\u1019\u100A\u103A\u104B" : "";
        return res.status(502).json({ error: (message + hint).slice(0, 400) });
      }
      return res.json({
        ok: true,
        mode: redeemUnlock ? "open" : autoMode ? "auto" : "key",
        ...typeof result.unlockToken === "string" && result.unlockToken ? { unlockToken: result.unlockToken } : {},
        addedTeams: Number(result.addedTeams) || 0,
        addedAliases: Number(result.addedAliases) || 0
      });
    } catch (err) {
      console.error("Google Sheet write error:", err);
      return res.status(502).json({ error: err?.name === "AbortError" ? "Google Sheet \u101E\u102D\u102F\u1037 \u1001\u103B\u102D\u1010\u103A\u1006\u1000\u103A\u1001\u103B\u102D\u1014\u103A \u1000\u102F\u1014\u103A\u101E\u103D\u102C\u1038\u101E\u100A\u103A\u104B" : "Google Sheet \u101E\u102D\u102F\u1037 \u101E\u102D\u1019\u103A\u1038\u1019\u101B\u1015\u102B\u104B Apps Script \u1001\u103B\u102D\u1010\u103A\u1006\u1000\u103A\u1019\u103E\u102F\u1000\u102D\u102F \u1005\u1005\u103A\u1006\u1031\u1038\u1015\u102B\u104B" });
    } finally {
      clearTimeout(timeout);
    }
  }));
  app.post("/api/test-connection", testLimiter, async (req, res) => {
    try {
      const { apiProvider = "gemini", customApiKey, openRouterEndpoint, openRouterModel } = req.body;
      if (apiProvider === "openrouter") {
        const key2 = resolveOpenRouterKey(customApiKey);
        if (!key2) {
          return res.status(400).json({
            error: "OpenRouter API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Key \u1011\u100A\u1037\u103A\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env \u1010\u103D\u1004\u103A OPENROUTER_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
          });
        }
        const endpoint = resolveOpenRouterEndpoint(openRouterEndpoint);
        const parsed = new URL(endpoint);
        const isOpenRouterHost = /(^|\.)openrouter\.ai$/i.test(parsed.hostname);
        const testUrl = isOpenRouterHost ? `${parsed.origin}/api/v1/key` : endpoint.replace(/\/chat\/completions\/?$/, "/models");
        await assertSafeEndpoint(testUrl);
        const probe2 = await fetch(testUrl, {
          headers: { Authorization: `Bearer ${key2}` }
        });
        const data2 = await probe2.json().catch(() => ({}));
        if (!probe2.ok) {
          return res.status(400).json({
            error: data2?.error?.message || `Endpoint rejected the key (HTTP ${probe2.status}).`
          });
        }
        return res.json({
          ok: true,
          provider: "openrouter",
          message: isOpenRouterHost ? "OpenRouter key is valid and the endpoint is reachable." : "Custom endpoint is reachable and accepted the key.",
          model: resolveOpenRouterModel(openRouterModel)
        });
      }
      const key = resolveGeminiKey(customApiKey);
      if (!key) {
        return res.status(400).json({
          error: "Gemini API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Key \u1011\u100A\u1037\u103A\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env / .env.local \u1010\u103D\u1004\u103A GEMINI_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
        });
      }
      let probe = null;
      let probeFailure = null;
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          probe = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1", {
            headers: { "x-goog-api-key": key },
            signal: AbortSignal.timeout(2e4)
          });
          probeFailure = null;
          break;
        } catch (probeErr) {
          probeFailure = probeErr;
          if (!isNetworkFailure(probeErr) || attempt === 2) break;
          await new Promise((resolve) => setTimeout(resolve, 800));
        }
      }
      if (!probe) {
        return res.status(502).json({ error: describeFetchFailure(probeFailure, "Gemini") });
      }
      const rawBody = await probe.text().catch(() => "");
      let data = {};
      try {
        data = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        data = {};
      }
      if (!probe.ok && /user location is not supported/i.test(data?.error?.message || "")) {
        return res.status(400).json({ error: data.error.message });
      }
      if (!probe.ok) {
        const googleStatus = data?.error?.status ? ` ${data.error.status}` : "";
        const snippet = !data?.error ? rawBody.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 200) : "";
        const detail = data?.error?.message || snippet || "no details returned";
        return res.status(400).json({
          error: `Gemini rejected the key (HTTP ${probe.status}${googleStatus}): ${detail}`
        });
      }
      const availableModels = Array.isArray(data.models) ? data.models.map((m) => String(m?.name || "").replace(/^models\//, "")) : [];
      return res.json({
        ok: true,
        provider: "gemini",
        message: "Gemini API key is valid.",
        defaultModelAvailable: resolveGeminiModels().some((m) => availableModels.includes(m)),
        availableModels: resolveGeminiModels().map((m) => ({ model: m, available: availableModels.includes(m) }))
      });
    } catch (err) {
      console.error("Connection test error:", err);
      try {
        const apiError = toApiError(err);
        return res.status(apiError.status).json({ error: apiError.message });
      } catch (innerErr) {
        return res.status(500).json({ error: innerErr?.message || err?.message || "Internal server error during connection test." });
      }
    }
  });
  app.post("/api/list-models", testLimiter, async (req, res) => {
    try {
      const { customApiKey, openRouterEndpoint } = req.body;
      const key = resolveOpenRouterKey(customApiKey);
      if (!key) {
        return res.status(400).json({
          error: "OpenRouter API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Key \u1011\u100A\u1037\u103A\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env \u1010\u103D\u1004\u103A OPENROUTER_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
        });
      }
      const endpoint = resolveOpenRouterEndpoint(openRouterEndpoint);
      const parsed = new URL(endpoint);
      const isOpenRouterHost = /(^|\.)openrouter\.ai$/i.test(parsed.hostname);
      const modelsUrl = isOpenRouterHost ? `${parsed.origin}/api/v1/models` : endpoint.replace(/\/chat\/completions\/?$/, "/models");
      await assertSafeEndpoint(modelsUrl);
      const probe = await fetch(modelsUrl, {
        headers: { Authorization: `Bearer ${key}` }
      });
      const data = await probe.json().catch(() => ({}));
      if (!probe.ok) {
        return res.status(400).json({
          error: data?.error?.message || `Model list \u1016\u1010\u103A\u1019\u101B\u1015\u102B (HTTP ${probe.status}).`
        });
      }
      const models = (Array.isArray(data?.data) ? data.data : []).map((m) => ({
        id: String(m?.id || ""),
        name: String(m?.name || m?.id || ""),
        vision: Array.isArray(m?.architecture?.input_modalities) && m.architecture.input_modalities.includes("image")
      })).filter((m) => m.id).sort((a, b) => a.id.localeCompare(b.id));
      return res.json({ models });
    } catch (err) {
      console.error("List models error:", err);
      try {
        const apiError = toApiError(err);
        return res.status(apiError.status).json({ error: apiError.message });
      } catch (innerErr) {
        return res.status(500).json({ error: innerErr?.message || err?.message || "Failed to list models." });
      }
    }
  });
  app.post("/api/scan-sheet", scanLimiter, async (req, res) => {
    try {
      const { image, text, type, customApiKey, apiProvider = "gemini", openRouterEndpoint, openRouterModel, scanMode } = req.body;
      const scanStartedAt = Date.now();
      const mode = resolveScanMode(scanMode);
      const sheetType = type === "online" ? "online" : type === "local" ? "local" : null;
      if (!sheetType) {
        return res.status(400).json({ error: "Invalid sheet type. Must be 'local' or 'online'." });
      }
      const basePreset = SCAN_MODE_PRESETS[mode];
      const preset = sheetType === "local" && mode === "balanced" ? {
        models: ["gemini-3.6-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite"],
        thinkingLevel: "low",
        fastFallback: basePreset.fastFallback
      } : basePreset;
      const geminiThinkingLevel = preset.thinkingLevel;
      const openRouterEffort = geminiThinkingLevel === "high" ? "high" : geminiThinkingLevel === "medium" ? "medium" : "low";
      if (!image && (!text || !text.trim())) {
        return res.status(400).json({ error: "Please provide image or text to scan." });
      }
      if (typeof image === "string" && image) {
        if (!/^data:image\/[a-z0-9.+-]+;base64,/i.test(image)) {
          return res.status(400).json({ error: "The image must be sent as a base64 data URL." });
        }
        if (image.length > 45e5) {
          return res.status(413).json({ error: "Image is too large. Please use a smaller screenshot." });
        }
      }
      if (typeof text === "string" && text.length > 2e4) {
        return res.status(400).json({ error: "Text notes are too long (limit: 20,000 characters)." });
      }
      const localPrompt = `You are an expert sports betting OCR parser specializing in traditional Burmese football odds sheets (\u1000\u103C\u1031\u1038\u1005\u102C\u101B\u103D\u1000\u103A).
Thoroughly and meticulously parse EVERY single match visible in this printed LOCAL sheet.

THE COLUMN ORDER IS FIXED \u2014 read the sheet strictly left to right:
  G \u2191 | Body 1 | Home team | (blank) | time | (blank) | Away team | Body 2 | G \u2193

Each row is a single match. The two team cells sit either side of the time cell, and the
league header is printed over the time column. A row therefore reads:

  G \u2191   | Body 1 | Home team    | time  | Away team   | Body 2 | G \u2193
  3 -50 | 1 -70  | \u2191\u1021\u101A\u103A\u1001\u1019\u102C      | 12:15 | \u1005\u1010\u1019\u103A\u1038\u1002\u101B\u102F\u1015\u103A   | 1 +50  | 3 +30
  3 +60 | = -60  | \u2191\u1019\u102C\u1006\u1031\u1038       | 12:15 | \u1006\u101A\u103A\u1010\u102C\u1018\u102D\u1002\u102D\u102F   | = +40  | 3 -80
  3 -10 | 1 -50  | \u1018\u102E\u101C\u102E\u1005\u1010\u102F\u1014\u103A\u1038    | 12:15 | \u1015\u103D\u1032\u101C\u103E        | \u21911 +30 | 3 -10
        | 2 -60  | \u1002\u103B\u1030\u1017\u1004\u103A\u1010\u1015\u103A     | 12:15 | \u1015\u1032\u101C\u1031\u1037        | \u21912 +40 |

FIELD RULES \u2014 these are absolute, there are no exceptions:
- league: Exact tournament/league name as printed (e.g. UEFA Europa League, UEFA Conference League,
  English Premier League). The league header sits in the TIME column above the first match of that
  league. Carry the last seen league name forward onto every following row until a new header
  appears. Never leave league empty on a row that follows a header.
- time: Match time (e.g. 12:15, 02:30, 10-12-2026 12:15 AM).
- homeTeam: Exact Home team name \u2014 the LEFT team cell (Burmese or English as written).
- awayTeam: Exact Away team name \u2014 the RIGHT team cell (Burmese or English as written).
- handicap: Body 1 \u2014 the LEFT Body column. It is ALWAYS the HOME team's Body price, on every row,
  whether or not the arrow is on the Home side. Both Body cells are printed for every match on this
  sheet, so read BOTH of them. Example values: "1 -70", "= -60", "2 -60", "= -", "1 =".
- awayOdds: Body 2 \u2014 the RIGHT Body column. It is ALWAYS the AWAY team's Body price, on every row,
  whether or not the arrow is on the Away side. Example values: "1 +50", "= +40", "2 +40", "= -".
- goalLine: The "G \u2191" column \u2014 the FAR-LEFT column of the sheet. It is the GOAL OVER line
  (\u1002\u102D\u102F\u1038\u1015\u1031\u102B\u103A). It does NOT depend on which team carries the arrow. Example values: "3 -50", "3 =",
  "2 -", "3 +30".
- goalDown: The "G \u2193" column \u2014 the FAR-RIGHT column of the sheet. It is the GOAL UNDER line
  (\u1002\u102D\u102F\u1038\u1021\u1031\u102C\u1000\u103A). It does NOT depend on which team carries the arrow. Example values: "3 +30", "3 -",
  "2 +90".
- overOdds / underOdds: This sheet has NO separate Over/Under column \u2014 always return "".
- homeHasArrow: true when the HOME team (left team cell) carries the "\u2191", otherwise false.
- awayHasArrow: true when the AWAY team (right team cell) carries the "\u2191", otherwise false.
  If neither team carries "\u2191" (a true level-ball row such as "= -10" / "= -10"), both are false.
- prevHandicap / prevAwayOdds / prevGoalLine / prevGoalDown: ONLY for updated sheets (see below).

WHERE THE "\u2191" IS PRINTED \u2014 read this carefully, it moves from row to row:
- Arrow on the HOME (left) team: the "\u2191" is printed immediately BEFORE the home team name,
  e.g. "\u2191\u1021\u101A\u103A\u1001\u1019\u102C". \u2192 homeHasArrow = true, awayHasArrow = false.
- Arrow on the AWAY (right) team: the "\u2191" is NOT before the team name. It is printed immediately
  BEFORE the Body 2 value, i.e. to the RIGHT of the away team name, e.g. "\u1015\u103D\u1032\u101C\u103E | \u21911 +30".
  \u2192 homeHasArrow = false, awayHasArrow = true.
- Never assume the arrow is always on one side: check every row individually.
- The arrow does NOT change which column a value belongs to. Body 1 is always Home, Body 2 is
  always Away, G \u2191 is always the far-left goal line, G \u2193 is always the far-right goal line.

BLANK CELLS \u2014 never invent a value:
- Some rows genuinely have NO G \u2191 and NO G \u2193 printed (the goal-line cells are empty for that
  match). When a cell is visually empty, return "" for it. Do NOT fill it with a number from a
  neighbouring row and do NOT guess.
- Never copy G \u2191 into G \u2193 or the other way round, and never copy a Body value across to the other
  Body column.
- Omitting a key is worse than returning "": EVERY row must contain all of these keys \u2014
  league, time, homeTeam, awayTeam, handicap, goalLine, goalDown, awayOdds, homeHasArrow,
  awayHasArrow, prevHandicap, prevAwayOdds, prevGoalLine, prevGoalDown.

ZERO-WATER NOTATION \u2014 these are real values, never drop the trailing sign:
- "2 -" and "3 -" mean a whole-number line with zero water (the "0" is simply not printed).
  Return them exactly as "2 -" / "3 -". Do NOT shorten them to "2" / "3".
- "3 =" means a whole-number line with "=" water. Return "3 =". Do NOT strip the "=".
- "= -" means level ball with zero water. Return "= -". Keep BOTH characters.
- "1 =" means a one-goal line with "=" water. Return "1 =". Do NOT turn it into "1".
- Preserve every sign (+, -, =) and the spacing exactly as printed.

READING THE PRICE-UPDATE MARKUP (very important):
- A price written in RED was updated after ~5:30pm. The BLACK price struck through
  (~~strikethrough~~) next to it is the ORIGINAL price.
  Put the NEW (red) value in handicap/awayOdds/goalLine/goalDown and the OLD (struck-through)
  value in the matching prev* field.
- A value with no strikethrough and no red colour did NOT change: leave the prev* field empty ("").
- Never mix up the two: red \u2192 current field, struck-through \u2192 prev* field.

SHEET STRUCTURE \u2014 do not lose rows or invent them:
- One sheet can hold many leagues and many matches (dozens of rows). Read every single row.
- The league header is printed in the TIME column, above the first match of that league.
- Skip the footer line at the very bottom of the sheet (a note such as
  "\u1005\u102C\u101B\u103D\u1000\u103A\u1011\u1032\u1010\u103D\u1004\u103A\u1019\u1015\u102B\u101E\u1031\u102C\u1015\u103D\u1032\u1019\u103B\u102C\u1038\u1021\u101C\u103B\u1031\u102C\u103A\u1021\u1005\u102C\u1038\u1019\u101C\u102F\u1015\u103A\u1015\u102B" and any trailing "( 6 )"). It is NOT a match row.
- Never add a match that is not printed on the sheet.

CRITICAL ACCURACY RULES:
- Never swap Home and Away teams or swap Body (Handicap) with Goal Line (G).
- Preserve signs (+, -, =) accurately.
- Read the row from LEFT to RIGHT and from RIGHT to LEFT separately: the far-right "G \u2193" column is
  the narrowest column of the sheet and is easy to skip.
- Return ONLY valid JSON with key "scannedMatches".

Worked examples (exact column order: G \u2191 | Body 1 | Home | time | Away | Body 2 | G \u2193):
  "3 -50 | 1 -70 | \u2191\u1021\u101A\u103A\u1001\u1019\u102C | 12:15 | \u1005\u1010\u1019\u103A\u1038\u1002\u101B\u102F\u1015\u103A | 1 +50 | 3 +30"
    \u2192 homeTeam="\u1021\u101A\u103A\u1001\u1019\u102C", awayTeam="\u1005\u1010\u1019\u103A\u1038\u1002\u101B\u102F\u1015\u103A",
      goalLine="3 -50", handicap="1 -70", awayOdds="1 +50", goalDown="3 +30",
      homeHasArrow=true, awayHasArrow=false
  "3 +60 | = -60 | \u2191\u1019\u102C\u1006\u1031\u1038 | 12:15 | \u1006\u101A\u103A\u1010\u102C\u1018\u102D\u1002\u102D\u102F | = +40 | 3 -80"
    \u2192 goalLine="3 +60", handicap="= -60", awayOdds="= +40", goalDown="3 -80",
      homeHasArrow=true, awayHasArrow=false
  "3 -10 | 1 -50 | \u1018\u102E\u101C\u102E\u1005\u1010\u102F\u1014\u103A\u1038 | 12:15 | \u1015\u103D\u1032\u101C\u103E | \u21911 +30 | 3 -10"
    \u2192 arrow on the AWAY team (printed before Body 2), so: homeTeam="\u1018\u102E\u101C\u102E\u1005\u1010\u102F\u1014\u103A\u1038",
      awayTeam="\u1015\u103D\u1032\u101C\u103E", goalLine="3 -10", handicap="1 -50", awayOdds="1 +30", goalDown="3 -10",
      homeHasArrow=false, awayHasArrow=true
  "| 2 -60 | \u1002\u103B\u1030\u1017\u1004\u103A\u1010\u1015\u103A | 12:15 | \u1015\u1032\u101C\u1031\u1037 | \u21912 +40 |"
    \u2192 both goal cells are blank, so: goalLine="", goalDown="", handicap="2 -60",
      awayOdds="2 +40", homeHasArrow=false, awayHasArrow=true
  "= -10 | = -10 | \u1021\u1014\u103A\u1012\u102B\u101C\u1000\u103A | 12:15 | \u101F\u1031\u102C\u103A\u1016\u1014\u103A\u101F\u102D\u1019\u103A\u1038 | = -10 | = -10"
    \u2192 no arrow on either side: homeHasArrow=false, awayHasArrow=false
  "3 = | = - | \u1021\u102E\u1019\u102D\u102F\u1014\u102E\u1038\u101A\u102C\u1038 | 12:15 | \u101B\u1004\u103A\u1038\u1014\u1005\u103A | 1 = | 3 -"
    \u2192 zero-water values kept intact: goalLine="3 =", handicap="= -", awayOdds="1 =", goalDown="3 -"`;
      const onlinePrompt = `You are an expert sports betting OCR parser. Parse EVERY fixture visible in this ONLINE betting-site screenshot into the same 7-column table layout used for the Local sheet.

The online site lists each fixture as a PAIR of stacked lines inside a dark block:

  line 1 (teams):   [home team]        [home Body price?]        [away team]        [away Body price?]
  line 2 (goals):   Over               [Goal Over/Under price]   Under

HOW THE SITE SHOWS DIRECT ODDS (\u1012\u1032\u1037\u1015\u1031\u102B\u1000\u103A\u1000\u103C\u1031\u1038) & THE UPPER TEAM (\u1021\u1015\u1031\u102B\u103A\u1021\u101E\u1004\u103A\u1038 / \u2191):
- Every fixture shows ONE direct Body price on Line 1, sitting immediately AFTER the upper team (\u1021\u1015\u1031\u102B\u103A\u1021\u101E\u1004\u103A\u1038):
  1) Price printed BETWEEN the two teams (right after the LEFT / Home team):
     Example: "\u1021\u1004\u103A\u1010\u102C\u1019\u102E\u101C\u1014\u103A        2 +65        \u1010\u102D\u102F\u101B\u102E\u1014\u102D\u102F        (blank)"
     \u2192 HOME team (\u1021\u1004\u103A\u1010\u102C\u1019\u102E\u101C\u1014\u103A) is the upper team (\u2191)!
     \u2192 homeHasArrow = true, awayHasArrow = false
     \u2192 handicap (Body 1) = "2 +65"
     \u2192 awayOdds (Body 2) = ""
  2) Price printed on the FAR RIGHT (right after the RIGHT / Away team):
     Example: "\u101C\u102C\u1007\u102E\u101A\u102D\u102F        (blank)        \u101B\u102D\u102F\u1038\u1019\u102C\u1038        = -65"
     \u2192 AWAY team (\u101B\u102D\u102F\u1038\u1019\u102C\u1038) is the upper team (\u2191)!
     \u2192 homeHasArrow = false, awayHasArrow = true
     \u2192 handicap (Body 1) = ""
     \u2192 awayOdds (Body 2) = "= -65"   (KEEP the "=" sign verbatim! Do NOT strip "="!)
- Every fixture shows ONE direct Goal Over/Under price in the middle of Line 2 ("Over   [value]   Under"):
     Example: "Over        3 +10        Under"
     \u2192 goalLine (G \u2191) = "3 +10"
     \u2192 goalDown (G \u2193) = ""           (ALWAYS empty for online sheets!)
     \u2192 overOdds = "3 +10", underOdds = ""

Field mapping:
- league: Tournament title on its own grey banded header row (e.g. "Italy Serie A", "Spanish La Liga", "France Ligue 1", "English Premier League"). Applies to every fixture below it until the next league header row appears. Ignore star icons.
- time: Clock ONLY, extracted from "\u1015\u103D\u1032\u1001\u103B\u102D\u1014\u103A : DD-MM-YYYY H:MM PM" \u2192 return ONLY "6:00 PM", "7:30 PM", "8:30 PM". DROP "\u1015\u103D\u1032\u1001\u103B\u102D\u1014\u103A :" and DROP the date.
- homeTeam: Exact LEFT team name (Burmese/English as written, e.g. "\u101C\u102C\u1007\u102E\u101A\u102D\u102F", "\u1021\u1000\u103A\u101E\u101C\u1000\u103A\u1010\u102E\u1000\u102D\u102F", "\u1006\u1014\u103A\u1038\u1012\u102B\u1038\u101C\u1014\u103A\u1038", "AFC \u1018\u102F\u1014\u103A\u1038\u1019\u1031\u102C\u1000\u103A").
- awayTeam: Exact RIGHT team name (e.g. "\u101B\u102D\u102F\u1038\u1019\u102C\u1038", "\u1017\u101C\u1014\u103A\u1005\u102E\u101A\u102C", "\u1014\u1031\u102C\u103A\u1010\u1004\u103A\u101F\u1019\u103A\u1016\u1031\u102C\u101B\u1000\u103A", "\u1010\u102D\u102F\u101B\u102E\u1014\u102D\u102F").
- handicap (Body 1): Filled ONLY when the Body price is printed BETWEEN Home and Away (Home is upper team). Otherwise "".
- awayOdds (Body 2): Filled ONLY when the Body price is printed on the FAR RIGHT after Away (Away is upper team). Keep "=" verbatim (e.g. "= -65", "= -30"). Otherwise "".
- homeHasArrow: true when Body 1 (handicap) has the price; false otherwise.
- awayHasArrow: true when Body 2 (awayOdds) has the price; false otherwise.
- goalLine (G \u2191): The yellow number in the middle of the "Over ... Under" line (e.g. "3 +10", "3 +65", "2 -25", "2 -15", "3 +80", "3 -55").
- goalDown (G \u2193): ALWAYS "" for online screenshots.
- overOdds: Same value as goalLine.
- underOdds: ALWAYS "".
- prevHandicap / prevAwayOdds / prevGoalLine / prevGoalDown: ALWAYS "".

WORKED EXAMPLES FROM REAL SCREENSHOTS:
1) Italy Serie A | \u1015\u103D\u1032\u1001\u103B\u102D\u1014\u103A : 13-12-2026 6:00 PM
   Line 1: "\u101C\u102C\u1007\u102E\u101A\u102D\u102F  |  (blank)  |  \u101B\u102D\u102F\u1038\u1019\u102C\u1038  |  = -65"
   Line 2: "Over     |  3 +10    |  Under"
   \u2192 league="Italy Serie A", time="6:00 PM", homeTeam="\u101C\u102C\u1007\u102E\u101A\u102D\u102F", awayTeam="\u101B\u102D\u102F\u1038\u1019\u102C\u1038",
     handicap="", awayOdds="= -65", homeHasArrow=false, awayHasArrow=true,
     goalLine="3 +10", goalDown="", overOdds="3 +10", underOdds=""

2) Spanish La Liga | \u1015\u103D\u1032\u1001\u103B\u102D\u1014\u103A : 13-12-2026 7:30 PM
   Line 1: "\u1021\u1000\u103A\u101E\u101C\u1000\u103A\u1010\u102E\u1000\u102D\u102F  |  1 -55  |  \u1017\u101C\u1014\u103A\u1005\u102E\u101A\u102C  |  (blank)"
   Line 2: "Over          |  3 +65  |  Under"
   \u2192 league="Spanish La Liga", time="7:30 PM", homeTeam="\u1021\u1000\u103A\u101E\u101C\u1000\u103A\u1010\u102E\u1000\u102D\u102F", awayTeam="\u1017\u101C\u1014\u103A\u1005\u102E\u101A\u102C",
     handicap="1 -55", awayOdds="", homeHasArrow=true, awayHasArrow=false,
     goalLine="3 +65", goalDown="", overOdds="3 +65", underOdds=""

3) English Premier League | \u1015\u103D\u1032\u1001\u103B\u102D\u1014\u103A : 13-12-2026 8:30 PM
   Line 1: "\u1006\u1014\u103A\u1038\u1012\u102B\u1038\u101C\u1014\u103A\u1038  |  (blank)  |  \u1014\u1031\u102C\u103A\u1010\u1004\u103A\u101F\u1019\u103A\u1016\u1031\u102C\u101B\u1000\u103A  |  = -65"
   Line 2: "Over        |  2 -15    |  Under"
   \u2192 league="English Premier League", time="8:30 PM", homeTeam="\u1006\u1014\u103A\u1038\u1012\u102B\u1038\u101C\u1014\u103A\u1038", awayTeam="\u1014\u1031\u102C\u103A\u1010\u1004\u103A\u101F\u1019\u103A\u1016\u1031\u102C\u101B\u1000\u103A",
     handicap="", awayOdds="= -65", homeHasArrow=false, awayHasArrow=true,
     goalLine="2 -15", goalDown="", overOdds="2 -15", underOdds=""

4) Italy Serie A | \u1015\u103D\u1032\u1001\u103B\u102D\u1014\u103A : 13-12-2026 8:30 PM
   Line 1: "\u1021\u1004\u103A\u1010\u102C\u1019\u102E\u101C\u1014\u103A  |  2 +65  |  \u1010\u102D\u102F\u101B\u102E\u1014\u102D\u102F  |  (blank)"
   Line 2: "Over       |  3 -55  |  Under"
   \u2192 league="Italy Serie A", time="8:30 PM", homeTeam="\u1021\u1004\u103A\u1010\u102C\u1019\u102E\u101C\u1014\u103A", awayTeam="\u1010\u102D\u102F\u101B\u102E\u1014\u102D\u102F",
     handicap="2 +65", awayOdds="", homeHasArrow=true, awayHasArrow=false,
     goalLine="3 -55", goalDown="", overOdds="3 -55", underOdds=""

EVERY ROW MUST CONTAIN ALL OF THESE KEYS: league, time, homeTeam, awayTeam, handicap, awayOdds, homeHasArrow, awayHasArrow,
goalLine, goalDown, overOdds, underOdds, prevHandicap, prevAwayOdds, prevGoalLine, prevGoalDown.

CRITICAL ACCURACY RULES:
- Never swap the left (Home) and right (Away) team names.
- Never put an Away far-right price (like "= -65") into Body 1 (handicap) \u2014 it MUST go into Body 2 (awayOdds) with awayHasArrow=true.
- Never put a Home middle price (like "2 +65") into Body 2 (awayOdds) \u2014 it MUST go into Body 1 (handicap) with homeHasArrow=true.
- Never strip "=" from "= -65" or "= -30". Preserve signs (=, +, -) and digits verbatim.
- Copy numbers verbatim: "3 +10" stays "3 +10", "3 +65" stays "3 +65", "2 -25" stays "2 -25". Never add, round, or recalculate any number.
- "Over" and "Under" are labels, NOT team names.
- Read EVERY fixture in the screenshot from top to bottom; do not skip any row.
- Return ONLY valid JSON with key "scannedMatches".`;
      const prompt = sheetType === "online" ? onlinePrompt : localPrompt;
      let rawResponseText = "";
      let geminiAi = null;
      let geminiModelChain = [];
      const totalScanBudgetMs = Number(process.env.SCAN_TIMEOUT_MS || 5e4);
      const nameCheckMs = Number(process.env.NAME_CHECK_TIMEOUT_MS || 18e3);
      const reserveForNameCheck = sheetType === "local" && nameCheckMs > 0 ? Math.min(nameCheckMs, 18e3) : 0;
      const mainScanBudgetMs = reserveForNameCheck ? Math.max(15e3, totalScanBudgetMs - reserveForNameCheck) : totalScanBudgetMs;
      if (apiProvider === "openrouter") {
        const openRouterKey = resolveOpenRouterKey(customApiKey);
        if (!openRouterKey) {
          return res.status(400).json({
            error: "OpenRouter API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Settings \u1010\u103D\u1004\u103A API Key \u1011\u100A\u1037\u103A\u101E\u103D\u1004\u103A\u1038\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env \u1010\u103D\u1004\u103A OPENROUTER_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
          });
        }
        const contentParts = [{ type: "text", text: prompt }];
        if (image) {
          contentParts.push({ type: "image_url", image_url: { url: image } });
        }
        if (text && text.trim()) {
          contentParts.push({ type: "text", text: `${sheetType.toUpperCase()} text notes:
${text}` });
        }
        rawResponseText = await callOpenRouter(
          openRouterKey,
          [
            {
              role: "system",
              content: "You are an expert OCR parser for football odds sheets. Output ONLY valid JSON."
            },
            { role: "user", content: contentParts }
          ],
          resolveOpenRouterModel(openRouterModel),
          openRouterEndpoint,
          openRouterEffort
        );
        console.log(`[scan ${sheetType}/${mode}] completed via ${apiProvider} in ${Date.now() - scanStartedAt}ms`);
      } else {
        const geminiKey = resolveGeminiKey(customApiKey);
        if (!geminiKey) {
          return res.status(400).json({
            error: "Gemini API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Settings \u1010\u103D\u1004\u103A API Key \u1011\u100A\u1037\u103A\u101E\u103D\u1004\u103A\u1038\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env / .env.local \u1010\u103D\u1004\u103A GEMINI_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
          });
        }
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ apiKey: geminiKey });
        geminiAi = ai;
        const contents = [{ text: prompt }];
        if (image) {
          const mimeMatch = image.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
          const base64Data = image.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "");
          contents.push({
            inlineData: {
              mimeType: mimeMatch ? mimeMatch[1] : "image/png",
              data: base64Data
            }
          });
          contents.push({ text: `[Above is ${sheetType.toUpperCase()} ODDS SHEET]` });
        }
        if (text && text.trim()) {
          contents.push({ text: `${sheetType.toUpperCase()} text notes:
${text}` });
        }
        const availableModels = getGeminiModelChain();
        geminiModelChain = [
          ...preset.models.filter((m) => availableModels.includes(m)),
          ...availableModels.filter((m) => !preset.models.includes(m))
        ];
        const response = await callGeminiWithRetry(
          ai,
          {
            contents: { parts: contents },
            config: {
              responseMimeType: "application/json",
              responseSchema: scanResponseSchema,
              systemInstruction: "You are an expert OCR parser for football odds sheets. Extract league titles, time, teams, body, G, and odds accurately into structured JSON."
            }
          },
          {
            // Use the per-sheet preset chain (Local/balanced starts on a full
            // flash model), not the generic mode chain.
            models: geminiModelChain,
            thinkingLevel: geminiThinkingLevel,
            hedgeMs: preset.fastFallback ? FAILOVER_AFTER_MS : void 0,
            totalBudgetMs: mainScanBudgetMs
          }
        );
        rawResponseText = response.text || "";
        console.log(
          `[scan ${sheetType}/${mode}] completed via gemini in ${Date.now() - scanStartedAt}ms (thoughts: ${response?.usageMetadata?.thoughtsTokenCount ?? 0} tokens)`
        );
      }
      const parsed = parseJsonStrict(rawResponseText, `${sheetType} sheet scan`);
      if (!Array.isArray(parsed.scannedMatches)) {
        parsed.scannedMatches = [];
      }
      const cleanClockOnly = (raw) => {
        const value = String(raw ?? "").trim();
        if (!value) return "";
        const withoutLabel = value.replace(/^[^:\d]*:\s*/, "").trim() || value;
        const clock = withoutLabel.replace(/\d{1,4}[-/.]\d{1,2}[-/.]\d{1,4}/g, " ").replace(/\s+/g, " ").trim();
        return clock || withoutLabel;
      };
      let lastLeague = "";
      parsed.scannedMatches = parsed.scannedMatches.map((r) => {
        let handicap = String(r?.handicap ?? "").trim();
        let awayOdds = String(r?.awayOdds ?? "").trim();
        let goalLine = String(r?.goalLine ?? "").trim();
        let goalDown = String(r?.goalDown ?? "").trim();
        let overOdds = String(r?.overOdds ?? "").trim();
        let underOdds = String(r?.underOdds ?? "").trim();
        let homeHasArrow = r?.homeHasArrow === true || r?.homeHasArrow === "true";
        let awayHasArrow = r?.awayHasArrow === true || r?.awayHasArrow === "true";
        const time = sheetType === "online" ? cleanClockOnly(r?.time) : String(r?.time ?? "").trim();
        if (sheetType === "online") {
          if (awayHasArrow && !awayOdds && handicap) {
            awayOdds = handicap;
            handicap = "";
          } else if (homeHasArrow && !handicap && awayOdds) {
            handicap = awayOdds;
            awayOdds = "";
          }
          if (handicap && !awayOdds) {
            homeHasArrow = true;
            awayHasArrow = false;
          } else if (awayOdds && !handicap) {
            homeHasArrow = false;
            awayHasArrow = true;
          }
          if (!goalLine && overOdds) {
            goalLine = overOdds;
          }
          overOdds = goalLine;
          underOdds = "";
          goalDown = "";
        } else {
          overOdds = "";
          underOdds = "";
          if (awayHasArrow) {
            homeHasArrow = false;
          }
          handicap = normalizeOddsToken(handicap);
          awayOdds = normalizeOddsToken(awayOdds);
          goalLine = normalizeOddsToken(goalLine);
          goalDown = normalizeOddsToken(goalDown);
        }
        const arrowPicked = homeHasArrow || awayHasArrow;
        const rowLeague = String(r?.league ?? "").trim();
        if (rowLeague) lastLeague = rowLeague;
        return {
          league: rowLeague || lastLeague,
          time,
          homeTeam: stripStrayWeekday(String(r?.homeTeam ?? "").trim()),
          awayTeam: stripStrayWeekday(String(r?.awayTeam ?? "").trim()),
          handicap,
          homeOdds: String(r?.homeOdds ?? "").trim(),
          awayOdds,
          homeHasArrow,
          awayHasArrow,
          arrowPicked,
          goalLine,
          goalDown,
          overOdds,
          underOdds,
          prevHandicap: String(r?.prevHandicap ?? "").trim(),
          prevAwayOdds: String(r?.prevAwayOdds ?? "").trim(),
          prevGoalLine: String(r?.prevGoalLine ?? "").trim(),
          prevGoalDown: String(r?.prevGoalDown ?? "").trim()
        };
      });
      let nameCheckRan = false;
      if (sheetType === "local" && image && geminiAi && parsed.scannedMatches.length > 0 && nameCheckMs > 0) {
        const remaining = totalScanBudgetMs - (Date.now() - scanStartedAt);
        if (remaining > 6e3) {
          try {
            const nameContents = [{ text: localNamesPrompt }];
            const mimeMatch = image.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
            nameContents.push({
              inlineData: {
                mimeType: mimeMatch ? mimeMatch[1] : "image/png",
                data: image.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "")
              }
            });
            nameContents.push({
              text: `[Above is LOCAL ODDS SHEET \u2014 ${parsed.scannedMatches.length} match rows, index 0 to ${parsed.scannedMatches.length - 1}]`
            });
            const nameResponse = await callGeminiWithRetry(
              geminiAi,
              {
                contents: { parts: nameContents },
                config: {
                  responseMimeType: "application/json",
                  responseSchema: namesResponseSchema,
                  systemInstruction: "You read team-name cells from a Burmese football odds sheet. Output ONLY valid JSON."
                }
              },
              {
                models: geminiModelChain,
                thinkingLevel: "low",
                maxRetries: 1,
                totalBudgetMs: Math.min(nameCheckMs, remaining - 2e3)
              }
            );
            const nameParsed = parseJsonStrict(nameResponse.text || "", "local name check");
            const alt = /* @__PURE__ */ new Map();
            if (Array.isArray(nameParsed.names)) {
              nameParsed.names.forEach((entry) => {
                const idx = Number(entry?.index);
                if (Number.isInteger(idx) && idx >= 0 && idx < parsed.scannedMatches.length) {
                  alt.set(idx, {
                    homeTeam: String(entry?.homeTeam ?? "").trim(),
                    awayTeam: String(entry?.awayTeam ?? "").trim()
                  });
                }
              });
            }
            if (alt.size > 0) {
              nameCheckRan = true;
              let agree = 0;
              let differ = 0;
              parsed.scannedMatches = parsed.scannedMatches.map((row, idx) => {
                const second = alt.get(idx);
                if (!second) return { ...row, nameCheck: "unchecked" };
                const same = teamNameKey(second.homeTeam) === teamNameKey(row.homeTeam) && teamNameKey(second.awayTeam) === teamNameKey(row.awayTeam);
                if (same) agree++;
                else differ++;
                return {
                  ...row,
                  nameCheck: same ? "ok" : "diff",
                  // Keep the alternate spelling so the UI can show what the
                  // second read saw instead of hiding the disagreement.
                  nameAltHome: same ? "" : second.homeTeam,
                  nameAltAway: same ? "" : second.awayTeam
                };
              });
              console.log(
                `[scan ${sheetType}/${mode}] name check: ${agree} agree, ${differ} differ (${Date.now() - scanStartedAt}ms total)`
              );
            }
          } catch (nameErr) {
            console.warn("[scan] name check skipped:", String(nameErr?.message || nameErr).slice(0, 200));
          }
        }
      }
      if (!nameCheckRan) {
        parsed.scannedMatches = parsed.scannedMatches.map((row) => ({ ...row, nameCheck: "unchecked" }));
      }
      const goalDownCount = parsed.scannedMatches.filter((r) => r.goalDown).length;
      if (sheetType === "local") {
        const missingGoalDown = parsed.scannedMatches.length - goalDownCount;
        if (missingGoalDown > 0) {
          console.warn(
            `[scan ${sheetType}/${mode}] ${missingGoalDown}/${parsed.scannedMatches.length} rows had no G \u2193 value (model omitted it or the cell was blank)`
          );
        }
      }
      parsed.scanDebug = {
        rows: parsed.scannedMatches.length,
        goalDownFilled: goalDownCount,
        goalUpFilled: parsed.scannedMatches.filter((r) => r.goalLine).length,
        nameCheckRan,
        nameCheckAgree: parsed.scannedMatches.filter((r) => r.nameCheck === "ok").length,
        nameCheckDiffer: parsed.scannedMatches.filter((r) => r.nameCheck === "diff").length
      };
      if (!process.env.VERCEL) {
        try {
          const dumpDir = path2.resolve(__dirname, ".perch");
          fs2.mkdirSync(dumpDir, { recursive: true });
          fs2.writeFileSync(
            path2.join(dumpDir, `last-scan-${sheetType}.json`),
            JSON.stringify({ at: (/* @__PURE__ */ new Date()).toISOString(), mode, ...parsed }, null, 2),
            "utf8"
          );
        } catch {
        }
      }
      return res.json(parsed);
    } catch (err) {
      console.error("Scan error:", err);
      const apiError = toApiError(err);
      return res.status(apiError.status).json({ error: apiError.message });
    }
  });
  app.post("/api/compare-scanned", compareLimiter, async (req, res) => {
    try {
      const {
        localScanned,
        onlineScanned,
        customApiKey,
        apiProvider = "gemini",
        openRouterEndpoint,
        openRouterModel,
        language = "mm"
      } = req.body;
      if (!Array.isArray(localScanned) || localScanned.length === 0) {
        return res.status(400).json({ error: "Local scanned matches are required as baseline." });
      }
      if (!Array.isArray(onlineScanned) || onlineScanned.length === 0) {
        return res.status(400).json({ error: "Online scanned matches are required to compare." });
      }
      const MAX_COMPARE_ROWS = 300;
      if (localScanned.length > MAX_COMPARE_ROWS || onlineScanned.length > MAX_COMPARE_ROWS) {
        return res.status(400).json({
          error: `Too many rows to compare (limit ${MAX_COMPARE_ROWS} per sheet).`
        });
      }
      const toPromptRow = (row) => ({
        league: String(row?.league ?? "").slice(0, 120),
        time: String(row?.time ?? "").slice(0, 40),
        homeTeam: String(row?.homeTeam ?? "").slice(0, 120),
        awayTeam: String(row?.awayTeam ?? "").slice(0, 120),
        handicap: String(row?.handicap ?? "").slice(0, 40),
        homeOdds: String(row?.homeOdds ?? "").slice(0, 40),
        awayOdds: String(row?.awayOdds ?? "").slice(0, 40),
        goalLine: String(row?.goalLine ?? "").slice(0, 40),
        goalDown: String(row?.goalDown ?? "").slice(0, 40),
        overOdds: String(row?.overOdds ?? "").slice(0, 40),
        underOdds: String(row?.underOdds ?? "").slice(0, 40),
        homeHasArrow: row?.homeHasArrow === true,
        awayHasArrow: row?.awayHasArrow === true,
        arrowPicked: row?.arrowPicked === true || row?.homeHasArrow === true || row?.awayHasArrow === true
      });
      const localRows = localScanned.slice(0, MAX_COMPARE_ROWS).map(toPromptRow);
      const onlineRows = onlineScanned.slice(0, MAX_COMPARE_ROWS).map(toPromptRow);
      const analysisLang = language === "en" ? "English" : "Burmese";
      const compareStartedAt = Date.now();
      const prompt = `You are an expert football odds analyst familiar with both Myanmar traditional handicap notation (\u1000\u103C\u1031\u1038\u1005\u102C\u101B\u103D\u1000\u103A: "=", "1 -50", "2 +30", Goal line "3 -20") and international/555mix Asian Handicap & decimal odds ("-0.5", "0/0.5", "2.5/3", "0.92").

You are given verified scanned data for LOCAL ODDS SHEET (Baseline / \u1021\u1010\u100A\u103A) and ONLINE WEBSITE ODDS.

Local Scanned Data (BASELINE):
${JSON.stringify(localRows, null, 2)}

Online Scanned Data:
${JSON.stringify(onlineRows, null, 2)}

Myanmar Odds & Stored Table Rules:
- Both Local and Online rows use the same 7-column table schema:
  - handicap = Body 1 (Home team side Body price)
  - awayOdds = Body 2 (Away team side Body price)
  - arrowPicked + awayHasArrow = which team carries "\u2191" (the upper / favorite team, \u1021\u1015\u1031\u102B\u103A\u1021\u101E\u1004\u103A\u1038):
    - arrowPicked=true, awayHasArrow=false \u2192 HOME team is upper team (\u2191)
    - arrowPicked=true, awayHasArrow=true  \u2192 AWAY team is upper team (\u2191)
  - goalLine = G \u2191 (Goal Over / direct Goal line)
  - goalDown = G \u2193 (Goal Under on Local; empty on Online because Online quotes a direct single Over/Under line in goalLine)
- On Online sheets, Body is quoted directly (\u1012\u1032\u1037\u1015\u1031\u102B\u1000\u103A): ONLY the upper team's Body cell is filled (Body 1 if Home is upper, Body 2 if Away is upper), and Goal Over/Under is quoted directly in goalLine (G \u2191).
- "=" means 0 (level ball / \u101E\u101B\u1031). "= +50" means level ball with +50% win/loss payout; "= -50" means level ball giving -50% water.
- "1 -50" means giving 1 goal with -50% water; "1 +50" means giving 1 goal with +50% water.
- Goal line "3 -20" means 3 goals with -20% water.
- Compare both Body (upper team + handicap/water) AND Goal Line (G \u2191 / G \u2193) differences between Local and Online.
- Local G \u2191 is goalLine and Local G \u2193 is goalDown \u2014 they are two DIFFERENT lines (goal over vs goal under). Copy BOTH into the "local" object of your output exactly as given; never drop goalDown and never copy goalLine into goalDown.
- Online G \u2193 is always empty (the site quotes one direct Over/Under price in goalLine).
- Match team names even if spelling differs slightly between Local and Online (e.g. "\u1017\u101C\u1014\u103A\u1005\u102E\u101A\u102C" vs "\u1018\u101C\u1014\u103A\u1001\u103B\u102E\u101A\u102C", "\u1021\u102C\u1006\u1004\u103A\u1014\u101A\u103A" vs "Arsenal").

Your task:
1. Match each Local match with its corresponding Online match (if not found in Online, set status to "UNMATCHED_ONLINE" and hasDiscrepancy: false or note clearly).
2. Treat Local as the absolute baseline.
3. Compare BOTH Body (handicap/homeOdds/awayOdds) AND Goal Line (goalLine/goalDown/overOdds/underOdds).
4. Set "hasDiscrepancy": true if there is a meaningful line or payout discrepancy between Local and Online, and explain clearly in ${analysisLang} which side has value (e.g. Local body vs Online body, Goal line difference).
5. Write "summary" in ${analysisLang}.

Return ONLY valid JSON matching this structure:
{
  "summary": "Overall analysis summary",
  "matches": [
    {
      "id": "1",
      "time": "03:00",
      "homeTeam": "Arsenal",
      "awayTeam": "Liverpool",
      "local": {
        "handicap": "1 -50",
        "homeOdds": "1 -50",
        "awayOdds": "1 +30",
        "goalLine": "3 -20",
        "goalDown": "3 +10",
        "overOdds": "",
        "underOdds": ""
      },
      "online": {
        "handicap": "-0.75",
        "homeOdds": "0.90",
        "awayOdds": "0.98",
        "goalLine": "2.75",
        "goalDown": "",
        "overOdds": "0.88",
        "underOdds": "0.96"
      },
      "status": "MATCHED",
      "hasDiscrepancy": true,
      "discrepancyNote": "Detailed comparison note for both Body and Goal Line"
    }
  ]
}`;
      let rawResponseText = "";
      if (apiProvider === "openrouter") {
        const openRouterKey = resolveOpenRouterKey(customApiKey);
        if (!openRouterKey) {
          return res.status(400).json({
            error: "OpenRouter API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Settings \u1010\u103D\u1004\u103A API Key \u1011\u100A\u1037\u103A\u101E\u103D\u1004\u103A\u1038\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env \u1010\u103D\u1004\u103A OPENROUTER_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
          });
        }
        rawResponseText = await callOpenRouter(
          openRouterKey,
          [
            {
              role: "system",
              content: `You are an expert sports betting analyst. Compare local baseline against online odds and output valid JSON in ${analysisLang}.`
            },
            { role: "user", content: prompt }
          ],
          resolveOpenRouterModel(openRouterModel),
          openRouterEndpoint
        );
      } else {
        const geminiKey = resolveGeminiKey(customApiKey);
        if (!geminiKey) {
          return res.status(400).json({
            error: "Gemini API Key \u1019\u101B\u103E\u102D\u101E\u1031\u1038\u1015\u102B\u104B Settings \u1010\u103D\u1004\u103A API Key \u1011\u100A\u1037\u103A\u101E\u103D\u1004\u103A\u1038\u1015\u102B (\u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A .env / .env.local \u1010\u103D\u1004\u103A GEMINI_API_KEY \u1011\u100A\u1037\u103A\u1015\u102B)\u104B"
          });
        }
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ apiKey: geminiKey });
        const response = await callGeminiWithRetry(
          ai,
          {
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: compareResponseSchema,
              systemInstruction: `You are an expert sports betting analyst. Compare local baseline against online odds and output valid JSON in ${analysisLang}.`
            }
          },
          // Comparing whole sheets needs more reasoning than plain extraction.
          { thinkingLevel: "medium" }
        );
        rawResponseText = response.text || "";
      }
      const parsed = parseJsonStrict(rawResponseText, "odds comparison");
      if (!Array.isArray(parsed.matches)) {
        parsed.matches = [];
      }
      const localKey = (row) => `${String(row?.homeTeam ?? "").trim().toLowerCase()}|${String(row?.awayTeam ?? "").trim().toLowerCase()}`;
      const localByKey = /* @__PURE__ */ new Map();
      for (const row of localRows) {
        localByKey.set(localKey(row), row);
      }
      for (const m of parsed.matches) {
        const baseline = localByKey.get(localKey(m));
        if (!baseline) continue;
        m.local = m.local || {};
        if (!m.local.goalDown) m.local.goalDown = String(baseline.goalDown ?? "");
        if (!m.local.goalLine) m.local.goalLine = String(baseline.goalLine ?? "");
        if (!m.local.handicap) m.local.handicap = String(baseline.handicap ?? "");
        if (!m.local.homeOdds) m.local.homeOdds = String(baseline.homeOdds || baseline.handicap || "");
        if (!m.local.awayOdds) m.local.awayOdds = String(baseline.awayOdds ?? "");
      }
      console.log(`[compare] completed in ${Date.now() - compareStartedAt}ms`);
      return res.json(parsed);
    } catch (err) {
      console.error("Comparison error:", err);
      const apiError = toApiError(err);
      return res.status(apiError.status).json({ error: apiError.message });
    }
  });
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API route not found." });
  });
  if (!options.devMiddleware) {
    if (!process.env.VERCEL && !options.apiOnly) {
      const buildDir = ["d", "i", "s", "t"].join("");
      app.use((_req, res, next) => {
        res.setHeader(
          "Content-Security-Policy",
          "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
        );
        next();
      });
      app.use(express.static(path2.resolve(__dirname, buildDir)));
      app.get("*", (_req, res) => {
        res.sendFile(path2.resolve(__dirname, buildDir, "index.html"));
      });
    }
  }
  app.use((err, req, res, next) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    const tooLarge = err?.type === "entity.too.large" || Number(err?.status || err?.statusCode) === 413;
    const status = tooLarge ? 413 : Number(err?.status || err?.statusCode) || 500;
    const isApi = req.path.startsWith("/api/");
    const message = tooLarge ? "Request body too large." : status >= 500 ? "Internal server error." : String(err?.message || "Bad request.");
    console.error(`[http] ${req.method} ${req.path} -> ${status}:`, err?.message || err);
    if (isApi) {
      res.status(status).json({ error: message });
    } else {
      res.status(status).send(message);
    }
  });
  return app;
}
async function startServer() {
  const app = await createApp();
  const port = Number(process.env.PORT || 3e3);
  await new Promise((resolve, reject) => {
    const server = app.listen(port, "0.0.0.0", () => {
      console.log(`Server running at http://localhost:${port}`);
      resolve();
    });
    server.on("error", reject);
  });
}
export {
  createApp,
  startServer
};
