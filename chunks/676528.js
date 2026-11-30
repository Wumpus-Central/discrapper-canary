var r = n(860511),
    a = n(65978),
    o = n(647055),
    i = function (e) {
        return a.slice(0, e.length) === e;
    };
e.exports = i("Bun/")
    ? "BUN"
    : i("Cloudflare-Workers")
      ? "CLOUDFLARE"
      : i("Deno/")
        ? "DENO"
        : i("Node.js/")
          ? "NODE"
          : r.Bun && "string" == typeof Bun.version
            ? "BUN"
            : r.Deno && "object" == typeof Deno.version
              ? "DENO"
              : "process" === o(r.process)
                ? "NODE"
                : r.window && r.document
                  ? "BROWSER"
                  : "REST";
