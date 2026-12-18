(n.d(t, { x: () => eo }), n(321073));
var r = n(991690),
    s = n(182025),
    a = n(730929),
    l = n(418644);
(n(323874), n(14289), n(35956));
var i = n(194139),
    u = n(214657),
    o = n(204512),
    d = n(691401);
let c = "page_request",
    p = {
        [s.tP.PROXY_TICKET]: o.C.API,
        [s.tP.APPLICATION]: o.C.API,
        [s.tP.CSP]: o.C.APPLICATION_ROUTER,
        [s.tP.PREWARM]: o.C.APPLICATION_ROUTER,
        [s.tP.IFRAME]: o.C.UNATTRIBUTED,
        [c]: o.C.UNATTRIBUTED,
    },
    h = new Set([s.tP.PROXY_TICKET, s.tP.APPLICATION]),
    f = "app.",
    m = "app.binding.",
    g = new Map([
        ...Object.values(u.mU).map((e) => [e, o.C.CLOUDFLARE]),
        ...Object.values(u.XU).map((e) => [e, o.C.API]),
    ]),
    _ = "why_unattributed",
    M = "summary",
    b = u.Bi.ROUTE_HOP,
    T = u.Bi.TOTAL,
    w = u.Bi.APP_FETCH,
    R = new Set([b, T, w]);
