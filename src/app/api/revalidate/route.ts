import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";

type ContentType =
  | "service"
  | "p-showcase"
  | "d-showcase"
  | "c-feedback"
  | "industry-type"
  | "functionality"
  | "demo-tags"
  | "project-categories";

const invalidation: Record<ContentType, { tags: string[]; paths: string[] }> = {
  service: {
    tags: ["wp:services", "wp:home"],
    paths: ["/", "/services", "/services/[serviceName]"],
  },
  "p-showcase": {
    tags: ["wp:showcase:projects", "wp:showcase:projects:filters", "wp:home:featured-projects", "wp:home"],
    paths: ["/", "/work", "/services/[serviceName]"],
  },
  "d-showcase": {
    tags: ["wp:showcase:demos", "wp:showcase:demos:filters"],
    paths: ["/demo-showcase"],
  },
  "c-feedback": {
    tags: ["wp:feedback", "wp:home:feedback", "wp:home"],
    paths: ["/", "/about-us", "/services", "/services/[serviceName]", "/client-feedback"],
  },
  "industry-type": {
    tags: ["wp:showcase:projects", "wp:showcase:projects:filters", "wp:showcase:demos", "wp:showcase:demos:filters"],
    paths: ["/work", "/demo-showcase"],
  },
  functionality: {
    tags: ["wp:showcase:projects", "wp:showcase:projects:filters", "wp:showcase:demos", "wp:showcase:demos:filters"],
    paths: ["/work", "/demo-showcase"],
  },
  "demo-tags": {
    tags: ["wp:showcase:demos", "wp:showcase:demos:filters"],
    paths: ["/demo-showcase"],
  },
  "project-categories": {
    tags: ["wp:showcase:projects", "wp:showcase:projects:filters", "wp:home:featured-projects", "wp:home"],
    paths: ["/", "/work", "/services/[serviceName]"],
  },
};

const contentAliases: Record<string, ContentType> = {
  service: "service",
  "p-showcase": "p-showcase",
  "project-showcase": "p-showcase",
  "d-showcase": "d-showcase",
  "demo-showcase": "d-showcase",
  "c-feedback": "c-feedback",
  "industry-type": "industry-type",
  functionality: "functionality",
  "demo-tags": "demo-tags",
  "project-categories": "project-categories",
};

/**
 * Exprovia API cache tags a webhook may name directly, e.g. {"tag": "reviews"}
 * or {"tags": ["reviews", "api:insights"]}: "reviews" and any "api:..." tag.
 */
const apiTag = /^(?:reviews|api:[a-z0-9][a-z0-9:_-]{0,150})$/i;

function requestedTags(payload: { tag?: unknown; tags?: unknown }): string[] | null {
  const raw = payload.tags ?? payload.tag;
  if (raw === undefined) return null;
  const list = Array.isArray(raw) ? raw : [raw];
  if (!list.length || list.length > 20) return [];
  return list.every((tag): tag is string => typeof tag === "string" && apiTag.test(tag))
    ? [...new Set(list)]
    : [];
}

function matchesSecret(request: Request, secret: string) {
  const authorization = request.headers.get("authorization") ?? "";
  const supplied = authorization.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : "";
  const expectedBytes = Buffer.from(secret);
  const suppliedBytes = Buffer.from(supplied);
  return (
    suppliedBytes.length === expectedBytes.length &&
    timingSafeEqual(suppliedBytes, expectedBytes)
  );
}

export async function POST(request: Request) {
  const secret = process.env.WORDPRESS_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: "Revalidation is not configured" }, { status: 503 });
  }
  if (!matchesSecret(request, secret)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4096) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }

  let payload: { post_type?: unknown; type?: unknown; taxonomy?: unknown; tag?: unknown; tags?: unknown };
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 4096) {
      return Response.json({ error: "Payload too large" }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
    }
    payload = parsed as typeof payload;
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const tags = requestedTags(payload);
  if (tags) {
    if (!tags.length) {
      return Response.json({ error: "Unsupported cache tag" }, { status: 400 });
    }
    for (const tag of tags) revalidateTag(tag, "max");
    return Response.json({ revalidated: true, tags });
  }

  const candidate = payload.post_type ?? payload.taxonomy ?? payload.type;
  if (
    typeof candidate !== "string" ||
    !Object.hasOwn(contentAliases, candidate)
  ) {
    return Response.json({ error: "Unsupported content type" }, { status: 400 });
  }

  const type = contentAliases[candidate];
  const config = invalidation[type];
  for (const tag of config.tags) revalidateTag(tag, "max");
  for (const path of config.paths) {
    revalidatePath(path, path.includes("[") ? "page" : undefined);
  }

  return Response.json({ revalidated: true, contentType: type });
}
