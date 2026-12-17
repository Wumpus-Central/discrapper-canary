(r.d(t, { x: () => eE }), r(321073));
var n,
    a,
    s,
    l,
    u = r(991690),
    o = r(182025),
    i = r(730929),
    d = r(418644);
(r(323874), r(14289), r(35956));
var c = r(194139),
    p = (((n = {}).SPAN = "s"), (n.MARK = "m"), (n.INFO = "i"), n);
let h = /^[a-z][a-z0-9_]*$/,
    f = /^[A-Za-z0-9._:-]+$/,
    m = /^-?\d+(?:\.\d+)?$/,
    _ = new Set(Object.values(p)),
    g = "api.total";
function E(e) {
    return (function (e, t, r) {
        if ("api" === e && "" === r) return { kind: "typed", name: g, dur: t, type: "s", start: null, fields: {} };
        let n = (function (e) {
            let [t, ...r] = e.split(";");
            if (!t.startsWith("@") || !_.has(t.slice(1))) return null;
            let n = t.slice(1),
                a = {},
                s = null;
            for (let e of r) {
                let t = e.indexOf("="),
                    r = -1 === t ? e : e.slice(0, t),
                    l = -1 === t ? "" : e.slice(t + 1);
                if (h.test(r) && f.test(l)) {
                    if ("start" === r) {
                        "i" !== n && null == s && m.test(l) && (s = Number(l));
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
    T =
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
        (s.FORK_SOURCE_STATE = "conjure.fork.source_state"),
        (s.FORK_ACCEPT = "conjure.fork.accept"),
        (s.LIVE_UNAVAILABLE = "conjure.live.unavailable"),
        (s.LIVE_DEV_ERROR = "conjure.live.dev_error"),
        s),
    R = (((l = {}).MEMORY = "memory"), (l.COLO = "colo"), (l.SOURCE = "source"), l),
    A = r(204512),
    b = r(691401);
let w = "page_request",
    P = {
        [o.tP.PROXY_TICKET]: A.C.API,
        [o.tP.APPLICATION]: A.C.API,
        [o.tP.CSP]: A.C.APPLICATION_ROUTER,
        [o.tP.PREWARM]: A.C.APPLICATION_ROUTER,
        [o.tP.IFRAME]: A.C.UNATTRIBUTED,
        [w]: A.C.UNATTRIBUTED,
    },
    S = new Set([o.tP.PROXY_TICKET, o.tP.APPLICATION]),
    C = "app.",
    y = "why_unattributed",
    v = "summary",
    O = T.ROUTE_HOP,
    j = T.TOTAL,
    $ = T.APP_FETCH,
    I = new Set([O, j, $]);
function N(e) {
    return e.phases.ttfb > 0;
}
function U(e) {
    if (e.fromBrowserCache) return { category: A.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!N(e) && 0 === e.phases.download) {
        let t = P[e.kind],
            r = null;
        return (
            t === A.C.UNATTRIBUTED && (r = "The browser hides this request's timing without a trace grant."),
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
                d = Math.min(e.startMs + r, o);
            (z(l, k("network.queue", { start: e.startMs, end: d })), z(l, k("network.dns", { start: o, end: u })));
            let c = k("network.connect", { start: u, end: t });
            return (z(c.children, k("network.tls", { start: i, end: t })), z(l, c), l);
        })(e, n),
        s = (function (e, t) {
            let r,
                n,
                a =
                    ((s = e),
                    (l = t),
                    (r = x(s)),
                    S.has(s.kind)
                        ? ((u = r), (o = l), null == (n = W(u, g)) ? null : G("api.request", o, n, A.C.API))
                        : (function (e, t, r) {
                              let n = W(e, M.TOTAL);
                              if (null == n) return null;
                              let a = Q("router.request", V(r, n.dur, null), A.C.APPLICATION_ROUTER);
                              B(
                                  a,
                                  e.find((e) => e.name === M.START),
                              );
                              let s = W(e, M.UPSTREAM_FETCH) ?? W(e, M.UPSTREAM_PREWARM);
                              if (null == s) return a;
                              let l = Y(a),
                                  u = G(s.name, l, s, A.C.NETWORK),
                                  o = L(e, t, Y(u), !0);
                              return (
                                  null == o
                                      ? ((u.span.category = A.C.UNATTRIBUTED),
                                        (u.span.details = {
                                            ...u.span.details,
                                            [y]: "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                        }))
                                      : (null != o.hop && z(u.children, o.hop), z(u.children, o.conjure)),
                                  z(a.children, u),
                                  a
                              );
                          })(r, D(s), l));
            if (null == a) {
                var s,
                    l,
                    u,
                    o,
                    i = e,
                    d = t;
                let r = P[i.kind],
                    n = S.has(i.kind) ? null : L(x(i), D(i), d, !1);
                if (null == n)
                    return k(
                        "request.wait",
                        d,
                        r,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let a = k(
                    "request.wait",
                    d,
                    r,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (z(a.children, n.conjure), a);
            }
            let c = k("request.wait", t);
            return (z(c.children, a), c);
        })(e, { start: n, end: r });
    z(a, s);
    let l = Math.min(r + e.phases.download, t);
    z(a, k("network.download", { start: r, end: l }));
    let { queue: u, dns: o, connect: i, tls: d } = e.phases,
        c = s.span.details?.[y];
    return {
        category: A.C.NETWORK,
        unattributedReason: "string" == typeof c ? c : null,
        requestTiming: {
            waitCategory: s.span.category,
            phases: {
                connectMs: n - e.startMs,
                waitMs: r - n,
                downloadMs: l - r,
                queueMs: u,
                dnsMs: o,
                tcpMs: Math.max(0, i - d),
                tlsMs: d,
            },
        },
        children: a,
    };
}
function k(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : A.C.NETWORK,
        n = arguments.length > 3 ? arguments[3] : void 0,
        a = Q(e, t, r, n);
    return ((a.span.browserPhase = !0), a);
}
function x(e) {
    let t = [];
    for (let r of e.serverTiming) {
        let e = E(r);
        "typed" === e.kind && t.push(e);
    }
    return t;
}
function D(e) {
    return e.serverTiming
        .map((e) => E(e))
        .filter((e) => e.name.startsWith(C) && ("text" === e.kind || e.type !== p.SPAN));
}
function L(e, t, r, n) {
    let a = W(e, j);
    if (null == a) return null;
    let s = W(e, O),
        l = null,
        u = V(r, a.dur, null);
    if (null != s && n) {
        let e = r.end - r.start,
            t = Math.min(a.dur, e),
            n = V(r, Math.min(s.dur, e - t), 0);
        (((l = Q(O, n, A.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (u = V(r, t, n.end - r.start)));
    }
    let o = Q("conjure.request", u, A.C.CONJURE_ROUTER);
    B(
        o,
        e.find((e) => e.name === T.START),
    );
    let i = (function (e, t) {
            let r = [];
            for (let n of e) {
                if (
                    !n.name.startsWith("conjure.") ||
                    I.has(n.name) ||
                    n.type !== p.SPAN ||
                    null == n.start ||
                    n.start < 0
                )
                    continue;
                let e = Q(n.name, V(t, n.dur, n.start), A.C.CONJURE_ROUTER),
                    a = 2 * !q.has(n.name);
                r.push({ tree: e, rank: a });
            }
            return r;
        })(e, u),
        d = W(e, $);
    if (null != d) {
        let r = G("app.request", u, d, A.C.APP);
        for (let t of e) t.name.startsWith(C) && t.type === p.SPAN && z(r.children, G(t.name, Y(r), t, A.C.APP));
        if (t.length > 0) {
            var c;
            let e,
                n =
                    ((c = t.map((e) => e.name)),
                    (e = new Map()),
                    c.map((t) => {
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
                            return [...(e.type === p.MARK && null != e.start ? [`at ${e.start}ms`] : []), ...t].join(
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
                        return J(t);
                    })
                    .sort(F),
                n = [];
            for (let { tree: t } of r) {
                for (
                    var a, s;
                    n.length > 0 &&
                    ((a = n[n.length - 1]),
                    (s = t).span.start < a.span.start ||
                        K(s) > K(a) ||
                        (s.span.name === a.span.name && s.span.start === a.span.start && H(s) === H(a)));
                )
                    n.pop();
                ((n[n.length - 1] ?? e).children.push(t), n.push(t));
            }
        })(o, i),
        { hop: l, conjure: o }
    );
}
let q = new Set([T.APP_REQUEST, T.PREWARM_PING]);
function F(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let r = H(t.tree) - H(e.tree);
    return 0 !== r ? r : e.rank - t.rank;
}
function K(e) {
    return e.span.end ?? e.span.start;
}
function H(e) {
    return K(e) - e.span.start;
}
function W(e, t) {
    return e.find((e) => e.name === t && e.type === p.SPAN);
}
function B(e, t) {
    if (null == t || t.type !== p.MARK) return;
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
    "" !== u && (e.span.attrs = { ...e.span.attrs, [v]: u });
    let o = {};
    for (let [e, t] of Object.entries({ colo: r, isolate: n, isolate_age_ms: a, isolate_new: s, version: l }))
        null != t && (o[e] = t);
    e.span.details = { ...e.span.details, ...o };
}
function Y(e) {
    return { start: e.span.start, end: e.span.end ?? e.span.start };
}
function G(e, t, r, n) {
    var a;
    let s = t.end - t.start,
        l = ((a = r.dur), Math.max(0, Math.min(a, s)));
    if (null == r.start) {
        let r = Q(e, { start: t.end - l, end: t.end }, n);
        return (
            (r.span.attrs = { ...r.span.attrs, [v]: "approximate" }),
            (r.span.details = {
                ...r.span.details,
                placement: "Approximate. The server reported no start, so this is drawn ending where its parent ends.",
            }),
            r
        );
    }
    let u = Math.max(t.start, Math.min(t.start + r.start, t.end - l));
    return Q(e, { start: u, end: u + l }, n);
}
function V(e, t, r) {
    let n = e.end - e.start,
        a = Math.max(0, Math.min(t, n)),
        s = e.start + (n - a) / 2;
    return (null != r && (s = Math.min(e.start + r, e.end - a)), { start: s, end: s + a });
}
function z(e, t) {
    J(t) && e.push(t);
}
function J(e) {
    let { start: t, end: r } = e.span;
    return null != r && (0, b.K)(r - t) > 0;
}
function Q(e, t, r) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        a = { name: e, start: t.start, end: t.end, category: r };
    return (r === A.C.UNATTRIBUTED && null != n && (a.details = { [y]: n }), { span: a, children: [] });
}
let X = new Set([M.START, T.START]);
function Z(e) {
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
            for (let r of e) r.name.startsWith("conjure.") && t.set(r.name, E(r));
            return t;
        })(e.serverTiming),
        l = (function (e) {
            let t = e.get(T.START);
            if (t?.kind === "typed" && t.type === p.MARK) {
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
        let t = e.get(T.APP_LOAD);
        if (null != t) {
            let e = ee(t, "state");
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
                for (let n of et(e, T.ASSET_CACHE)) {
                    let e = E(n);
                    ("typed" === e.kind && e.fields.layer === R.COLO ? t : r).push(n);
                }
                return { hits: t, misses: r };
            })(e),
            i = et(e, T.ASSET_R2),
            d = t.get("conjure.served_asset_r2");
        (u.length > 0 || o.length > 0
            ? ((r = u),
              (s = []),
              (n = o).length > 0 && s.push(`${er(n.length, "miss", "misses")} in ${en(n)}ms`),
              r.length > 0 && s.push(`${er(r.length, "hit", "hits")} in ${en(r)}ms`),
              (l.asset_cache = s.join(", ")))
            : null != d
              ? (l.asset_cache = `miss, read from storage in ${d.dur}ms`)
              : (t.has("conjure.served_asset_cache") || e.some((e) => "blob_cache_hit" === e.name)) &&
                (l.asset_cache = "hit"),
            i.length > 0 && ((a = i), (l.asset_storage = `${er(a.length, "read", "reads")} in ${en(a)}ms`)));
        let c = ee(t.get(T.ASSET_SOURCE), "asset_source");
        return (null != c && (l.asset_source = c), { details: l, missed: o.length > 0 || null != d });
    })(e.serverTiming, s);
    (Object.assign(n, o.details), o.missed && a.push("asset cache miss"));
    let i = ee(s.get(T.BUILD), "tree");
    null != i && (n.build_tree = i);
    let d = ee(s.get(T.BUILD), "deploy");
    return (null != d && (n.deploy_record = d), { details: n, labels: a });
}
function ee(e, t) {
    if (null == e) return null;
    let r = "typed" === e.kind ? e.fields[t] : e.desc;
    return null == r || "" === r ? null : r;
}
function et(e, t) {
    return e.filter((e) => e.name === t);
}
function er(e, t, r) {
    return 1 === e ? t : `${e} ${r}`;
}
function en(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function ea(e, t) {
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
            if (X.has(r.name)) continue;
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
function es(e, t) {
    let r = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === r.length ? null : r.join(" \xb7 ");
}
let el = { xmlhttprequest: "xhr" };
function eu(e, t, r) {
    let n,
        { category: a, unattributedReason: s, requestTiming: l, children: u } = U(r),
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
        d = Z(r),
        c = es((n = o.split("/").filter((e) => "" !== e))[n.length - 1] ?? null, d),
        p = { path: o };
    null != c && (p.label = c);
    let h = ea(r, d);
    return (
        null != i && (h.host = i),
        null != s && (h[y] = s),
        {
            span: {
                name: e,
                start: r.startMs,
                end: r.startMs + r.durationMs,
                category: a,
                requestTiming: l,
                attrs: p,
                details: h,
            },
            children: u,
        }
    );
}
function eo(e, t) {
    let { startTime: r, responseEnd: n } = e,
        a = e.duration;
    return (
        n > 0 && (a = ei(Math.max(0, n - r))),
        {
            kind: w,
            startMs: ei(t + r),
            durationMs: a,
            phases: (0, c.K)(e),
            connectionReused: (0, c.D)(e, e.fromBrowserCache),
            serverTiming: e.serverTiming ?? [],
            fromBrowserCache: e.fromBrowserCache,
            protocol: e.nextHopProtocol ?? "",
            transferSize: e.transferSize,
        }
    );
}
function ei(e) {
    return Math.round(10 * e) / 10;
}
let ed = new Set([o.nW.FAILED, o.nW.TIMEOUT]),
    ec = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    ep = {
        [o.aY.LAUNCH_STARTED]: !0,
        [o.aY.DISPATCHED]: !0,
        [o.aY.IFRAME_CREATED]: !0,
        [o.aY.IFRAME_LOAD]: !0,
        [o.aY.HANDSHAKE]: !0,
        [o.aY.SHIM_CONNECTED]: !0,
        [o.aY.SDK_READY]: !0,
        [o.aY.FRAME_SHOWN]: !1,
        [o.aY.FRAME_PLACED]: !1,
        [o.aY.REVEALED]: !0,
        [o.aY.FRAME_REPORT]: !1,
    },
    eh = new Set(Object.keys(ep));
function ef(e) {
    return eh.has(e);
}
function em(e) {
    return `launch.${e}`;
}
let e_ = new Set([o.xo.PREFETCHED, o.xo.IN_FLIGHT]),
    eg = new Set([o.xo.OK, o.xo.HOVER_IN_FLIGHT]);
function eE(e) {
    var t, r, n, a;
    let s,
        l,
        c,
        p,
        h = [];
    function f(e) {
        let t = h.length;
        return (h.push({ id: t, ...e }), t);
    }
    function m(e, t) {
        let r = f({ ...e.span, parent: t });
        for (let t of e.children) m(t, r);
    }
    let _ = f(
        ((r = e),
        (l = "string" == typeof (s = u.U[r.surface]) ? s.toLowerCase() : String(r.surface)),
        (c = {
            parent: null,
            name: `launch.${l}`,
            start: 0,
            end: r.totalMs,
            category: A.C.CLIENT,
            attrs: { outcome: r.outcome, trigger: r.trigger, surface: l, closed_by: r.closedBy },
            details: (function (e) {
                let t = { application_id: e.applicationId };
                (e.backgrounded && (t.backgrounded = "page hidden during launch"),
                    null != e.visibleMs && (t.visible_ms = e.visibleMs),
                    null != e.visibleSource && (t.visible_source = e.visibleSource),
                    null != e.revealedMs && (t.revealed_ms = e.revealedMs));
                let r = eP(e);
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
        ed.has(r.outcome) && (c.error = r.error ?? r.outcome),
        c),
    );
    for (let r of e.steps) {
        if (!(!ef((t = r.step)) || ep[t])) continue;
        let n = (function (e, t) {
                return ef(t.step) || !e_.has(t.status)
                    ? null
                    : (e.steps.find(
                          (e) => e !== t && e.step === t.step && eg.has(e.status) && e.startMs <= t.startMs,
                      ) ?? null);
            })(e, r),
            a =
                null == n
                    ? f(
                          (function (e, t, r) {
                              var n;
                              let a = {
                                  parent: t,
                                  name: em(e.step),
                                  start: e.startMs,
                                  end: eb(e, r),
                                  category: A.C.CLIENT,
                              };
                              (ef(e.step) && (a.marker = "moment"),
                                  e.status !== o.xo.OK && (a.attrs = { status: e.status }));
                              let s = ew[e.step];
                              null != s && (a.attrs = { ...a.attrs, label: s });
                              let l = eP(r);
                              return (
                                  e.step === o.aY.REVEALED &&
                                      null != l &&
                                      (a.details = { painted_while_hidden: `${eS(l)}ms before Discord revealed it` }),
                                  e.status === o.xo.FAILED && (a.error = "failed"),
                                  ((n = e).status === o.xo.HOVER_IN_FLIGHT ||
                                      (n.step === o.aY.APPLICATION &&
                                          n.status === o.xo.OK &&
                                          0 === n.resources.length)) &&
                                      ((a.category = A.C.UNATTRIBUTED),
                                      (a.details = {
                                          [y]:
                                              e.step === o.aY.APPLICATION
                                                  ? "No request timing matched the wait for the app record."
                                                  : "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(r, _, e),
                      )
                    : f(
                          (function (e, t, r, n) {
                              let a,
                                  s = eb(e, n),
                                  l = eS(s - e.startMs),
                                  u = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: r,
                                  name: ((a = em(e.step)), `${a}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: A.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${l}ms, until +${eS(s)}ms`, counted_in: `the earlier ${u} step` },
                              };
                          })(r, n, _, e),
                      );
        for (let t of ((ef(r.step) || null != n) && (a = _), r.resources))
            !(function (t, r) {
                let { category: n, unattributedReason: a, requestTiming: s, children: l } = U(t),
                    u = (function (e, t, r) {
                        let n = e.startMs + e.durationMs,
                            a = Z(e),
                            s = ea(e, a),
                            l = { path: e.path },
                            u = es(null, a);
                        null != u && (l.label = u);
                        let i = n;
                        if (e.kind === o.tP.IFRAME) {
                            let t = eT(r, e);
                            t.ms < n &&
                                ((i = t.ms),
                                (s.reported_end = `+${eS(n)}ms. The browser reports this request as ending at the page's load.`),
                                (s.drawn_until = eA(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: i, attrs: l, details: s };
                    })(t, r, e);
                ((u.category = n), (u.requestTiming = s), null != a && (u.details = { ...u.details, [y]: a }));
                let i = f(u);
                for (let e of l) m(e, i);
            })(t, a);
    }
    let g =
        null ==
        ((p = e.steps.find((e) => e.step === o.aY.IFRAME_CREATED)),
        p?.resources.find((e) => e.kind === o.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === o.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let r = eo(t.navigation, t.offsetMs),
                      n = eu("request.iframe", t.navigation.url, r);
                  return (
                      (n.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...n.span.details,
                      }),
                      n
                  );
              })(e)
            : null;
    null != g && m(g, _);
    let E = (function (e, t) {
            let r = e.steps.find((e) => e.step === o.aY.IFRAME_CREATED);
            if (null == r) return null;
            let n = e.steps.find((e) => e.step === o.aY.SDK_READY),
                a = e.totalMs,
                s = A.C.UNATTRIBUTED,
                l = "The app never said it was ready, so this may not be the page loading.";
            null != n && ((a = n.startMs), (s = A.C.APP), (l = null));
            let u = r.resources.find((e) => e.kind === o.tP.IFRAME),
                i = r.startMs,
                c = `+${eS(i)}ms, when the iframe was created.`;
            if (null == u) {
                let t = null != e.frame ? (0, d.YK)(e.frame) : null;
                null != t && t > r.startMs
                    ? ((i = t), (c = eA({ ms: t, source: "page_report" })))
                    : ((s = A.C.UNATTRIBUTED),
                      (l = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = eT(e, u);
                ((i = t.ms), (c = eA(t)));
            }
            if (a <= i) return null;
            let p = { starts: c };
            return (
                null != l && (p[y] = l), { parent: t, name: "app.page", start: i, end: a, category: s, details: p }
            );
        })(e, _),
        M = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let r = [],
                n = 0;
            for (let s of e.resources) {
                var a;
                let l = eo(s, e.offsetMs);
                if (l.startMs >= t) {
                    n++;
                    continue;
                }
                r.push(
                    eu(
                        `page.${null != (a = s.initiatorType) && /^[a-z]+$/.test(a) ? (el[a] ?? a) : "other"}`,
                        s.url,
                        l,
                    ),
                );
            }
            return { requests: r, startedAfterLaunch: n };
        })(e.frame, e.totalMs);
        if (((M = t.requests), null != E)) {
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
    let T = _;
    for (let e of (null != E && (T = f(E)), M)) m(e, T);
    if (null != e.frame)
        for (let t of e.frame.marks)
            f(
                (function (e, t, r) {
                    let n = e.name.startsWith(i.O),
                        a = n ? i.O : "app:",
                        s = e.name.startsWith(a) ? e.name.slice(a.length) : e.name,
                        l = t + e.startTime;
                    return {
                        parent: r,
                        name: `mark.${a.slice(0, -1)}`,
                        start: l,
                        end: l,
                        attrs: { label: s },
                        category: n ? A.C.CONJURE_MARK : A.C.APP,
                        marker: "moment",
                    };
                })(t, e.frame.offsetMs, T),
            );
    for (let [t, r] of [
        ["page_response", e.pageResponseMs],
        ["app_dom_ready", e.appDomReadyMs],
        ["app_first_paint", e.appFirstPaintMs],
    ])
        null != r && f(eM(t, "moment", r, _));
    if (null != e.visibleMs) {
        let t = eM("visible", "moment", e.visibleMs, _);
        (null != e.visibleSource && (t.attrs = { source: e.visibleSource }), f(t));
    }
    let R = {
        id: `frame-launch:${e.launchId}`,
        name: "App Launch",
        started_at: e.startedAt,
        as_of: e.totalMs,
        started_by: null,
        spans: h,
        dropped: 0,
        live: !1,
        category_set: "launch",
    };
    return (
        null != e.visibleMs && (R.headline = { label: "Visible in", ms: e.visibleMs }),
        !(e.capturedMs > e.totalMs) ||
            (function (e) {
                let t = 0;
                for (let r of e) null != r.end && r.end > t && (t = r.end);
                return t;
            })(h) <= e.totalMs ||
            (f(eM("ended", "end", e.totalMs, _)), (R.ended_at = e.totalMs)),
        R
    );
}
function eM(e, t, r, n) {
    return { parent: n, name: em(e), start: r, end: r, category: A.C.CLIENT, marker: t };
}
function eT(e, t) {
    let r = t.startMs + t.durationMs;
    if (N(t)) return { ms: r, source: "response_end" };
    let n = null;
    if ((null != e.frame && (n = (0, d.YK)(e.frame)), null != n && eR(t, n))) return { ms: n, source: "page_report" };
    let a = e.shimConnectedMs;
    return null != a && eR(t, a) ? { ms: a, source: "shim_connected" } : { ms: r, source: "request_end" };
}
function eR(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function eA(e) {
    return `+${eS(e.ms)}ms, ${ec[e.source]}`;
}
function eb(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === o.xo.PENDING ? t.totalMs : e.startMs;
}
let ew = { [o.aY.IFRAME_LOAD]: "reveals the frame", [o.aY.SDK_READY]: "not needed to be visible" };
function eP(e) {
    return null == e.appFirstPaintMs || null == e.revealedMs || e.revealedMs <= e.appFirstPaintMs
        ? null
        : Math.round((e.revealedMs - e.appFirstPaintMs) * 10) / 10;
}
function eS(e) {
    return String(Math.round(10 * e) / 10);
}
