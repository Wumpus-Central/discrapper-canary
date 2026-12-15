(r.d(t, { x: () => ec }), r(321073));
var n,
    s = r(991690),
    a = r(182025),
    l = r(730929),
    u = r(418644);
(r(323874), r(14289), r(35956));
var o = r(194139),
    i = (((n = {}).SPAN = "s"), (n.MARK = "m"), (n.INFO = "i"), n);
let d = /^[a-z][a-z0-9_]*$/,
    c = /^[A-Za-z0-9._:-]+$/,
    p = /^-?\d+(?:\.\d+)?$/,
    h = new Set(Object.values(i)),
    f = "api.total",
    m = /^@(-?\d+(?:\.\d+)?)(?:;|$)/,
    _ = /^(router|conjure)\./;
function g(e) {
    let { name: t, duration: r, description: n } = e,
        s = m.exec(n);
    if (null != s) return { kind: "typed", name: t, dur: r, type: "s", start: Number(s[1]), fields: {} };
    if ("api" === t && "" === n) return { kind: "typed", name: f, dur: r, type: "s", start: null, fields: {} };
    if ("" === n && _.test(t)) return { kind: "typed", name: t, dur: r, type: "s", start: null, fields: {} };
    let a = (function (e) {
        let [t, ...r] = e.split(";");
        if (!t.startsWith("@") || !h.has(t.slice(1))) return null;
        let n = t.slice(1),
            s = {},
            a = null;
        for (let e of r) {
            let t = e.indexOf("="),
                r = -1 === t ? e : e.slice(0, t),
                l = -1 === t ? "" : e.slice(t + 1);
            if (d.test(r) && c.test(l)) {
                if ("start" === r) {
                    "i" !== n && null == a && p.test(l) && (a = Number(l));
                    continue;
                }
                r in s || (s[r] = l);
            }
        }
        return { type: n, start: a, fields: s };
    })(n);
    return null == a ? { kind: "text", name: t, dur: r, desc: n } : { kind: "typed", name: t, dur: r, ...a };
}
var M = r(204512),
    b = r(691401);
let w = "page_request",
    R = {
        [a.tP.PROXY_TICKET]: M.C.API,
        [a.tP.APPLICATION]: M.C.API,
        [a.tP.CSP]: M.C.APPLICATION_ROUTER,
        [a.tP.PREWARM]: M.C.APPLICATION_ROUTER,
        [a.tP.IFRAME]: M.C.UNATTRIBUTED,
        [w]: M.C.UNATTRIBUTED,
    },
    T = new Set([a.tP.PROXY_TICKET, a.tP.APPLICATION]),
    E = "why_unattributed",
    y = "summary",
    $ = "conjure.before_handler",
    A = "conjure.total",
    C = "conjure.child_fetch",
    v = new Set([$, A, C]);