function A(e) {
    return e.phases.ttfb > 0;
}
function E(e) {
    if (e.fromBrowserCache) return { category: o.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!A(e) && 0 === e.phases.download) {
        let t = p[e.kind],
            n = null;
        return (
            t === o.C.UNATTRIBUTED && (n = "The browser hides this request's timing without a trace grant."),
            { category: t, unattributedReason: n, requestTiming: { waitCategory: t, phases: null }, children: [] }
        );
    }
    let t = e.startMs + e.durationMs,
        n = Math.min(e.startMs + e.phases.ttfb, t),
        r = Math.max(n - e.phases.request, e.startMs),
        s = (function (e, t) {
            let { queue: n, dns: r, connect: s, tls: a } = e.phases,
                l = [],
                i = Math.max(t - s, e.startMs),
                u = Math.max(i - r, e.startMs),
                o = Math.max(t - a, i),
                d = Math.min(e.startMs + n, u);
            (L(l, y("network.queue", { start: e.startMs, end: d })), L(l, y("network.dns", { start: u, end: i })));
            let c = y("network.connect", { start: i, end: t });
            return (L(c.children, y("network.tls", { start: o, end: t })), L(l, c), l);
        })(e, r),
        a = (function (e, t) {
            let n,
                r,
                s =
                    ((a = e),
                    (l = t),
                    (n = C(a)),
                    h.has(a.kind)
                        ? ((i = n), (d = l), null == (r = j(i, u.$n)) ? null : D("api.request", d, r, o.C.API))
                        : (function (e, t, n) {
                              let r = j(e, u.I8.TOTAL);
                              if (null == r) return null;
                              let s = F("router.request", U(n, r.dur, null), o.C.APPLICATION_ROUTER);
                              N(
                                  s,
                                  e.find((e) => e.name === u.I8.START),
                              );
                              let a = j(e, u.I8.UPSTREAM_FETCH) ?? j(e, u.I8.UPSTREAM_PREWARM);
                              if (null == a) return s;
                              let l = q(s),
                                  i = D(a.name, l, a, o.C.NETWORK),
                                  d = I(e, t, q(i), !0);
                              return (
                                  null == d
                                      ? ((i.span.category = o.C.UNATTRIBUTED),
                                        (i.span.details = {
                                            ...i.span.details,
                                            [_]: "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                        }))
                                      : (null != d.hop && L(i.children, d.hop), L(i.children, d.conjure)),
                                  L(s.children, i),
                                  s
                              );
                          })(n, v(a), l));
            if (null == s) {
                var a,
                    l,
                    i,
                    d,
                    c = e,
                    f = t;
                let n = p[c.kind],
                    r = h.has(c.kind) ? null : I(C(c), v(c), f, !1);
                if (null == r)
                    return y(
                        "request.wait",
                        f,
                        n,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let s = y(
                    "request.wait",
                    f,
                    n,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (L(s.children, r.conjure), s);
            }
            let m = y("request.wait", t);
            return (L(m.children, s), m);
        })(e, { start: r, end: n });
    L(s, a);
    let l = Math.min(n + e.phases.download, t);
    L(s, y("network.download", { start: n, end: l }));
    let { queue: i, dns: d, connect: c, tls: f } = e.phases,
        m = a.span.details?.[_];
    return {
        category: o.C.NETWORK,
        unattributedReason: "string" == typeof m ? m : null,
        requestTiming: {
            waitCategory: a.span.category,
            phases: {
                connectMs: r - e.startMs,
                waitMs: n - r,
                downloadMs: l - n,
                queueMs: i,
                dnsMs: d,
                tcpMs: Math.max(0, c - f),
                tlsMs: f,
            },
        },
        children: s,
    };
}
function y(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : o.C.NETWORK,
        r = arguments.length > 3 ? arguments[3] : void 0,
        s = F(e, t, n, r);
    return ((s.span.browserPhase = !0), s);
}
function C(e) {
    let t = [];
    for (let n of e.serverTiming) {
        let e = (0, u.IV)(n);
        "typed" === e.kind && t.push(e);
    }
    return t;
}
function v(e) {
    return e.serverTiming
        .map((e) => (0, u.IV)(e))
        .filter((e) => e.name.startsWith(f) && !$(e) && ("text" === e.kind || e.type !== u.IZ.SPAN));
}
function $(e) {
    return "typed" === e.kind && (e.name === u.MQ.START || e.name === u.MQ.TOTAL || e.name.startsWith(m));
}
function I(e, t, n, r) {
    let s = j(e, T);
    if (null == s) return null;
    let a = j(e, b),
        l = null,
        i = U(n, s.dur, null);
    if (null != a && r) {
        let e = n.end - n.start,
            t = Math.min(s.dur, e),
            r = U(n, Math.min(a.dur, e - t), 0);
        (((l = F(b, r, o.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (i = U(n, t, r.end - n.start)));
    }
    let d = F("conjure.request", i, o.C.CONJURE_ROUTER);
    N(
        d,
        e.find((e) => e.name === u.Bi.START),
    );
    let c = (function (e, t) {
            let n = [],
                r = new Map(),
                s = e.find((e) => e.name === u.MQ.START);
            for (let t of e) {
                let e = t.fields[u.sx];
                t.name === u.Bi.RPC_START && null != e && r.set(e, t);
            }
            for (let a of e) {
                let e = (function (e) {
                    let t = g.get(e);
                    return null != t
                        ? t
                        : e.startsWith(m)
                          ? o.C.NETWORK
                          : e === u.MQ.TOTAL
                            ? o.C.APP
                            : e.startsWith("conjure.")
                              ? o.C.CONJURE_ROUTER
                              : null;
                })(a.name);
                if (null == e || R.has(a.name) || a.type !== u.IZ.SPAN || null == a.start || a.start < 0) continue;
                let l = a.fields[u.sx],
                    i = null != l && (a.name.startsWith(m) || a.name.startsWith("conjure.binding.")),
                    d = F(a.name, U(t, a.dur, a.start), e),
                    c = 2 * !P.has(a.name);
                (g.has(a.name) && (c = 3),
                    i && N(d, r.get(l)),
                    a.name === u.MQ.TOTAL && N(d, s),
                    n.push({ tree: d, rank: c, call: l }));
            }
            return n;
        })(e, i),
        p = j(e, w);
    if (null != p) {
        let n = D("app.request", i, p, o.C.APP);
        for (let t of e)
            t.name.startsWith(f) && t.type === u.IZ.SPAN && !$(t) && L(n.children, D(t.name, q(n), t, o.C.APP));
        if (t.length > 0) {
            let e = (0, u.a9)(t.map((e) => e.name));
            n.span.details = {
                ...n.span.details,
                ...Object.fromEntries(
                    t.map((t, n) => [
                        e[n],
                        (function (e) {
                            if ("text" === e.kind) return `${e.dur}ms ${e.desc}`.trim();
                            let t = Object.entries(e.fields).map((e) => {
                                let [t, n] = e;
                                return `${t}=${n}`;
                            });
                            return [...(e.type === u.IZ.MARK && null != e.start ? [`at ${e.start}ms`] : []), ...t].join(
                                " ",
                            );
                        })(t),
                    ]),
                ),
            };
        }
        c.push({ tree: n, rank: 1 });
    }
    return (
        (function (e, t) {
            let n = t
                    .filter((e) => {
                        let { tree: t } = e;
                        return B(t);
                    })
                    .sort(O),
                r = [],
                s = new Map();
            for (let { tree: t, call: a, rank: l } of n) {
                let n = null == a ? void 0 : s.get(a);
                for (; null != n && n.length > 0 && !S(n[n.length - 1], t);) n.pop();
                if (null != n && n.length > 0) {
                    (n[n.length - 1].children.push(t), n.push(t));
                    continue;
                }
                for (; r.length > 0 && !S(r[r.length - 1], t);) r.pop();
                ((r[r.length - 1] ?? e).children.push(t), null == a ? 3 !== l && r.push(t) : s.set(a, [t]));
            }
        })(d, c),
        { hop: l, conjure: d }
    );
}
let P = new Set([u.Bi.APP_REQUEST, u.Bi.PREWARM_PING]);
function O(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let n = x(t.tree) - x(e.tree);
    return 0 !== n ? n : e.rank - t.rank;
}
function S(e, t) {
    return (
        !(t.span.start < e.span.start || k(t) > k(e)) &&
        (t.span.name !== e.span.name || t.span.start !== e.span.start || x(t) !== x(e))
    );
}
function k(e) {
    return e.span.end ?? e.span.start;
}
function x(e) {
    return k(e) - e.span.start;
}
function j(e, t) {
    return e.find((e) => e.name === t && e.type === u.IZ.SPAN);
}
function N(e, t) {
    if (null == t || t.type !== u.IZ.MARK) return;
    let { colo: n, isolate: r, isolate_age: s, isolate_new: a, version: l } = t.fields,
        i = [
            n,
            [
                r,
                "1" === a ? "new isolate" : null,
                null != s && "1" !== a
                    ? `up ${(function (e) {
                          if (!Number.isFinite(e) || e < 1e3) return `${Math.round(e)}ms`;
                          let t = e / 1e3;
                          return t < 60
                              ? `${Math.round(t)}s`
                              : t < 3600
                                ? `${Math.round(t / 60)}m`
                                : `${Math.round(t / 3600)}h`;
                      })(Number(s))}`
                    : null,
            ]
                .filter((e) => null != e)
                .join(" "),
        ]
            .filter((e) => null != e && "" !== e)
            .join(" \xb7 ");
    "" !== i && (e.span.attrs = { ...e.span.attrs, [M]: i });
    let o = {};
    for (let [e, t] of Object.entries({ colo: n, isolate: r, isolate_age_ms: s, isolate_new: a, version: l }))
        null != t && (o[e] = t);
    e.span.details = { ...e.span.details, ...o };
}
function q(e) {
    return { start: e.span.start, end: e.span.end ?? e.span.start };
}
function D(e, t, n, r) {
    var s;
    let a = t.end - t.start,
        l = ((s = n.dur), Math.max(0, Math.min(s, a)));
    if (null == n.start) {
        let n = F(e, { start: t.end - l, end: t.end }, r);
        return (
            (n.span.attrs = { ...n.span.attrs, [M]: "approximate" }),
            (n.span.details = {
                ...n.span.details,
                placement: "Approximate. The server reported no start, so this is drawn ending where its parent ends.",
            }),
            n
        );
    }
    let i = Math.max(t.start, Math.min(t.start + n.start, t.end - l));
    return F(e, { start: i, end: i + l }, r);
}
function U(e, t, n) {
    let r = e.end - e.start,
        s = Math.max(0, Math.min(t, r)),
        a = e.start + (r - s) / 2;
    return (null != n && (a = Math.min(e.start + n, e.end - s)), { start: a, end: a + s });
}
function L(e, t) {
    B(t) && e.push(t);
}
function B(e) {
    let { start: t, end: n } = e.span;
    return null != n && (0, d.K)(n - t) > 0;
}
function F(e, t, n) {
    let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        s = { name: e, start: t.start, end: t.end, category: n };
    return (n === o.C.UNATTRIBUTED && null != r && (s.details = { [_]: r }), { span: s, children: [] });
}
let W = new Set([u.I8.START, u.Bi.START]);
function K(e) {
    var t, n;
    if (e.fromBrowserCache)
        return {
            details: { browser_cache: "The browser answered from its cache, so no server or network took any time." },
            labels: ["browser cache"],
        };
    let r = {},
        s = [],
        a = (function (e) {
            let t = new Map();
            for (let n of e) n.name.startsWith("conjure.") && t.set(n.name, (0, u.IV)(n));
            return t;
        })(e.serverTiming),
        l = (function (e) {
            let t = e.get(u.Bi.START);
            if (t?.kind === "typed" && t.type === u.IZ.MARK) {
                let e = t.fields.isolate_age;
                return null != e && Number.isFinite(Number(e)) ? Number(e) : null;
            }
            return e.get("conjure.worker_age")?.dur ?? null;
        })(a);
    null != l &&
        (l <= 1e3
            ? ((r.conjure_isolate =
                  0 === (t = l) ? "new, started by this request" : `new, started ${t}ms before this request`),
              s.push("new Conjure isolate"))
            : (r.conjure_isolate = `warm, started ${(n = l) < 6e4 ? `${Math.round(n / 1e3)}s` : n < 36e5 ? `${Math.round(n / 6e4)}m` : `${Math.round(n / 36e5)}h`} before this request`));
    let i = (function (e) {
        let t = e.get(u.Bi.APP_LOAD);
        if (null != t) {
            let e = Y(t, "state");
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
        let n = e.get("conjure.snapshot_load");
        if (null != n) return { detail: `cold, loaded for this request in ${n.dur}ms`, label: "app code loaded" };
        let r = e.get("conjure.child_fetch");
        return null != r
            ? {
                  detail: `already running, or joined another request starting it. This deploy doesn't say which, and the app took ${r.dur}ms`,
                  label: null,
              }
            : null;
    })(a);
    null != i && ((r.app_code = i.detail), null != i.label && s.push(i.label));
    let o = (function (e, t) {
        var n, r, s;
        let a,
            l = {},
            { hits: i, misses: o } = (function (e) {
                let t = [],
                    n = [];
                for (let r of H(e, u.Bi.ASSET_CACHE)) {
                    let e = (0, u.IV)(r);
                    ("typed" === e.kind && e.fields.layer === u.km.COLO ? t : n).push(r);
                }
                return { hits: t, misses: n };
            })(e),
            d = H(e, u.mU.R2_ARTIFACTS_GET).filter((e) => {
                let t = (0, u.IV)(e);
                return "typed" === t.kind && null != t.fields.asset_source;
            }),
            c = t.get("conjure.served_asset_r2");
        (i.length > 0 || o.length > 0
            ? ((n = i),
              (a = []),
              (r = o).length > 0 && a.push(`${V(r.length, "miss", "misses")} in ${z(r)}ms`),
              n.length > 0 && a.push(`${V(n.length, "hit", "hits")} in ${z(n)}ms`),
              (l.asset_cache = a.join(", ")))
            : null != c
              ? (l.asset_cache = `miss, read from storage in ${c.dur}ms`)
              : (t.has("conjure.served_asset_cache") || e.some((e) => "blob_cache_hit" === e.name)) &&
                (l.asset_cache = "hit"),
            d.length > 0 && ((s = d), (l.asset_storage = `${V(s.length, "read", "reads")} in ${z(s)}ms`)));
        let p = Y(t.get(u.Bi.ASSET_SOURCE), "asset_source");
        return (null != p && (l.asset_source = p), { details: l, missed: o.length > 0 || null != c });
    })(e.serverTiming, a);
    (Object.assign(r, o.details), o.missed && s.push("asset cache miss"));
    let d = Y(a.get(u.Bi.BUILD), "tree");
    null != d && (r.build_tree = d);
    let c = Y(a.get(u.Bi.BUILD), "deploy");
    return (null != c && (r.deploy_record = c), { details: r, labels: s });
}
function Y(e, t) {
    if (null == e) return null;
    let n = "typed" === e.kind ? e.fields[t] : e.desc;
    return null == n || "" === n ? null : n;
}
function H(e, t) {
    return e.filter((e) => e.name === t);
}
function V(e, t, n) {
    return 1 === e ? t : `${e} ${n}`;
}
function z(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function G(e, t) {
    let { phases: n } = e,
        r = {};
    if (
        ("" !== e.protocol && (r.protocol = e.protocol),
        null != e.connectionReused && (r.connection = e.connectionReused ? "reused" : "new"),
        null != e.startedBeforeStepMs &&
            ((r.started_before_step_ms = e.startedBeforeStepMs),
            (r.original_duration_ms = Math.round((e.durationMs + e.startedBeforeStepMs) * 10) / 10)),
        (r.transfer_size = e.transferSize),
        (r.queue_ms = n.queue),
        (r.dns_ms = n.dns),
        (r.connect_ms = n.connect),
        (r.tls_ms = n.tls),
        (r.request_ms = n.request),
        n.ttfb > 0 && (r.ttfb_ms = n.ttfb),
        (r.download_ms = n.download),
        !e.fromBrowserCache)
    ) {
        let t = new Map();
        for (let n of e.serverTiming) {
            if (W.has(n.name)) continue;
            let e = (t.get(n.name) ?? 0) + 1;
            (t.set(n.name, e),
                (r[1 === e ? `server ${n.name}` : `server ${n.name} #${e}`] = (function (e) {
                    let t = `${e.duration}ms`;
                    return "" === e.description ? t : `${t} ${e.description}`;
                })(n)));
        }
        null == e.startedBeforeStepMs &&
            Object.assign(
                r,
                (function (e) {
                    let t = e.serverTiming.find((e) => "api" === e.name);
                    if (null == t) return {};
                    let n = Math.max(0, Math.round((e.durationMs - t.duration) * 10) / 10);
                    return { api_ms: Math.round(10 * t.duration) / 10, outside_api_ms: n };
                })(e),
            );
    }
    return { ...r, ...t.details };
}
function Q(e, t) {
    let n = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === n.length ? null : n.join(" \xb7 ");
}
let Z = { xmlhttprequest: "xhr" };
function J(e, t, n) {
    let r,
        { category: s, unattributedReason: a, requestTiming: l, children: i } = E(n),
        { path: u, host: o } = (function (e) {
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
        d = K(n),
        c = Q((r = u.split("/").filter((e) => "" !== e))[r.length - 1] ?? null, d),
        p = { path: u };
    null != c && (p.label = c);
    let h = G(n, d);
    return (
        null != o && (h.host = o),
        null != a && (h[_] = a),
        {
            span: {
                name: e,
                start: n.startMs,
                end: n.startMs + n.durationMs,
                category: s,
                requestTiming: l,
                attrs: p,
                details: h,
            },
            children: i,
        }
    );
}
function X(e, t) {
    let { startTime: n, responseEnd: r } = e,
        s = e.duration;
    return (
        r > 0 && (s = ee(Math.max(0, r - n))),
        {
            kind: c,
            startMs: ee(t + n),
            durationMs: s,
            phases: (0, i.K)(e),
            connectionReused: (0, i.D)(e, e.fromBrowserCache),
            serverTiming: e.serverTiming ?? [],
            fromBrowserCache: e.fromBrowserCache,
            protocol: e.nextHopProtocol ?? "",
            transferSize: e.transferSize,
        }
    );
}
function ee(e) {
    return Math.round(10 * e) / 10;
}
let et = new Set([s.nW.FAILED, s.nW.TIMEOUT]),
    en = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    er = {
        [s.aY.LAUNCH_STARTED]: !0,
        [s.aY.DISPATCHED]: !0,
        [s.aY.IFRAME_CREATED]: !0,
        [s.aY.IFRAME_LOAD]: !0,
        [s.aY.HANDSHAKE]: !0,
        [s.aY.SHIM_CONNECTED]: !0,
        [s.aY.SDK_READY]: !0,
        [s.aY.FRAME_SHOWN]: !1,
        [s.aY.FRAME_PLACED]: !1,
        [s.aY.REVEALED]: !0,
        [s.aY.FRAME_REPORT]: !1,
    },
    es = new Set(Object.keys(er));
function ea(e) {
    return es.has(e);
}
function el(e) {
    return `launch.${e}`;
}
let ei = new Set([s.xo.PREFETCHED, s.xo.IN_FLIGHT]),
    eu = new Set([s.xo.OK, s.xo.HOVER_IN_FLIGHT]);
function eo(e) {
    var t, n, i, u;
    let d,
        c,
        p,
        h,
        f = [];
    function m(e) {
        let t = f.length;
        return (f.push({ id: t, ...e }), t);
    }
    function g(e, t) {
        let n = m({ ...e.span, parent: t });
        for (let t of e.children) g(t, n);
    }
    let M = m(
        ((n = e),
        (c = "string" == typeof (d = r.U[n.surface]) ? d.toLowerCase() : String(n.surface)),
        (p = {
            parent: null,
            name: `launch.${c}`,
            start: 0,
            end: n.totalMs,
            category: o.C.CLIENT,
            attrs: { outcome: n.outcome, trigger: n.trigger, surface: c, closed_by: n.closedBy },
            details: (function (e) {
                let t = { application_id: e.applicationId };
                (e.backgrounded && (t.backgrounded = "page hidden during launch"),
                    null != e.visibleMs && (t.visible_ms = e.visibleMs),
                    null != e.visibleSource && (t.visible_source = e.visibleSource),
                    null != e.revealedMs && (t.revealed_ms = e.revealedMs));
                let n = eg(e);
                if (
                    (null != n && (t.painted_while_hidden_ms = n),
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
                    let n = Math.round(e.capturedMs);
                    t.record_closed = `+${n}ms`;
                }
                return t;
            })(n),
        }),
        et.has(n.outcome) && (p.error = n.error ?? n.outcome),
        p),
    );
    for (let n of e.steps) {
        if (!(!ea((t = n.step)) || er[t])) continue;
        let r = (function (e, t) {
                return ea(t.step) || !ei.has(t.status)
                    ? null
                    : (e.steps.find(
                          (e) => e !== t && e.step === t.step && eu.has(e.status) && e.startMs <= t.startMs,
                      ) ?? null);
            })(e, n),
            a =
                null == r
                    ? m(
                          (function (e, t, n) {
                              var r;
                              let a = {
                                  parent: t,
                                  name: el(e.step),
                                  start: e.startMs,
                                  end: ef(e, n),
                                  category: o.C.CLIENT,
                              };
                              (ea(e.step) && (a.marker = "moment"),
                                  e.status !== s.xo.OK && (a.attrs = { status: e.status }));
                              let l = em[e.step];
                              null != l && (a.attrs = { ...a.attrs, label: l });
                              let i = eg(n);
                              return (
                                  e.step === s.aY.REVEALED &&
                                      null != i &&
                                      (a.details = { painted_while_hidden: `${e_(i)}ms before Discord revealed it` }),
                                  e.status === s.xo.FAILED && (a.error = "failed"),
                                  ((r = e).status === s.xo.HOVER_IN_FLIGHT ||
                                      (r.step === s.aY.APPLICATION &&
                                          r.status === s.xo.OK &&
                                          0 === r.resources.length)) &&
                                      ((a.category = o.C.UNATTRIBUTED),
                                      (a.details = {
                                          [_]:
                                              e.step === s.aY.APPLICATION
                                                  ? "No request timing matched the wait for the app record."
                                                  : "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(n, M, e),
                      )
                    : m(
                          (function (e, t, n, r) {
                              let s,
                                  a = ef(e, r),
                                  l = e_(a - e.startMs),
                                  i = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: n,
                                  name: ((s = el(e.step)), `${s}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: o.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${l}ms, until +${e_(a)}ms`, counted_in: `the earlier ${i} step` },
                              };
                          })(n, r, M, e),
                      );
        for (let t of ((ea(n.step) || null != r) && (a = M), n.resources))
            !(function (t, n) {
                let { category: r, unattributedReason: a, requestTiming: l, children: i } = E(t),
                    u = (function (e, t, n) {
                        let r = e.startMs + e.durationMs,
                            a = K(e),
                            l = G(e, a),
                            i = { path: e.path },
                            u = Q(null, a);
                        null != u && (i.label = u);
                        let o = r;
                        if (e.kind === s.tP.IFRAME) {
                            let t = ec(n, e);
                            t.ms < r &&
                                ((o = t.ms),
                                (l.reported_end = `+${e_(r)}ms. The browser reports this request as ending at the page's load.`),
                                (l.drawn_until = eh(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: o, attrs: i, details: l };
                    })(t, n, e);
                ((u.category = r), (u.requestTiming = l), null != a && (u.details = { ...u.details, [_]: a }));
                let o = m(u);
                for (let e of i) g(e, o);
            })(t, a);
    }
    let b =
        null ==
        ((h = e.steps.find((e) => e.step === s.aY.IFRAME_CREATED)),
        h?.resources.find((e) => e.kind === s.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === s.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let n = X(t.navigation, t.offsetMs),
                      r = J("request.iframe", t.navigation.url, n);
                  return (
                      (r.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...r.span.details,
                      }),
                      r
                  );
              })(e)
            : null;
    null != b && g(b, M);
    let T = (function (e, t) {
            let n = e.steps.find((e) => e.step === s.aY.IFRAME_CREATED);
            if (null == n) return null;
            let r = e.steps.find((e) => e.step === s.aY.SDK_READY),
                a = e.totalMs,
                i = o.C.UNATTRIBUTED,
                u = "The app never said it was ready, so this may not be the page loading.";
            null != r && ((a = r.startMs), (i = o.C.APP), (u = null));
            let d = n.resources.find((e) => e.kind === s.tP.IFRAME),
                c = n.startMs,
                p = `+${e_(c)}ms, when the iframe was created.`;
            if (null == d) {
                let t = null != e.frame ? (0, l.YK)(e.frame) : null;
                null != t && t > n.startMs
                    ? ((c = t), (p = eh({ ms: t, source: "page_report" })))
                    : ((i = o.C.UNATTRIBUTED),
                      (u = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = ec(e, d);
                ((c = t.ms), (p = eh(t)));
            }
            if (a <= c) return null;
            let h = { starts: p };
            return (
                null != u && (h[_] = u), { parent: t, name: "app.page", start: c, end: a, category: i, details: h }
            );
        })(e, M),
        w = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let n = [],
                r = 0;
            for (let a of e.resources) {
                var s;
                let l = X(a, e.offsetMs);
                if (l.startMs >= t) {
                    r++;
                    continue;
                }
                n.push(
                    J(`page.${null != (s = a.initiatorType) && /^[a-z]+$/.test(s) ? (Z[s] ?? s) : "other"}`, a.url, l),
                );
            }
            return { requests: n, startedAfterLaunch: r };
        })(e.frame, e.totalMs);
        if (((w = t.requests), null != T)) {
            let n,
                r,
                s =
                    ((i = e.frame),
                    (u = t.startedAfterLaunch),
                    (n = {}),
                    i.droppedResources > 0 &&
                        (n.requests_not_reported = `${i.droppedResources}. The page's report left these requests out, so they aren't drawn.`),
                    (r = Object.entries(i.droppedByType).map((e) => {
                        let [t, n] = e;
                        return `${t} ${n}`;
                    })).length > 0 &&
                        (n.requests_by_type = `${r.join(", ")}. Requests that can't hold up a launch, which are only counted.`),
                    i.droppedAfterCutoff > 0 &&
                        (n.requests_after_ready = `${i.droppedAfterCutoff}. Requests that started after the app was READY and its page had loaded and painted, which are only counted.`),
                    i.skippedRequests > 0 &&
                        (n.requests_not_captured = `${i.skippedRequests} more requests not captured. The page's report would have been too long with these, so it stopped before them.`),
                    u > 0 &&
                        (n.requests_after_launch = `${u}. The page started these once the launch had ended, so they aren't drawn.`),
                    n);
            T.details = { ...T.details, ...s };
        }
    }
    let R = M;
    for (let e of (null != T && (R = m(T)), w)) g(e, R);
    if (null != e.frame)
        for (let t of e.frame.marks)
            m(
                (function (e, t, n) {
                    let r = e.name.startsWith(a.O),
                        s = r ? a.O : "app:",
                        l = e.name.startsWith(s) ? e.name.slice(s.length) : e.name,
                        i = t + e.startTime;
                    return {
                        parent: n,
                        name: `mark.${s.slice(0, -1)}`,
                        start: i,
                        end: i,
                        attrs: { label: l },
                        category: r ? o.C.CONJURE_MARK : o.C.APP,
                        marker: "moment",
                    };
                })(t, e.frame.offsetMs, R),
            );
    for (let [t, n] of [
        ["page_response", e.pageResponseMs],
        ["app_dom_ready", e.appDomReadyMs],
        ["app_first_paint", e.appFirstPaintMs],
    ])
        null != n && m(ed(t, "moment", n, M));
    if (null != e.visibleMs) {
        let t = ed("visible", "moment", e.visibleMs, M);
        (null != e.visibleSource && (t.attrs = { source: e.visibleSource }), m(t));
    }
    let A = {
        id: `frame-launch:${e.launchId}`,
        name: "App Launch",
        started_at: e.startedAt,
        as_of: e.totalMs,
        started_by: null,
        spans: f,
        dropped: 0,
        live: !1,
        category_set: "launch",
    };
    return (
        null != e.visibleMs && (A.headline = { label: "Visible in", ms: e.visibleMs }),
        !(e.capturedMs > e.totalMs) ||
            (function (e) {
                let t = 0;
                for (let n of e) null != n.end && n.end > t && (t = n.end);
                return t;
            })(f) <= e.totalMs ||
            (m(ed("ended", "end", e.totalMs, M)), (A.ended_at = e.totalMs)),
        A
    );
}
function ed(e, t, n, r) {
    return { parent: r, name: el(e), start: n, end: n, category: o.C.CLIENT, marker: t };
}
function ec(e, t) {
    let n = t.startMs + t.durationMs;
    if (A(t)) return { ms: n, source: "response_end" };
    let r = null;
    if ((null != e.frame && (r = (0, l.YK)(e.frame)), null != r && ep(t, r))) return { ms: r, source: "page_report" };
    let s = e.shimConnectedMs;
    return null != s && ep(t, s) ? { ms: s, source: "shim_connected" } : { ms: n, source: "request_end" };
}
function ep(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function eh(e) {
    return `+${e_(e.ms)}ms, ${en[e.source]}`;
}
function ef(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === s.xo.PENDING ? t.totalMs : e.startMs;
}
let em = { [s.aY.IFRAME_LOAD]: "reveals the frame", [s.aY.SDK_READY]: "not needed to be visible" };
function eg(e) {
    return null == e.appFirstPaintMs || null == e.revealedMs || e.revealedMs <= e.appFirstPaintMs
        ? null
        : Math.round((e.revealedMs - e.appFirstPaintMs) * 10) / 10;
}
function e_(e) {
    return String(Math.round(10 * e) / 10);
}
