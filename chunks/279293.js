(r.d(t, { x: () => eO }), r(321073));
var n,
    a,
    s,
    l,
    u,
    o,
    i,
    c = r(991690),
    d = r(182025),
    p = r(730929),
    f = r(418644);
(r(323874), r(14289), r(35956));
var h = r(194139),
    m = (((n = {}).SPAN = "s"), (n.MARK = "m"), (n.INFO = "i"), n);
let _ = /^[a-z][a-z0-9_]*$/,
    T = /^[A-Za-z0-9._:-]+$/,
    E = /^-?\d+(?:\.\d+)?$/,
    R = new Set(Object.values(m)),
    g = "api.total";
function A(e) {
    return (function (e, t, r) {
        if ("api" === e && "" === r) return { kind: "typed", name: g, dur: t, type: "s", start: null, fields: {} };
        let n = (function (e) {
            let [t, ...r] = e.split(";");
            if (!t.startsWith("@") || !R.has(t.slice(1))) return null;
            let n = t.slice(1),
                a = {},
                s = null;
            for (let e of r) {
                let t = e.indexOf("="),
                    r = -1 === t ? e : e.slice(0, t),
                    l = -1 === t ? "" : e.slice(t + 1);
                if (_.test(r) && T.test(l)) {
                    if ("start" === r) {
                        "i" !== n && null == s && E.test(l) && (s = Number(l));
                        continue;
                    }
                    r in a || (a[r] = l);
                }
            }
            return { type: n, start: s, fields: a };
        })(r);
        return null == n ? { kind: "text", name: e, dur: t, desc: r } : { kind: "typed", name: e, dur: t, ...n };
    })(e.name, e.duration, e.description);
}
var M =
        (((a = {}).START = "router.start"),
        (a.TOTAL = "router.total"),
        (a.AUTH_TRACE_GRANT = "router.auth.trace_grant"),
        (a.AUTH_COOKIE_TOKEN = "router.auth.cookie_token"),
        (a.AUTH_HEADER_TOKEN = "router.auth.header_token"),
        (a.AUTH_TICKET = "router.auth.ticket"),
        (a.AUTH_SIGNING_KEY = "router.auth.signing_key"),
        (a.AUTH_PREWARM_SIGNING_KEY = "router.auth.prewarm_signing_key"),
        (a.AUTH_PREWARM_SIGNING_KEY_RESULT = "router.auth.prewarm_signing_key_result"),
        (a.CSP_CONFIG = "router.csp.config"),
        (a.CSP_BUILD = "router.csp.build"),
        (a.UPSTREAM_LOOKUP = "router.upstream.lookup"),
        (a.UPSTREAM_URL_MAPPING = "router.upstream.url_mapping"),
        (a.UPSTREAM_READ_BODY = "router.upstream.read_body"),
        (a.UPSTREAM_RESERVED_PATH = "router.upstream.reserved_path"),
        (a.UPSTREAM_TRANSFORM_REQUEST = "router.upstream.transform_request"),
        (a.UPSTREAM_FETCH = "router.upstream.fetch"),
        (a.UPSTREAM_TRANSFORM_RESPONSE = "router.upstream.transform_response"),
        (a.UPSTREAM_PREWARM = "router.upstream.prewarm"),
        a),
    b =
        (((s = {}).START = "conjure.start"),
        (s.TOTAL = "conjure.total"),
        (s.ROUTE_HOP = "conjure.route.hop"),
        (s.ROUTE_DISPATCH = "conjure.route.dispatch"),
        (s.ROUTE_STATE = "conjure.route.state"),
        (s.ROUTE_VANITY = "conjure.route.vanity"),
        (s.ROUTE_PROJECT = "conjure.route.project"),
        (s.ROUTE_LABEL = "conjure.route.label"),
        (s.FRAME_SESSION = "conjure.frame.session"),
        (s.FRAME_PROXY_TOKEN = "conjure.frame.proxy_token"),
        (s.FRAME_VIEW = "conjure.frame.view"),
        (s.FRAME_MINT_TOKEN = "conjure.frame.mint_token"),
        (s.FRAME_PUBLIC_GUARD = "conjure.frame.public_guard"),
        (s.FRAME_PREVIEW_INSTRUMENT = "conjure.frame.preview_instrument"),
        (s.FRAME_REALTIME_UPGRADE = "conjure.frame.realtime_upgrade"),
        (s.APP_REQUEST = "conjure.app.request"),
        (s.APP_REFETCH = "conjure.app.refetch"),
        (s.APP_STATE = "conjure.app.state"),
        (s.APP_LIVE = "conjure.app.live"),
        (s.APP_READ_CODE = "conjure.app.read_code"),
        (s.APP_READ_TREE = "conjure.app.read_tree"),
        (s.APP_CODE_SIZE = "conjure.app.code_size"),
        (s.APP_BINDINGS = "conjure.app.bindings"),
        (s.APP_LOAD = "conjure.app.load"),
        (s.APP_FETCH = "conjure.app.fetch"),
        (s.APP_FIRST_ASSET = "conjure.app.first_asset"),
        (s.ASSET_FETCH = "conjure.asset.fetch"),
        (s.ASSET_R2 = "conjure.asset.r2"),
        (s.ASSET_CACHE = "conjure.asset.cache"),
        (s.ASSET_SOURCE = "conjure.asset.source"),
        (s.BUILD = "conjure.build"),
        (s.PREWARM_STATE = "conjure.prewarm.state"),
        (s.PREWARM_PING = "conjure.prewarm.ping"),
        (s.PREWARM_RESULT = "conjure.prewarm.result"),
        (s.RPC_START = "conjure.rpc.start"),
        (s.RPC_TOTAL = "conjure.rpc.total"),
        (s.FORK_SOURCE_STATE = "conjure.fork.source_state"),
        (s.FORK_ACCEPT = "conjure.fork.accept"),
        (s.LIVE_UNAVAILABLE = "conjure.live.unavailable"),
        (s.LIVE_DEV_ERROR = "conjure.live.dev_error"),
        s),
    C = (((l = {}).START = "app.start"), (l.TOTAL = "app.total"), l),
    P =
        (((u = {}).KV_PROJECT_CACHE_GET = "cf.kv.project_cache.get"),
        (u.KV_PROJECT_CACHE_PUT = "cf.kv.project_cache.put"),
        (u.KV_PROJECT_CACHE_DELETE = "cf.kv.project_cache.delete"),
        (u.KV_PROJECT_CACHE_LIST = "cf.kv.project_cache.list"),
        (u.KV_PROJECT_SECRETS_GET = "cf.kv.project_secrets.get"),
        (u.R2_ARTIFACTS_GET = "cf.r2.artifacts.get"),
        (u.R2_ARTIFACTS_PUT = "cf.r2.artifacts.put"),
        (u.R2_ARTIFACTS_DELETE = "cf.r2.artifacts.delete"),
        (u.R2_ARTIFACTS_LIST = "cf.r2.artifacts.list"),
        (u.DURABLE_OBJECT_PROJECT_DATABASE_QUERY = "cf.durable_object.project_database.query"),
        (u.DURABLE_OBJECT_PROJECT_DATABASE_EXEC = "cf.durable_object.project_database.exec"),
        u),
    w = (((o = {}).USERS_GET = "discord_api.users.get"), o),
    S = (((i = {}).MEMORY = "memory"), (i.COLO = "colo"), (i.SOURCE = "source"), i),
    O = r(204512),
    j = r(691401);