function N(e) {
    return e.phases.ttfb > 0;
}
function k(e) {
    if (e.fromBrowserCache) return { category: M.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!N(e)) {
        let t = R[e.kind],
            r = null;
        return (
            t === M.C.UNATTRIBUTED && (r = "The browser hides this request's timing without a trace grant."),
            { category: t, unattributedReason: r, children: [] }
        );
    }
    let t = e.startMs + e.durationMs,
        r = Math.min(e.startMs + e.phases.ttfb, t),
        n = Math.max(r - e.phases.request, e.startMs),
        s = (function (e, t) {
            let { queue: r, dns: n, connect: s, tls: a } = e.phases,
                l = [],
                u = Math.max(t - s, e.startMs),
                o = Math.max(u - n, e.startMs),
                i = Math.max(t - a, u),
                d = Math.min(e.startMs + r, o);
            (K(l, Y("network.queue", { start: e.startMs, end: d }, M.C.NETWORK)),
                K(l, Y("network.dns", { start: o, end: u }, M.C.NETWORK)));
            let c = Y("network.connect", { start: u, end: t }, M.C.NETWORK);
            return (K(c.children, Y("network.tls", { start: i, end: t }, M.C.NETWORK)), K(l, c), l);
        })(e, n);
    K(
        s,
        (function (e, t) {
            let r,
                n,
                s =
                    ((a = e),
                    (l = t),
                    (r = j(a)),
                    T.has(a.kind)
                        ? ((u = r), (o = l), null == (n = D(u, f)) ? null : F("api.request", o, n, M.C.API))
                        : (function (e, t) {
                              let r = D(e, "router.total");
                              if (null == r) return null;
                              let n = Y("router.request", L(t, r.dur, null), M.C.APPLICATION_ROUTER);
                              q(
                                  n,
                                  e.find((e) => "router.start" === e.name),
                              );
                              let s = D(e, "router.upstream_fetch");
                              if (null == s) return n;
                              let a = F("router.upstream_fetch", U(n), s, M.C.NETWORK),
                                  l = O(e, U(a), !0);
                              return (
                                  null == l
                                      ? ((a.span.category = M.C.UNATTRIBUTED),
                                        (a.span.details = {
                                            ...a.span.details,
                                            [E]: "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                        }))
                                      : (null != l.hop && K(a.children, l.hop), K(a.children, l.conjure)),
                                  K(n.children, a),
                                  n
                              );
                          })(r, l));
            if (null == s) {
                var a,
                    l,
                    u,
                    o,
                    i = e,
                    d = t;
                let r = R[i.kind],
                    n = T.has(i.kind) ? null : O(j(i), d, !1);
                if (null == n)
                    return Y(
                        "request.wait",
                        d,
                        r,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let s = Y(
                    "request.wait",
                    d,
                    r,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (K(s.children, n.conjure), s);
            }
            let c = Y("request.wait", t, M.C.NETWORK);
            return (K(c.children, s), c);
        })(e, { start: n, end: r }),
    );
    let a = Math.min(r + e.phases.download, t);
    return (
        K(s, Y("network.download", { start: r, end: a }, M.C.NETWORK)),
        { category: M.C.NETWORK, unattributedReason: null, children: s }
    );
}
function j(e) {
    let t = [];
    for (let r of e.serverTiming) {
        let e = g(r);
        "typed" === e.kind && t.push(e);
    }
    return t;
}
function O(e, t, r) {
    let n = D(e, A);
    if (null == n) return null;
    let s = D(e, $),
        a = null,
        l = L(t, n.dur, null);
    if (null != s && r) {
        let e = t.end - t.start,
            r = Math.min(n.dur, e),
            u = L(t, Math.min(s.dur, e - r), 0);
        (((a = Y($, u, M.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (l = L(t, r, u.end - t.start)));
    }
    let u = Y("conjure.request", l, M.C.CONJURE_ROUTER);
    q(
        u,
        e.find((e) => "conjure.start" === e.name),
    );
    let o = (function (e, t) {
            let r = [];
            for (let n of e) {
                if (
                    !n.name.startsWith("conjure.") ||
                    v.has(n.name) ||
                    n.type !== i.SPAN ||
                    null == n.start ||
                    n.start < 0
                )
                    continue;
                let e = Y(n.name, L(t, n.dur, n.start), M.C.CONJURE_ROUTER),
                    s = 2 * !P.has(n.name);
                r.push({ tree: e, rank: s });
            }
            return r;
        })(e, l),
        d = D(e, C);
    if (null != d) {
        let t = F("app.request", l, d, M.C.APP);
        for (let r of e) r.name.startsWith("app.") && r.type === i.SPAN && K(t.children, F(r.name, U(t), r, M.C.APP));
        o.push({ tree: t, rank: 1 });
    }
    return (
        (function (e, t) {
            let r = t
                    .filter((e) => {
                        let { tree: t } = e;
                        return W(t);
                    })
                    .sort(I),
                n = [];
            for (let { tree: t } of r) {
                for (
                    var s, a;
                    n.length > 0 &&
                    ((s = n[n.length - 1]),
                    (a = t).span.start < s.span.start ||
                        x(a) > x(s) ||
                        (a.span.name === s.span.name && a.span.start === s.span.start && S(a) === S(s)));
                )
                    n.pop();
                ((n[n.length - 1] ?? e).children.push(t), n.push(t));
            }
        })(u, o),
        { hop: a, conjure: u }
    );
}
let P = new Set(["conjure.child"]);
function I(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let r = S(t.tree) - S(e.tree);
    return 0 !== r ? r : e.rank - t.rank;
}
function x(e) {
    return e.span.end ?? e.span.start;
}
function S(e) {
    return x(e) - e.span.start;
}
function D(e, t) {
    return e.find((e) => e.name === t && e.type === i.SPAN);
}
function q(e, t) {
    if (null == t || t.type !== i.MARK) return;
    let { colo: r, isolate: n, isolate_age: s, isolate_new: a, version: l } = t.fields,
        u = [
            r,
            [
                n,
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
    "" !== u && (e.span.attrs = { ...e.span.attrs, [y]: u });
    let o = {};
    for (let [e, t] of Object.entries({ colo: r, isolate: n, isolate_age_ms: s, isolate_new: a, version: l }))
        null != t && (o[e] = t);
    e.span.details = { ...e.span.details, ...o };
}
function U(e) {
    return { start: e.span.start, end: e.span.end ?? e.span.start };
}
function F(e, t, r, n) {
    var s;
    let a = t.end - t.start,
        l = ((s = r.dur), Math.max(0, Math.min(s, a)));
    if (null == r.start) {
        let r = Y(e, { start: t.end - l, end: t.end }, n);
        return (
            (r.span.attrs = { ...r.span.attrs, [y]: "approximate" }),
            (r.span.details = {
                ...r.span.details,
                placement: "Approximate. The server reported no start, so this is drawn ending where its parent ends.",
            }),
            r
        );
    }
    let u = Math.max(t.start, Math.min(t.start + r.start, t.end - l));
    return Y(e, { start: u, end: u + l }, n);
}
function L(e, t, r) {
    let n = e.end - e.start,
        s = Math.max(0, Math.min(t, n)),
        a = e.start + (n - s) / 2;
    return (null != r && (a = Math.min(e.start + r, e.end - s)), { start: a, end: a + s });
}
function K(e, t) {
    W(t) && e.push(t);
}
function W(e) {
    let { start: t, end: r } = e.span;
    return null != r && (0, b.K)(r - t) > 0;
}
function Y(e, t, r) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        s = { name: e, start: t.start, end: t.end, category: r };
    return (r === M.C.UNATTRIBUTED && null != n && (s.details = { [E]: n }), { span: s, children: [] });
}
let B = new Set(["router.start", "conjure.start"]);
function H(e) {
    var t, r, n, s, a, l, u;
    let o, d, c, p, h, f, m;
    if (e.fromBrowserCache)
        return {
            details: { browser_cache: "The browser answered from its cache, so no server or network took any time." },
            labels: ["browser cache"],
        };
    let _ = {},
        M = [],
        b = (function (e) {
            let t = new Map();
            for (let r of e) r.name.startsWith("conjure.") && t.set(r.name, g(r));
            return t;
        })(e.serverTiming),
        w = (function (e) {
            let t = e.get("conjure.start");
            if (t?.kind === "typed" && t.type === i.MARK) {
                let e = t.fields.isolate_age;
                return null != e && Number.isFinite(Number(e)) ? Number(e) : null;
            }
            return e.get("conjure.worker_age")?.dur ?? null;
        })(b);
    null != w &&
        (w <= 1e3
            ? ((_.conjure_isolate =
                  0 === (t = w) ? "new, started by this request" : `new, started ${t}ms before this request`),
              M.push("new Conjure isolate"))
            : (_.conjure_isolate = `warm, started ${(r = w) < 6e4 ? `${Math.round(r / 1e3)}s` : r < 36e5 ? `${Math.round(r / 6e4)}m` : `${Math.round(r / 36e5)}h`} before this request`));
    let R = (function (e) {
        let t = e.get("conjure.app_isolate");
        if (null != t) {
            let e = z(t, "state");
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
    })(b);
    null != R && ((_.app_code = R.detail), null != R.label && M.push(R.label));
    let T =
        ((n = e.serverTiming),
        (s = b),
        (o = {}),
        (d = V(n, "conjure.asset_cache_hit")),
        (c = V(n, "conjure.asset_cache_miss")),
        (p = V(n, "conjure.asset_r2")),
        (h = s.get("conjure.served_asset_r2")),
        d.length > 0 || c.length > 0
            ? ((a = d),
              (f = []),
              (l = c).length > 0 && f.push(`${J(l.length, "miss", "misses")} in ${G(l)}ms`),
              a.length > 0 && f.push(`${J(a.length, "hit", "hits")} in ${G(a)}ms`),
              (o.asset_cache = f.join(", ")))
            : null != h
              ? (o.asset_cache = `miss, read from storage in ${h.dur}ms`)
              : (s.has("conjure.served_asset_cache") || n.some((e) => "blob_cache_hit" === e.name)) &&
                (o.asset_cache = "hit"),
        p.length > 0 && ((u = p), (o.asset_storage = `${J(u.length, "read", "reads")} in ${G(u)}ms`)),
        null != (m = z(s.get("conjure.asset_source"), "asset_source")) && (o.asset_source = m),
        { details: o, missed: c.length > 0 || null != h });
    (Object.assign(_, T.details), T.missed && M.push("asset cache miss"));
    let E = z(b.get("conjure.tree"), "tree");
    null != E && (_.build_tree = E);
    let y = z(b.get("conjure.deploy"), "deploy");
    return (null != y && (_.deploy_record = y), { details: _, labels: M });
}
function z(e, t) {
    if (null == e) return null;
    let r = "typed" === e.kind ? e.fields[t] : e.desc;
    return null == r || "" === r ? null : r;
}
function V(e, t) {
    return e.filter((e) => e.name === t);
}
function J(e, t, r) {
    return 1 === e ? t : `${e} ${r}`;
}
function G(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function X(e, t) {
    let { phases: r } = e,
        n = {};
    if (
        ("" !== e.protocol && (n.protocol = e.protocol),
        null != e.connectionReused && (n.connection = e.connectionReused ? "reused" : "new"),
        (n.transfer_size = e.transferSize),
        (n.queue_ms = r.queue),
        (n.dns_ms = r.dns),
        (n.connect_ms = r.connect),
        (n.tls_ms = r.tls),
        (n.request_ms = r.request),
        (n.ttfb_ms = r.ttfb),
        (n.download_ms = r.download),
        !e.fromBrowserCache)
    ) {
        let t = new Map();
        for (let r of e.serverTiming) {
            if (B.has(r.name)) continue;
            let e = (t.get(r.name) ?? 0) + 1;
            (t.set(r.name, e),
                (n[1 === e ? `server ${r.name}` : `server ${r.name} #${e}`] = (function (e) {
                    let t = `${e.duration}ms`;
                    return "" === e.description ? t : `${t} ${e.description}`;
                })(r)));
        }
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
function Q(e, t) {
    let r = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === r.length ? null : r.join(" \xb7 ");
}
let Z = { xmlhttprequest: "xhr" };
function ee(e, t, r) {
    let n,
        { category: s, unattributedReason: a, children: l } = k(r),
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
        i = H(r),
        d = Q((n = u.split("/").filter((e) => "" !== e))[n.length - 1] ?? null, i),
        c = { path: u };
    null != d && (c.label = d);
    let p = X(r, i);
    return (
        null != o && (p.host = o),
        null != a && (p[E] = a),
        {
            span: { name: e, start: r.startMs, end: r.startMs + r.durationMs, category: s, attrs: c, details: p },
            children: l,
        }
    );
}
function et(e, t) {
    let { startTime: r, responseEnd: n } = e,
        s = e.duration;
    return (
        n > 0 && (s = er(Math.max(0, n - r))),
        {
            kind: w,
            startMs: er(t + r),
            durationMs: s,
            phases: (0, o.K)(e),
            connectionReused: (0, o.D)(e, e.fromBrowserCache),
            serverTiming: e.serverTiming ?? [],
            fromBrowserCache: e.fromBrowserCache,
            protocol: e.nextHopProtocol ?? "",
            transferSize: e.transferSize,
        }
    );
}
function er(e) {
    return Math.round(10 * e) / 10;
}
let en = new Set([a.nW.FAILED, a.nW.TIMEOUT]),
    es = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    ea = {
        [a.aY.LAUNCH_STARTED]: !0,
        [a.aY.DISPATCHED]: !0,
        [a.aY.IFRAME_CREATED]: !0,
        [a.aY.IFRAME_LOAD]: !0,
        [a.aY.HANDSHAKE]: !0,
        [a.aY.SHIM_CONNECTED]: !0,
        [a.aY.SDK_READY]: !0,
        [a.aY.FRAME_SHOWN]: !1,
        [a.aY.FRAME_PLACED]: !1,
        [a.aY.REVEALED]: !0,
        [a.aY.FRAME_REPORT]: !1,
    },
    el = new Set(Object.keys(ea));
function eu(e) {
    return el.has(e);
}
function eo(e) {
    return `launch.${e}`;
}
let ei = new Set([a.xo.PREFETCHED, a.xo.IN_FLIGHT]),
    ed = new Set([a.xo.OK, a.xo.HOVER_IN_FLIGHT]);
function ec(e) {
    var t, r, n, o;
    let i,
        d,
        c,
        p = [];
    function h(e) {
        let t = p.length;
        return (p.push({ id: t, ...e }), t);
    }
    function f(e, t) {
        let r = h({ ...e.span, parent: t });
        for (let t of e.children) f(t, r);
    }
    let m = h(
        ((r = e),
        (i = s.U[r.surface].toLowerCase()),
        (d = {
            parent: null,
            name: `launch.${i}`,
            start: 0,
            end: r.totalMs,
            category: M.C.CLIENT,
            attrs: { outcome: r.outcome, trigger: r.trigger, surface: i, closed_by: r.closedBy },
            details: (function (e) {
                let t = { application_id: e.applicationId };
                (e.backgrounded && (t.backgrounded = "page hidden during launch"),
                    null != e.visibleMs && (t.visible_ms = e.visibleMs),
                    null != e.visibleSource && (t.visible_source = e.visibleSource),
                    null != e.revealedMs && (t.revealed_ms = e.revealedMs));
                let r = eM(e);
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
        en.has(r.outcome) && (d.error = r.error ?? r.outcome),
        d),
    );
    for (let r of e.steps) {
        if (!(!eu((t = r.step)) || ea[t])) continue;
        let n = (function (e, t) {
                return eu(t.step) || !ei.has(t.status)
                    ? null
                    : (e.steps.find(
                          (e) => e !== t && e.step === t.step && ed.has(e.status) && e.startMs <= t.startMs,
                      ) ?? null);
            })(e, r),
            s =
                null == n
                    ? h(
                          (function (e, t, r) {
                              var n;
                              let s = {
                                  parent: t,
                                  name: eo(e.step),
                                  start: e.startMs,
                                  end: e_(e, r),
                                  category: M.C.CLIENT,
                              };
                              (eu(e.step) && (s.marker = "moment"),
                                  e.status !== a.xo.OK && (s.attrs = { status: e.status }));
                              let l = eg[e.step];
                              null != l && (s.attrs = { ...s.attrs, label: l });
                              let u = eM(r);
                              return (
                                  e.step === a.aY.REVEALED &&
                                      null != u &&
                                      (s.details = { painted_while_hidden: `${eb(u)}ms before Discord revealed it` }),
                                  e.status === a.xo.FAILED && (s.error = "failed"),
                                  ((n = e).status === a.xo.HOVER_IN_FLIGHT ||
                                      (n.step === a.aY.APPLICATION &&
                                          n.status === a.xo.OK &&
                                          0 === n.resources.length)) &&
                                      ((s.category = M.C.UNATTRIBUTED),
                                      (s.details = {
                                          [E]: "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  s
                              );
                          })(r, m, e),
                      )
                    : h(
                          (function (e, t, r, n) {
                              let s,
                                  a = e_(e, n),
                                  l = eb(a - e.startMs),
                                  u = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: r,
                                  name: ((s = eo(e.step)), `${s}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: M.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${l}ms, until +${eb(a)}ms`, counted_in: `the earlier ${u} step` },
                              };
                          })(r, n, m, e),
                      );
        for (let t of ((eu(r.step) || null != n) && (s = m), r.resources))
            !(function (t, r) {
                let { category: n, unattributedReason: s, children: l } = k(t),
                    u = (function (e, t, r) {
                        let n = e.startMs + e.durationMs,
                            s = H(e),
                            l = X(e, s),
                            u = { path: e.path },
                            o = Q(null, s);
                        null != o && (u.label = o);
                        let i = n;
                        if (e.kind === a.tP.IFRAME) {
                            let t = eh(r, e);
                            t.ms < n &&
                                ((i = t.ms),
                                (l.reported_end = `+${eb(n)}ms. The browser reports this request as ending at the page's load.`),
                                (l.drawn_until = em(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: i, attrs: u, details: l };
                    })(t, r, e);
                ((u.category = n), null != s && (u.details = { ...u.details, [E]: s }));
                let o = h(u);
                for (let e of l) f(e, o);
            })(t, s);
    }
    let _ =
        null ==
        ((c = e.steps.find((e) => e.step === a.aY.IFRAME_CREATED)),
        c?.resources.find((e) => e.kind === a.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === a.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let r = et(t.navigation, t.offsetMs),
                      n = ee("request.iframe", t.navigation.url, r);
                  return (
                      (n.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...n.span.details,
                      }),
                      n
                  );
              })(e)
            : null;
    null != _ && f(_, m);
    let g = (function (e, t) {
            let r = e.steps.find((e) => e.step === a.aY.IFRAME_CREATED);
            if (null == r) return null;
            let n = e.steps.find((e) => e.step === a.aY.SDK_READY),
                s = e.totalMs,
                l = M.C.UNATTRIBUTED,
                o = "The app never said it was ready, so this may not be the page loading.";
            null != n && ((s = n.startMs), (l = M.C.APP), (o = null));
            let i = r.resources.find((e) => e.kind === a.tP.IFRAME),
                d = r.startMs,
                c = `+${eb(d)}ms, when the iframe was created.`;
            if (null == i) {
                let t = null != e.frame ? (0, u.YK)(e.frame) : null;
                null != t && t > r.startMs
                    ? ((d = t), (c = em({ ms: t, source: "page_report" })))
                    : ((l = M.C.UNATTRIBUTED),
                      (o = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = eh(e, i);
                ((d = t.ms), (c = em(t)));
            }
            if (s <= d) return null;
            let p = { starts: c };
            return (
                null != o && (p[E] = o), { parent: t, name: "app.page", start: d, end: s, category: l, details: p }
            );
        })(e, m),
        b = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let r = [],
                n = 0;
            for (let a of e.resources) {
                var s;
                let l = et(a, e.offsetMs);
                if (l.startMs >= t) {
                    n++;
                    continue;
                }
                r.push(
                    ee(`page.${null != (s = a.initiatorType) && /^[a-z]+$/.test(s) ? (Z[s] ?? s) : "other"}`, a.url, l),
                );
            }
            return { requests: r, startedAfterLaunch: n };
        })(e.frame, e.totalMs);
        if (((b = t.requests), null != g)) {
            let r,
                s,
                a =
                    ((n = e.frame),
                    (o = t.startedAfterLaunch),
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
                    o > 0 &&
                        (r.requests_after_launch = `${o}. The page started these once the launch had ended, so they aren't drawn.`),
                    r);
            g.details = { ...g.details, ...a };
        }
    }
    let w = m;
    for (let e of (null != g && (w = h(g)), b)) f(e, w);
    if (null != e.frame)
        for (let t of e.frame.marks)
            h(
                (function (e, t, r) {
                    let n = e.name.startsWith(l.O),
                        s = n ? l.O : "app:",
                        a = e.name.startsWith(s) ? e.name.slice(s.length) : e.name,
                        u = t + e.startTime;
                    return {
                        parent: r,
                        name: `mark.${s.slice(0, -1)}`,
                        start: u,
                        end: u,
                        attrs: { label: a },
                        category: n ? M.C.CONJURE_MARK : M.C.APP,
                        marker: "moment",
                    };
                })(t, e.frame.offsetMs, w),
            );
    for (let [t, r] of [
        ["page_response", e.pageResponseMs],
        ["app_dom_ready", e.appDomReadyMs],
        ["app_first_paint", e.appFirstPaintMs],
    ])
        null != r && h(ep(t, "moment", r, m));
    if (null != e.visibleMs) {
        let t = ep("visible", "moment", e.visibleMs, m);
        (null != e.visibleSource && (t.attrs = { source: e.visibleSource }), h(t));
    }
    let R = {
        id: `frame-launch:${e.launchId}`,
        name: "App Launch",
        started_at: e.startedAt,
        as_of: e.totalMs,
        started_by: null,
        spans: p,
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
            })(p) <= e.totalMs ||
            (h(ep("ended", "end", e.totalMs, m)), (R.ended_at = e.totalMs)),
        R
    );
}
function ep(e, t, r, n) {
    return { parent: n, name: eo(e), start: r, end: r, category: M.C.CLIENT, marker: t };
}
function eh(e, t) {
    let r = t.startMs + t.durationMs;
    if (N(t)) return { ms: r, source: "response_end" };
    let n = null;
    if ((null != e.frame && (n = (0, u.YK)(e.frame)), null != n && ef(t, n))) return { ms: n, source: "page_report" };
    let s = e.shimConnectedMs;
    return null != s && ef(t, s) ? { ms: s, source: "shim_connected" } : { ms: r, source: "request_end" };
}
function ef(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function em(e) {
    return `+${eb(e.ms)}ms, ${es[e.source]}`;
}
function e_(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === a.xo.PENDING ? t.totalMs : e.startMs;
}
let eg = { [a.aY.IFRAME_LOAD]: "reveals the frame", [a.aY.SDK_READY]: "not needed to be visible" };
function eM(e) {
    return null == e.appFirstPaintMs || null == e.revealedMs || e.revealedMs <= e.appFirstPaintMs
        ? null
        : Math.round((e.revealedMs - e.appFirstPaintMs) * 10) / 10;
}
function eb(e) {
    return String(Math.round(10 * e) / 10);
}