let v = "page_request",
    y = {
        [d.tP.PROXY_TICKET]: O.C.API,
        [d.tP.APPLICATION]: O.C.API,
        [d.tP.CSP]: O.C.APPLICATION_ROUTER,
        [d.tP.PREWARM]: O.C.APPLICATION_ROUTER,
        [d.tP.IFRAME]: O.C.UNATTRIBUTED,
        [v]: O.C.UNATTRIBUTED,
    },
    I = new Set([d.tP.PROXY_TICKET, d.tP.APPLICATION]),
    $ = "app.",
    N = "app.binding.",
    U = new Map([...Object.values(P).map((e) => [e, O.C.CLOUDFLARE]), ...Object.values(w).map((e) => [e, O.C.API])]),
    k = "why_unattributed",
    L = "summary",
    D = b.ROUTE_HOP,
    x = b.TOTAL,
    q = b.APP_FETCH,
    F = new Set([D, x, q]);
function K(e) {
    return e.phases.ttfb > 0;
}
function H(e) {
    if (e.fromBrowserCache) return { category: O.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!K(e) && 0 === e.phases.download) {
        let t = y[e.kind],
            r = null;
        return (
            t === O.C.UNATTRIBUTED && (r = "The browser hides this request's timing without a trace grant."),
            { category: t, unattributedReason: r, requestTiming: { waitCategory: t, phases: null }, children: [] }
        );
    }
    let t = e.startMs + e.durationMs,
        r = Math.min(e.startMs + e.phases.ttfb, t),
        n = Math.max(r - e.phases.request, e.startMs),
        a = (function (e, t) {
            let { queue: r, dns: n, connect: a, tls: s } = e.phases,
                l = [],
                u = Math.max(t - a, e.startMs),
                o = Math.max(u - n, e.startMs),
                i = Math.max(t - s, u),
                c = Math.min(e.startMs + r, o);
            (es(l, W("network.queue", { start: e.startMs, end: c })), es(l, W("network.dns", { start: o, end: u })));
            let d = W("network.connect", { start: u, end: t });
            return (es(d.children, W("network.tls", { start: i, end: t })), es(l, d), l);
        })(e, n),
        s = (function (e, t) {
            let r,
                n,
                a =
                    ((s = e),
                    (l = t),
                    (r = B(s)),
                    I.has(s.kind)
                        ? ((u = r), (o = l), null == (n = ee(u, g)) ? null : en("api.request", o, n, O.C.API))
                        : (function (e, t, r) {
                              let n = ee(e, M.TOTAL);
                              if (null == n) return null;
                              let a = eu("router.request", ea(r, n.dur, null), O.C.APPLICATION_ROUTER);
                              et(
                                  a,
                                  e.find((e) => e.name === M.START),
                              );
                              let s = ee(e, M.UPSTREAM_FETCH) ?? ee(e, M.UPSTREAM_PREWARM);
                              if (null == s) return a;
                              let l = er(a),
                                  u = en(s.name, l, s, O.C.NETWORK),
                                  o = V(e, t, er(u), !0);
                              return (
                                  null == o
                                      ? ((u.span.category = O.C.UNATTRIBUTED),
                                        (u.span.details = {
                                            ...u.span.details,
                                            [k]: "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                        }))
                                      : (null != o.hop && es(u.children, o.hop), es(u.children, o.conjure)),
                                  es(a.children, u),
                                  a
                              );
                          })(r, Y(s), l));
            if (null == a) {
                var s,
                    l,
                    u,
                    o,
                    i = e,
                    c = t;
                let r = y[i.kind],
                    n = I.has(i.kind) ? null : V(B(i), Y(i), c, !1);
                if (null == n)
                    return W(
                        "request.wait",
                        c,
                        r,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let a = W(
                    "request.wait",
                    c,
                    r,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (es(a.children, n.conjure), a);
            }
            let d = W("request.wait", t);
            return (es(d.children, a), d);
        })(e, { start: n, end: r });
    es(a, s);
    let l = Math.min(r + e.phases.download, t);
    es(a, W("network.download", { start: r, end: l }));
    let { queue: u, dns: o, connect: i, tls: c } = e.phases,
        d = s.span.details?.[k];
    return {
        category: O.C.NETWORK,
        unattributedReason: "string" == typeof d ? d : null,
        requestTiming: {
            waitCategory: s.span.category,
            phases: {
                connectMs: n - e.startMs,
                waitMs: r - n,
                downloadMs: l - r,
                queueMs: u,
                dnsMs: o,
                tcpMs: Math.max(0, i - c),
                tlsMs: c,
            },
        },
        children: a,
    };
}
function W(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : O.C.NETWORK,
        n = arguments.length > 3 ? arguments[3] : void 0,
        a = eu(e, t, r, n);
    return ((a.span.browserPhase = !0), a);
}
function B(e) {
    let t = [];
    for (let r of e.serverTiming) {
        let e = A(r);
        "typed" === e.kind && t.push(e);
    }
    return t;
}
function Y(e) {
    return e.serverTiming
        .map((e) => A(e))
        .filter((e) => e.name.startsWith($) && !G(e) && ("text" === e.kind || e.type !== m.SPAN));
}
function G(e) {
    return "typed" === e.kind && (e.name === C.START || e.name === C.TOTAL || e.name.startsWith(N));
}
function V(e, t, r, n) {
    let a = ee(e, x);
    if (null == a) return null;
    let s = ee(e, D),
        l = null,
        u = ea(r, a.dur, null);
    if (null != s && n) {
        let e = r.end - r.start,
            t = Math.min(a.dur, e),
            n = ea(r, Math.min(s.dur, e - t), 0);
        (((l = eu(D, n, O.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (u = ea(r, t, n.end - r.start)));
    }
    let o = eu("conjure.request", u, O.C.CONJURE_ROUTER);
    et(
        o,
        e.find((e) => e.name === b.START),
    );
    let i = (function (e, t) {
            let r = [],
                n = new Map(),
                a = e.find((e) => e.name === C.START);
            for (let t of e) {
                let e = t.fields.call;
                t.name === b.RPC_START && null != e && n.set(e, t);
            }
            for (let s of e) {
                let e = (function (e) {
                    let t = U.get(e);
                    return null != t
                        ? t
                        : e.startsWith(N)
                          ? O.C.NETWORK
                          : e === C.TOTAL
                            ? O.C.APP
                            : e.startsWith("conjure.")
                              ? O.C.CONJURE_ROUTER
                              : null;
                })(s.name);
                if (null == e || F.has(s.name) || s.type !== m.SPAN || null == s.start || s.start < 0) continue;
                let l = s.fields.call,
                    u = null != l && (s.name.startsWith(N) || s.name.startsWith("conjure.binding.")),
                    o = eu(s.name, ea(t, s.dur, s.start), e),
                    i = 2 * !J.has(s.name);
                (u && et(o, n.get(l)), s.name === C.TOTAL && et(o, a), r.push({ tree: o, rank: i, call: l }));
            }
            return r;
        })(e, u),
        c = ee(e, q);
    if (null != c) {
        let r = en("app.request", u, c, O.C.APP);
        for (let t of e)
            t.name.startsWith($) && t.type === m.SPAN && !G(t) && es(r.children, en(t.name, er(r), t, O.C.APP));
        if (t.length > 0) {
            var d;
            let e,
                n =
                    ((d = t.map((e) => e.name)),
                    (e = new Map()),
                    d.map((t) => {
                        let r = (e.get(t) ?? 0) + 1;
                        return (e.set(t, r), 1 === r ? t : `${t} #${r}`);
                    }));
            r.span.details = {
                ...r.span.details,
                ...Object.fromEntries(
                    t.map((e, t) => [
                        n[t],
                        (function (e) {
                            if ("text" === e.kind) return `${e.dur}ms ${e.desc}`.trim();
                            let t = Object.entries(e.fields).map((e) => {
                                let [t, r] = e;
                                return `${t}=${r}`;
                            });
                            return [...(e.type === m.MARK && null != e.start ? [`at ${e.start}ms`] : []), ...t].join(
                                " ",
                            );
                        })(e),
                    ]),
                ),
            };
        }
        i.push({ tree: r, rank: 1 });
    }
    return (
        (function (e, t) {
            let r = t
                    .filter((e) => {
                        let { tree: t } = e;
                        return el(t);
                    })
                    .sort(z),
                n = [],
                a = new Map();
            for (let { tree: t, call: s } of r) {
                let r = null == s ? void 0 : a.get(s);
                for (; null != r && r.length > 0 && !Q(r[r.length - 1], t);) r.pop();
                if (null != r && r.length > 0) {
                    (r[r.length - 1].children.push(t), r.push(t));
                    continue;
                }
                for (; n.length > 0 && !Q(n[n.length - 1], t);) n.pop();
                ((n[n.length - 1] ?? e).children.push(t), null == s ? n.push(t) : a.set(s, [t]));
            }
        })(o, i),
        { hop: l, conjure: o }
    );
}
let J = new Set([b.APP_REQUEST, b.PREWARM_PING]);
function z(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let r = Z(t.tree) - Z(e.tree);
    return 0 !== r ? r : e.rank - t.rank;
}
function Q(e, t) {
    return (
        !(t.span.start < e.span.start || X(t) > X(e)) &&
        (t.span.name !== e.span.name || t.span.start !== e.span.start || Z(t) !== Z(e))
    );
}
function X(e) {
    return e.span.end ?? e.span.start;
}
function Z(e) {
    return X(e) - e.span.start;
}
function ee(e, t) {
    return e.find((e) => e.name === t && e.type === m.SPAN);
}
function et(e, t) {
    if (null == t || t.type !== m.MARK) return;
    let { colo: r, isolate: n, isolate_age: a, isolate_new: s, version: l } = t.fields,
        u = [
            r,
            [
                n,
                "1" === s ? "new isolate" : null,
                null != a && "1" !== s
                    ? `up ${(function (e) {
                          if (!Number.isFinite(e) || e < 1e3) return `${Math.round(e)}ms`;
                          let t = e / 1e3;
                          return t < 60
                              ? `${Math.round(t)}s`
                              : t < 3600
                                ? `${Math.round(t / 60)}m`
                                : `${Math.round(t / 3600)}h`;
                      })(Number(a))}`
                    : null,
            ]
                .filter((e) => null != e)
                .join(" "),
        ]
            .filter((e) => null != e && "" !== e)
            .join(" \xb7 ");
    "" !== u && (e.span.attrs = { ...e.span.attrs, [L]: u });
    let o = {};
    for (let [e, t] of Object.entries({ colo: r, isolate: n, isolate_age_ms: a, isolate_new: s, version: l }))
        null != t && (o[e] = t);
    e.span.details = { ...e.span.details, ...o };
}
function er(e) {
    return { start: e.span.start, end: e.span.end ?? e.span.start };
}
function en(e, t, r, n) {
    var a;
    let s = t.end - t.start,
        l = ((a = r.dur), Math.max(0, Math.min(a, s)));
    if (null == r.start) {
        let r = eu(e, { start: t.end - l, end: t.end }, n);
        return (
            (r.span.attrs = { ...r.span.attrs, [L]: "approximate" }),
            (r.span.details = {
                ...r.span.details,
                placement: "Approximate. The server reported no start, so this is drawn ending where its parent ends.",
            }),
            r
        );
    }
    let u = Math.max(t.start, Math.min(t.start + r.start, t.end - l));
    return eu(e, { start: u, end: u + l }, n);
}
function ea(e, t, r) {
    let n = e.end - e.start,
        a = Math.max(0, Math.min(t, n)),
        s = e.start + (n - a) / 2;
    return (null != r && (s = Math.min(e.start + r, e.end - a)), { start: s, end: s + a });
}
function es(e, t) {
    el(t) && e.push(t);
}
function el(e) {
    let { start: t, end: r } = e.span;
    return null != r && (0, j.K)(r - t) > 0;
}
function eu(e, t, r) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        a = { name: e, start: t.start, end: t.end, category: r };
    return (r === O.C.UNATTRIBUTED && null != n && (a.details = { [k]: n }), { span: a, children: [] });
}
let eo = new Set([M.START, b.START]);
function ei(e) {
    var t, r;
    if (e.fromBrowserCache)
        return {
            details: { browser_cache: "The browser answered from its cache, so no server or network took any time." },
            labels: ["browser cache"],
        };
    let n = {},
        a = [],
        s = (function (e) {
            let t = new Map();
            for (let r of e) r.name.startsWith("conjure.") && t.set(r.name, A(r));
            return t;
        })(e.serverTiming),
        l = (function (e) {
            let t = e.get(b.START);
            if (t?.kind === "typed" && t.type === m.MARK) {
                let e = t.fields.isolate_age;
                return null != e && Number.isFinite(Number(e)) ? Number(e) : null;
            }
            return e.get("conjure.worker_age")?.dur ?? null;
        })(s);
    null != l &&
        (l <= 1e3
            ? ((n.conjure_isolate =
                  0 === (t = l) ? "new, started by this request" : `new, started ${t}ms before this request`),
              a.push("new Conjure isolate"))
            : (n.conjure_isolate = `warm, started ${(r = l) < 6e4 ? `${Math.round(r / 1e3)}s` : r < 36e5 ? `${Math.round(r / 6e4)}m` : `${Math.round(r / 36e5)}h`} before this request`));
    let u = (function (e) {
        let t = e.get(b.APP_LOAD);
        if (null != t) {
            let e = ec(t, "state");
            switch (e) {
                case "cold":
                    return { detail: `cold, started for this request in ${t.dur}ms`, label: "app code loaded" };
                case "joined":
                    return {
                        detail: `joined another request starting it, and waited ${t.dur}ms`,
                        label: "waited for app code",
                    };
                case "warm":
                    return { detail: "warm, already running", label: null };
                default:
                    return { detail: `${e ?? "loaded"} after ${t.dur}ms`, label: null };
            }
        }
        let r = e.get("conjure.snapshot_load");
        if (null != r) return { detail: `cold, loaded for this request in ${r.dur}ms`, label: "app code loaded" };
        let n = e.get("conjure.child_fetch");
        return null != n
            ? {
                  detail: `already running, or joined another request starting it. This deploy doesn't say which, and the app took ${n.dur}ms`,
                  label: null,
              }
            : null;
    })(s);
    null != u && ((n.app_code = u.detail), null != u.label && a.push(u.label));
    let o = (function (e, t) {
        var r, n, a;
        let s,
            l = {},
            { hits: u, misses: o } = (function (e) {
                let t = [],
                    r = [];
                for (let n of ed(e, b.ASSET_CACHE)) {
                    let e = A(n);
                    ("typed" === e.kind && e.fields.layer === S.COLO ? t : r).push(n);
                }
                return { hits: t, misses: r };
            })(e),
            i = ed(e, b.ASSET_R2),
            c = t.get("conjure.served_asset_r2");
        (u.length > 0 || o.length > 0
            ? ((r = u),
              (s = []),
              (n = o).length > 0 && s.push(`${ep(n.length, "miss", "misses")} in ${ef(n)}ms`),
              r.length > 0 && s.push(`${ep(r.length, "hit", "hits")} in ${ef(r)}ms`),
              (l.asset_cache = s.join(", ")))
            : null != c
              ? (l.asset_cache = `miss, read from storage in ${c.dur}ms`)
              : (t.has("conjure.served_asset_cache") || e.some((e) => "blob_cache_hit" === e.name)) &&
                (l.asset_cache = "hit"),
            i.length > 0 && ((a = i), (l.asset_storage = `${ep(a.length, "read", "reads")} in ${ef(a)}ms`)));
        let d = ec(t.get(b.ASSET_SOURCE), "asset_source");
        return (null != d && (l.asset_source = d), { details: l, missed: o.length > 0 || null != c });
    })(e.serverTiming, s);
    (Object.assign(n, o.details), o.missed && a.push("asset cache miss"));
    let i = ec(s.get(b.BUILD), "tree");
    null != i && (n.build_tree = i);
    let c = ec(s.get(b.BUILD), "deploy");
    return (null != c && (n.deploy_record = c), { details: n, labels: a });
}
function ec(e, t) {
    if (null == e) return null;
    let r = "typed" === e.kind ? e.fields[t] : e.desc;
    return null == r || "" === r ? null : r;
}
function ed(e, t) {
    return e.filter((e) => e.name === t);
}
function ep(e, t, r) {
    return 1 === e ? t : `${e} ${r}`;
}
function ef(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function eh(e, t) {
    let { phases: r } = e,
        n = {};
    if (
        ("" !== e.protocol && (n.protocol = e.protocol),
        null != e.connectionReused && (n.connection = e.connectionReused ? "reused" : "new"),
        null != e.startedBeforeStepMs &&
            ((n.started_before_step_ms = e.startedBeforeStepMs),
            (n.original_duration_ms = Math.round((e.durationMs + e.startedBeforeStepMs) * 10) / 10)),
        (n.transfer_size = e.transferSize),
        (n.queue_ms = r.queue),
        (n.dns_ms = r.dns),
        (n.connect_ms = r.connect),
        (n.tls_ms = r.tls),
        (n.request_ms = r.request),
        r.ttfb > 0 && (n.ttfb_ms = r.ttfb),
        (n.download_ms = r.download),
        !e.fromBrowserCache)
    ) {
        let t = new Map();
        for (let r of e.serverTiming) {
            if (eo.has(r.name)) continue;
            let e = (t.get(r.name) ?? 0) + 1;
            (t.set(r.name, e),
                (n[1 === e ? `server ${r.name}` : `server ${r.name} #${e}`] = (function (e) {
                    let t = `${e.duration}ms`;
                    return "" === e.description ? t : `${t} ${e.description}`;
                })(r)));
        }
        null == e.startedBeforeStepMs &&
            Object.assign(
                n,
                (function (e) {
                    let t = e.serverTiming.find((e) => "api" === e.name);
                    if (null == t) return {};
                    let r = Math.max(0, Math.round((e.durationMs - t.duration) * 10) / 10);
                    return { api_ms: Math.round(10 * t.duration) / 10, outside_api_ms: r };
                })(e),
            );
    }
    return { ...n, ...t.details };
}
function em(e, t) {
    let r = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === r.length ? null : r.join(" \xb7 ");
}
let e_ = { xmlhttprequest: "xhr" };
function eT(e, t, r) {
    let n,
        { category: a, unattributedReason: s, requestTiming: l, children: u } = H(r),
        { path: o, host: i } = (function (e) {
            let t;
            if (e.startsWith("/")) return { path: e.split(/[?#]/)[0], host: null };
            try {
                t = new URL(e);
            } catch {
                return { path: "", host: null };
            }
            return "http:" !== t.protocol && "https:" !== t.protocol
                ? { path: t.protocol, host: null }
                : { path: t.pathname, host: t.host };
        })(t),
        c = ei(r),
        d = em((n = o.split("/").filter((e) => "" !== e))[n.length - 1] ?? null, c),
        p = { path: o };
    null != d && (p.label = d);
    let f = eh(r, c);
    return (
        null != i && (f.host = i),
        null != s && (f[k] = s),
        {
            span: {
                name: e,
                start: r.startMs,
                end: r.startMs + r.durationMs,
                category: a,
                requestTiming: l,
                attrs: p,
                details: f,
            },
            children: u,
        }
    );
}
function eE(e, t) {
    let { startTime: r, responseEnd: n } = e,
        a = e.duration;
    return (
        n > 0 && (a = eR(Math.max(0, n - r))),
        {
            kind: v,
            startMs: eR(t + r),
            durationMs: a,
            phases: (0, h.K)(e),
            connectionReused: (0, h.D)(e, e.fromBrowserCache),
            serverTiming: e.serverTiming ?? [],
            fromBrowserCache: e.fromBrowserCache,
            protocol: e.nextHopProtocol ?? "",
            transferSize: e.transferSize,
        }
    );
}
function eR(e) {
    return Math.round(10 * e) / 10;
}
let eg = new Set([d.nW.FAILED, d.nW.TIMEOUT]),
    eA = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    eM = {
        [d.aY.LAUNCH_STARTED]: !0,
        [d.aY.DISPATCHED]: !0,
        [d.aY.IFRAME_CREATED]: !0,
        [d.aY.IFRAME_LOAD]: !0,
        [d.aY.HANDSHAKE]: !0,
        [d.aY.SHIM_CONNECTED]: !0,
        [d.aY.SDK_READY]: !0,
        [d.aY.FRAME_SHOWN]: !1,
        [d.aY.FRAME_PLACED]: !1,
        [d.aY.REVEALED]: !0,
        [d.aY.FRAME_REPORT]: !1,
    },
    eb = new Set(Object.keys(eM));
function eC(e) {
    return eb.has(e);
}
function eP(e) {
    return `launch.${e}`;
}
let ew = new Set([d.xo.PREFETCHED, d.xo.IN_FLIGHT]),
    eS = new Set([d.xo.OK, d.xo.HOVER_IN_FLIGHT]);
function eO(e) {
    var t, r, n, a;
    let s,
        l,
        u,
        o,
        i = [];
    function h(e) {
        let t = i.length;
        return (i.push({ id: t, ...e }), t);
    }
    function m(e, t) {
        let r = h({ ...e.span, parent: t });
        for (let t of e.children) m(t, r);
    }
    let _ = h(
        ((r = e),
        (l = "string" == typeof (s = c.U[r.surface]) ? s.toLowerCase() : String(r.surface)),
        (u = {
            parent: null,
            name: `launch.${l}`,
            start: 0,
            end: r.totalMs,
            category: O.C.CLIENT,
            attrs: { outcome: r.outcome, trigger: r.trigger, surface: l, closed_by: r.closedBy },
            details: (function (e) {
                let t = { application_id: e.applicationId };
                (e.backgrounded && (t.backgrounded = "page hidden during launch"),
                    null != e.visibleMs && (t.visible_ms = e.visibleMs),
                    null != e.visibleSource && (t.visible_source = e.visibleSource),
                    null != e.revealedMs && (t.revealed_ms = e.revealedMs));
                let r = eU(e);
                if (
                    (null != r && (t.painted_while_hidden_ms = r),
                    null != e.appFirstPaintMs && (t.app_first_paint_ms = e.appFirstPaintMs),
                    null != e.appDomReadyMs && (t.app_dom_ready_ms = e.appDomReadyMs),
                    null != e.iframeLoadMs && (t.iframe_load_ms = e.iframeLoadMs),
                    null != e.pageResponseMs && (t.page_response_ms = e.pageResponseMs),
                    null != e.sdkReadyMs && (t.sdk_ready_ms = e.sdkReadyMs),
                    null != e.pageLoadMs && (t.page_load_ms = e.pageLoadMs),
                    null != e.pageLoadSource && (t.page_load_source = e.pageLoadSource),
                    null != e.sdkVersion && (t.sdk_version = e.sdkVersion),
                    e.capturedMs > e.totalMs)
                ) {
                    let r = Math.round(e.capturedMs);
                    t.record_closed = `+${r}ms`;
                }
                return t;
            })(r),
        }),
        eg.has(r.outcome) && (u.error = r.error ?? r.outcome),
        u),
    );
    for (let r of e.steps) {
        if (!(!eC((t = r.step)) || eM[t])) continue;
        let n = (function (e, t) {
                return eC(t.step) || !ew.has(t.status)
                    ? null
                    : (e.steps.find(
                          (e) => e !== t && e.step === t.step && eS.has(e.status) && e.startMs <= t.startMs,
                      ) ?? null);
            })(e, r),
            a =
                null == n
                    ? h(
                          (function (e, t, r) {
                              var n;
                              let a = {
                                  parent: t,
                                  name: eP(e.step),
                                  start: e.startMs,
                                  end: e$(e, r),
                                  category: O.C.CLIENT,
                              };
                              (eC(e.step) && (a.marker = "moment"),
                                  e.status !== d.xo.OK && (a.attrs = { status: e.status }));
                              let s = eN[e.step];
                              null != s && (a.attrs = { ...a.attrs, label: s });
                              let l = eU(r);
                              return (
                                  e.step === d.aY.REVEALED &&
                                      null != l &&
                                      (a.details = { painted_while_hidden: `${ek(l)}ms before Discord revealed it` }),
                                  e.status === d.xo.FAILED && (a.error = "failed"),
                                  ((n = e).status === d.xo.HOVER_IN_FLIGHT ||
                                      (n.step === d.aY.APPLICATION &&
                                          n.status === d.xo.OK &&
                                          0 === n.resources.length)) &&
                                      ((a.category = O.C.UNATTRIBUTED),
                                      (a.details = {
                                          [k]:
                                              e.step === d.aY.APPLICATION
                                                  ? "No request timing matched the wait for the app record."
                                                  : "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(r, _, e),
                      )
                    : h(
                          (function (e, t, r, n) {
                              let a,
                                  s = e$(e, n),
                                  l = ek(s - e.startMs),
                                  u = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: r,
                                  name: ((a = eP(e.step)), `${a}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: O.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${l}ms, until +${ek(s)}ms`, counted_in: `the earlier ${u} step` },
                              };
                          })(r, n, _, e),
                      );
        for (let t of ((eC(r.step) || null != n) && (a = _), r.resources))
            !(function (t, r) {
                let { category: n, unattributedReason: a, requestTiming: s, children: l } = H(t),
                    u = (function (e, t, r) {
                        let n = e.startMs + e.durationMs,
                            a = ei(e),
                            s = eh(e, a),
                            l = { path: e.path },
                            u = em(null, a);
                        null != u && (l.label = u);
                        let o = n;
                        if (e.kind === d.tP.IFRAME) {
                            let t = ev(r, e);
                            t.ms < n &&
                                ((o = t.ms),
                                (s.reported_end = `+${ek(n)}ms. The browser reports this request as ending at the page's load.`),
                                (s.drawn_until = eI(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: o, attrs: l, details: s };
                    })(t, r, e);
                ((u.category = n), (u.requestTiming = s), null != a && (u.details = { ...u.details, [k]: a }));
                let o = h(u);
                for (let e of l) m(e, o);
            })(t, a);
    }
    let T =
        null ==
        ((o = e.steps.find((e) => e.step === d.aY.IFRAME_CREATED)),
        o?.resources.find((e) => e.kind === d.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === d.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let r = eE(t.navigation, t.offsetMs),
                      n = eT("request.iframe", t.navigation.url, r);
                  return (
                      (n.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...n.span.details,
                      }),
                      n
                  );
              })(e)
            : null;
    null != T && m(T, _);
    let E = (function (e, t) {
            let r = e.steps.find((e) => e.step === d.aY.IFRAME_CREATED);
            if (null == r) return null;
            let n = e.steps.find((e) => e.step === d.aY.SDK_READY),
                a = e.totalMs,
                s = O.C.UNATTRIBUTED,
                l = "The app never said it was ready, so this may not be the page loading.";
            null != n && ((a = n.startMs), (s = O.C.APP), (l = null));
            let u = r.resources.find((e) => e.kind === d.tP.IFRAME),
                o = r.startMs,
                i = `+${ek(o)}ms, when the iframe was created.`;
            if (null == u) {
                let t = null != e.frame ? (0, f.YK)(e.frame) : null;
                null != t && t > r.startMs
                    ? ((o = t), (i = eI({ ms: t, source: "page_report" })))
                    : ((s = O.C.UNATTRIBUTED),
                      (l = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = ev(e, u);
                ((o = t.ms), (i = eI(t)));
            }
            if (a <= o) return null;
            let c = { starts: i };
            return (
                null != l && (c[k] = l), { parent: t, name: "app.page", start: o, end: a, category: s, details: c }
            );
        })(e, _),
        R = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let r = [],
                n = 0;
            for (let s of e.resources) {
                var a;
                let l = eE(s, e.offsetMs);
                if (l.startMs >= t) {
                    n++;
                    continue;
                }
                r.push(
                    eT(
                        `page.${null != (a = s.initiatorType) && /^[a-z]+$/.test(a) ? (e_[a] ?? a) : "other"}`,
                        s.url,
                        l,
                    ),
                );
            }
            return { requests: r, startedAfterLaunch: n };
        })(e.frame, e.totalMs);
        if (((R = t.requests), null != E)) {
            let r,
                s,
                l =
                    ((n = e.frame),
                    (a = t.startedAfterLaunch),
                    (r = {}),
                    n.droppedResources > 0 &&
                        (r.requests_not_reported = `${n.droppedResources}. The page's report left these requests out, so they aren't drawn.`),
                    (s = Object.entries(n.droppedByType).map((e) => {
                        let [t, r] = e;
                        return `${t} ${r}`;
                    })).length > 0 &&
                        (r.requests_by_type = `${s.join(", ")}. Requests that can't hold up a launch, which are only counted.`),
                    n.droppedAfterCutoff > 0 &&
                        (r.requests_after_ready = `${n.droppedAfterCutoff}. Requests that started after the app was READY and its page had loaded and painted, which are only counted.`),
                    n.skippedRequests > 0 &&
                        (r.requests_not_captured = `${n.skippedRequests} more requests not captured. The page's report would have been too long with these, so it stopped before them.`),
                    a > 0 &&
                        (r.requests_after_launch = `${a}. The page started these once the launch had ended, so they aren't drawn.`),
                    r);
            E.details = { ...E.details, ...l };
        }
    }
    let g = _;
    for (let e of (null != E && (g = h(E)), R)) m(e, g);
    if (null != e.frame)
        for (let t of e.frame.marks)
            h(
                (function (e, t, r) {
                    let n = e.name.startsWith(p.O),
                        a = n ? p.O : "app:",
                        s = e.name.startsWith(a) ? e.name.slice(a.length) : e.name,
                        l = t + e.startTime;
                    return {
                        parent: r,
                        name: `mark.${a.slice(0, -1)}`,
                        start: l,
                        end: l,
                        attrs: { label: s },
                        category: n ? O.C.CONJURE_MARK : O.C.APP,
                        marker: "moment",
                    };
                })(t, e.frame.offsetMs, g),
            );
    for (let [t, r] of [
        ["page_response", e.pageResponseMs],
        ["app_dom_ready", e.appDomReadyMs],
        ["app_first_paint", e.appFirstPaintMs],
    ])
        null != r && h(ej(t, "moment", r, _));
    if (null != e.visibleMs) {
        let t = ej("visible", "moment", e.visibleMs, _);
        (null != e.visibleSource && (t.attrs = { source: e.visibleSource }), h(t));
    }
    let A = {
        id: `frame-launch:${e.launchId}`,
        name: "App Launch",
        started_at: e.startedAt,
        as_of: e.totalMs,
        started_by: null,
        spans: i,
        dropped: 0,
        live: !1,
        category_set: "launch",
    };
    return (
        null != e.visibleMs && (A.headline = { label: "Visible in", ms: e.visibleMs }),
        !(e.capturedMs > e.totalMs) ||
            (function (e) {
                let t = 0;
                for (let r of e) null != r.end && r.end > t && (t = r.end);
                return t;
            })(i) <= e.totalMs ||
            (h(ej("ended", "end", e.totalMs, _)), (A.ended_at = e.totalMs)),
        A
    );
}
function ej(e, t, r, n) {
    return { parent: n, name: eP(e), start: r, end: r, category: O.C.CLIENT, marker: t };
}
function ev(e, t) {
    let r = t.startMs + t.durationMs;
    if (K(t)) return { ms: r, source: "response_end" };
    let n = null;
    if ((null != e.frame && (n = (0, f.YK)(e.frame)), null != n && ey(t, n))) return { ms: n, source: "page_report" };
    let a = e.shimConnectedMs;
    return null != a && ey(t, a) ? { ms: a, source: "shim_connected" } : { ms: r, source: "request_end" };
}
function ey(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function eI(e) {
    return `+${ek(e.ms)}ms, ${eA[e.source]}`;
}
function e$(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === d.xo.PENDING ? t.totalMs : e.startMs;
}
let eN = { [d.aY.IFRAME_LOAD]: "reveals the frame", [d.aY.SDK_READY]: "not needed to be visible" };
function eU(e) {
    return null == e.appFirstPaintMs || null == e.revealedMs || e.revealedMs <= e.appFirstPaintMs
        ? null
        : Math.round((e.revealedMs - e.appFirstPaintMs) * 10) / 10;
}
function ek(e) {
    return String(Math.round(10 * e) / 10);
}
