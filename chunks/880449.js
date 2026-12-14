(n.d(t, { x: () => Y }), n(321073));
var l = n(991690),
    r = n(182025),
    a = n(730929),
    i = n(418644);
(n(323874), n(14289), n(35956));
var s = n(194139),
    u = n(204512),
    o = n(691401);
let c = "page_request",
    d = {
        [r.tP.PROXY_TICKET]: u.C.API,
        [r.tP.APPLICATION]: u.C.API,
        [r.tP.CSP]: u.C.APPLICATION_ROUTER,
        [r.tP.PREWARM]: u.C.APPLICATION_ROUTER,
        [r.tP.IFRAME]: u.C.UNATTRIBUTED,
        [c]: u.C.UNATTRIBUTED,
    },
    f = new Set([r.tP.PROXY_TICKET, r.tP.APPLICATION]),
    m = "conjure.",
    h = "why_unattributed",
    p = "conjure.before_handler",
    g = "conjure.total",
    x = "conjure.child_fetch",
    v = new Set([p, g, x]);
function b(e) {
    return e.phases.ttfb > 0;
}
function j(e) {
    if (e.fromBrowserCache) return { category: u.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!b(e)) {
        let t = d[e.kind],
            n = null;
        return (
            t === u.C.UNATTRIBUTED && (n = "The browser hides this request's timing without a trace grant."),
            { category: t, unattributedReason: n, children: [] }
        );
    }
    let t = e.startMs + e.durationMs,
        n = Math.min(e.startMs + e.phases.ttfb, t),
        l = Math.max(n - e.phases.request, e.startMs),
        r = (function (e, t) {
            let { queue: n, dns: l, connect: r, tls: a } = e.phases,
                i = [],
                s = Math.max(t - r, e.startMs),
                o = Math.max(s - l, e.startMs),
                c = Math.max(t - a, s),
                d = Math.min(e.startMs + n, o);
            (E(i, M("network.queue", { start: e.startMs, end: d }, u.C.NETWORK)),
                E(i, M("network.dns", { start: o, end: s }, u.C.NETWORK)));
            let f = M("network.connect", { start: s, end: t }, u.C.NETWORK);
            return (E(f.children, M("network.tls", { start: c, end: t }, u.C.NETWORK)), E(i, f), i);
        })(e, l);
    E(
        r,
        (function (e, t) {
            let n,
                l =
                    ((r = e),
                    (a = t),
                    f.has(r.kind)
                        ? ((i = r.serverTiming),
                          (s = a),
                          null == (n = i.find((e) => "api" === e.name))
                              ? null
                              : M("api.request", N(s, n.duration, null), u.C.API))
                        : (function (e, t) {
                              let n = (function (e) {
                                      let t = new Map();
                                      for (let n of e)
                                          n.name.startsWith("router.") && !t.has(n.name) && t.set(n.name, n);
                                      return t;
                                  })(e),
                                  l = n.get("router.total");
                              if (null == l) return null;
                              let r = N(t, l.duration, null),
                                  a = M("router.request", r, u.C.APPLICATION_ROUTER),
                                  i = n.get("router.upstream_fetch");
                              if (null == i) return a;
                              let s = N(r, i.duration, S(i)),
                                  o = y(e, s, !0);
                              if (null == o) {
                                  let e = M(
                                      "router.upstream_fetch",
                                      s,
                                      u.C.UNATTRIBUTED,
                                      "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                  );
                                  return (E(a.children, e), a);
                              }
                              let c = M("router.upstream_fetch", s, u.C.NETWORK);
                              return (
                                  null != o.hop && E(c.children, o.hop), E(c.children, o.conjure), E(a.children, c), a
                              );
                          })(r.serverTiming, a));
            if (null == l) {
                var r,
                    a,
                    i,
                    s,
                    o = e,
                    c = t;
                let n = d[o.kind],
                    l = f.has(o.kind) ? null : y(o.serverTiming, c, !1);
                if (null == l)
                    return M(
                        "request.wait",
                        c,
                        n,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let u = M(
                    "request.wait",
                    c,
                    n,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (E(u.children, l.conjure), u);
            }
            let m = M("request.wait", t, u.C.NETWORK);
            return (E(m.children, l), m);
        })(e, { start: l, end: n }),
    );
    let a = Math.min(n + e.phases.download, t);
    return (
        E(r, M("network.download", { start: n, end: a }, u.C.NETWORK)),
        { category: u.C.NETWORK, unattributedReason: null, children: r }
    );
}
function y(e, t, n) {
    let l = C(e),
        r = l.get(g);
    if (null == r) return null;
    let a = l.get(p),
        i = null,
        s = N(t, r.duration, null);
    if (null != a && n) {
        let e = t.end - t.start,
            n = Math.min(r.duration, e),
            l = N(t, Math.min(a.duration, e - n), 0);
        (((i = M("conjure.before_handler", l, u.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (s = N(t, n, l.end - t.start)));
    }
    let o = M("conjure.request", s, u.C.CONJURE_ROUTER),
        c = (function (e, t) {
            let n = [];
            for (let l of e) {
                let e = S(l);
                if (!l.name.startsWith(m) || v.has(l.name) || null == e || e < 0) continue;
                let r = M(l.name, N(t, l.duration, e), u.C.CONJURE_ROUTER),
                    a = 2 * !w.has(l.name);
                n.push({ tree: r, rank: a });
            }
            return n;
        })(e, s),
        d = l.get(x);
    if (null != d) {
        let e = N(s, d.duration, S(d));
        c.push({ tree: M("app.request", e, u.C.APP), rank: 1 });
    }
    return (
        (function (e, t) {
            let n = t
                    .filter((e) => {
                        let { tree: t } = e;
                        return _(t);
                    })
                    .sort(k),
                l = [];
            for (let { tree: t } of n) {
                for (
                    var r, a;
                    l.length > 0 &&
                    ((r = l[l.length - 1]),
                    (a = t).span.start < r.span.start ||
                        A(a) > A(r) ||
                        (a.span.name === r.span.name && a.span.start === r.span.start && I(a) === I(r)));
                )
                    l.pop();
                ((l[l.length - 1] ?? e).children.push(t), l.push(t));
            }
        })(o, c),
        { hop: i, conjure: o }
    );
}
let w = new Set(["conjure.child"]);
function k(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let n = I(t.tree) - I(e.tree);
    return 0 !== n ? n : e.rank - t.rank;
}
function A(e) {
    return e.span.end ?? e.span.start;
}
function I(e) {
    return A(e) - e.span.start;
}
function C(e) {
    let t = new Map();
    for (let n of e) n.name.startsWith(m) && t.set(n.name, n);
    return t;
}
function S(e) {
    let t = /^@(-?\d+(?:\.\d+)?)$/.exec(e.description);
    return null == t ? null : Number(t[1]);
}
function N(e, t, n) {
    let l = e.end - e.start,
        r = Math.max(0, Math.min(t, l)),
        a = e.start + (l - r) / 2;
    return (null != n && (a = Math.min(e.start + n, e.end - r)), { start: a, end: a + r });
}
function E(e, t) {
    _(t) && e.push(t);
}
function _(e) {
    let { start: t, end: n } = e.span;
    return null != n && (0, o.K)(n - t) > 0;
}
function M(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        r = { name: e, start: t.start, end: t.end, category: n };
    return (n === u.C.UNATTRIBUTED && null != l && (r.details = { [h]: l }), { span: r, children: [] });
}
function P(e) {
    var t, n, l, r, a, i, s;
    let u, o, c, d, f, m, h;
    if (e.fromBrowserCache)
        return {
            details: { browser_cache: "The browser answered from its cache, so no server or network took any time." },
            labels: ["browser cache"],
        };
    let p = {},
        g = [],
        x = C(e.serverTiming),
        v = x.get("conjure.worker_age");
    if (null != v) {
        let e = v.duration;
        e <= 1e3
            ? ((p.conjure_isolate =
                  0 === (t = e) ? "new, started by this request" : `new, started ${t}ms before this request`),
              g.push("new Conjure isolate"))
            : (p.conjure_isolate = `warm, started ${(n = e) < 6e4 ? `${Math.round(n / 1e3)}s` : n < 36e5 ? `${Math.round(n / 6e4)}m` : `${Math.round(n / 36e5)}h`} before this request`);
    }
    let b = (function (e) {
        let t = e.get("conjure.app_isolate");
        if (null != t)
            switch (t.description) {
                case "cold":
                    return { detail: `cold, started for this request in ${t.duration}ms`, label: "app code loaded" };
                case "joined":
                    return {
                        detail: `joined another request starting it, and waited ${t.duration}ms`,
                        label: "waited for app code",
                    };
                case "warm":
                    return { detail: "warm, already running", label: null };
                default:
                    return { detail: `${t.description} after ${t.duration}ms`, label: null };
            }
        let n = e.get("conjure.snapshot_load");
        if (null != n) return { detail: `cold, loaded for this request in ${n.duration}ms`, label: "app code loaded" };
        let l = e.get("conjure.child_fetch");
        return null != l
            ? {
                  detail: `already running, or joined another request starting it. This deploy doesn't say which, and the app took ${l.duration}ms`,
                  label: null,
              }
            : null;
    })(x);
    null != b && ((p.app_code = b.detail), null != b.label && g.push(b.label));
    let j =
        ((l = e.serverTiming),
        (r = x),
        (u = {}),
        (o = R(l, "conjure.asset_cache_hit")),
        (c = R(l, "conjure.asset_cache_miss")),
        (d = R(l, "conjure.asset_r2")),
        (f = r.get("conjure.served_asset_r2")),
        o.length > 0 || c.length > 0
            ? ((a = o),
              (m = []),
              (i = c).length > 0 && m.push(`${T(i.length, "miss", "misses")} in ${L(i)}ms`),
              a.length > 0 && m.push(`${T(a.length, "hit", "hits")} in ${L(a)}ms`),
              (u.asset_cache = m.join(", ")))
            : null != f
              ? (u.asset_cache = `miss, read from storage in ${f.duration}ms`)
              : (r.has("conjure.served_asset_cache") || l.some((e) => "blob_cache_hit" === e.name)) &&
                (u.asset_cache = "hit"),
        d.length > 0 && ((s = d), (u.asset_storage = `${T(s.length, "read", "reads")} in ${L(s)}ms`)),
        null != (h = r.get("conjure.asset_source")) && "" !== h.description && (u.asset_source = h.description),
        { details: u, missed: c.length > 0 || null != f });
    (Object.assign(p, j.details), j.missed && g.push("asset cache miss"));
    let y = x.get("conjure.tree");
    null != y && "" !== y.description && (p.build_tree = y.description);
    let w = x.get("conjure.deploy");
    return (null != w && "" !== w.description && (p.deploy_record = w.description), { details: p, labels: g });
}
function R(e, t) {
    return e.filter((e) => e.name === t);
}
function T(e, t, n) {
    return 1 === e ? t : `${e} ${n}`;
}
function L(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function $(e, t) {
    let { phases: n } = e,
        l = {};
    if (
        ("" !== e.protocol && (l.protocol = e.protocol),
        null != e.connectionReused && (l.connection = e.connectionReused ? "reused" : "new"),
        (l.transfer_size = e.transferSize),
        (l.queue_ms = n.queue),
        (l.dns_ms = n.dns),
        (l.connect_ms = n.connect),
        (l.tls_ms = n.tls),
        (l.request_ms = n.request),
        (l.ttfb_ms = n.ttfb),
        (l.download_ms = n.download),
        !e.fromBrowserCache)
    ) {
        for (let t of e.serverTiming)
            l[`server ${t.name}`] = (function (e) {
                let t = `${e.duration}ms`;
                return "" === e.description ? t : `${t} ${e.description}`;
            })(t);
        Object.assign(
            l,
            (function (e) {
                let t = e.serverTiming.find((e) => "api" === e.name);
                if (null == t) return {};
                let n = Math.max(0, Math.round((e.durationMs - t.duration) * 10) / 10);
                return { api_ms: Math.round(10 * t.duration) / 10, outside_api_ms: n };
            })(e),
        );
    }
    return { ...l, ...t.details };
}
function D(e, t) {
    let n = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === n.length ? null : n.join(" \xb7 ");
}
let O = { xmlhttprequest: "xhr" };
function q(e, t, n) {
    let l,
        { category: r, unattributedReason: a, children: i } = j(n),
        { path: s, host: u } = (function (e) {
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
        o = P(n),
        c = D((l = s.split("/").filter((e) => "" !== e))[l.length - 1] ?? null, o),
        d = { path: s };
    null != c && (d.label = c);
    let f = $(n, o);
    return (
        null != u && (f.host = u),
        null != a && (f[h] = a),
        {
            span: { name: e, start: n.startMs, end: n.startMs + n.durationMs, category: r, attrs: d, details: f },
            children: i,
        }
    );
}
function F(e, t) {
    let { startTime: n, responseEnd: l } = e,
        r = e.duration;
    return (
        l > 0 && (r = U(Math.max(0, l - n))),
        {
            kind: c,
            startMs: U(t + n),
            durationMs: r,
            phases: (0, s.K)(e),
            connectionReused: (0, s.D)(e, e.fromBrowserCache),
            serverTiming: e.serverTiming ?? [],
            fromBrowserCache: e.fromBrowserCache,
            protocol: e.nextHopProtocol ?? "",
            transferSize: e.transferSize,
        }
    );
}
function U(e) {
    return Math.round(10 * e) / 10;
}
let G = new Set([r.nW.FAILED, r.nW.TIMEOUT]),
    B = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    z = {
        [r.aY.LAUNCH_STARTED]: !0,
        [r.aY.DISPATCHED]: !0,
        [r.aY.IFRAME_CREATED]: !0,
        [r.aY.IFRAME_LOAD]: !0,
        [r.aY.HANDSHAKE]: !0,
        [r.aY.SHIM_CONNECTED]: !0,
        [r.aY.READY]: !0,
        [r.aY.FRAME_REPORT]: !1,
    },
    W = new Set(Object.keys(z));
function K(e) {
    return W.has(e);
}
function H(e) {
    return `launch.${e}`;
}
let V = new Set([r.xo.PREFETCHED, r.xo.IN_FLIGHT]),
    X = new Set([r.xo.OK, r.xo.HOVER_IN_FLIGHT]);
function Y(e) {
    var t, n, s, o;
    let c,
        d,
        f,
        m = [];
    function p(e) {
        let t = m.length;
        return (m.push({ id: t, ...e }), t);
    }
    function g(e, t) {
        let n = p({ ...e.span, parent: t });
        for (let t of e.children) g(t, n);
    }
    let x = p(
        ((n = e),
        (c = l.U[n.surface].toLowerCase()),
        (d = {
            parent: null,
            name: `launch.${c}`,
            start: 0,
            end: n.totalMs,
            category: u.C.CLIENT,
            attrs: { outcome: n.outcome, trigger: n.trigger, surface: c, closed_by: n.closedBy },
            details: (function (e) {
                let t = { application_id: e.applicationId };
                if (
                    (null != e.readyMs && (t.ready_ms = e.readyMs),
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
        G.has(n.outcome) && (d.error = n.error ?? n.outcome),
        d),
    );
    for (let n of e.steps) {
        if (!(!K((t = n.step)) || z[t])) continue;
        let l = (function (e, t) {
                return K(t.step) || !V.has(t.status)
                    ? null
                    : (e.steps.find((e) => e !== t && e.step === t.step && X.has(e.status) && e.startMs <= t.startMs) ??
                          null);
            })(e, n),
            a =
                null == l
                    ? p(
                          (function (e, t, n) {
                              var l;
                              let a = {
                                  parent: t,
                                  name: H(e.step),
                                  start: e.startMs,
                                  end: et(e, n),
                                  category: u.C.CLIENT,
                              };
                              return (
                                  K(e.step) && (a.marker = "moment"),
                                  e.status !== r.xo.OK && (a.attrs = { status: e.status }),
                                  e.status === r.xo.FAILED && (a.error = "failed"),
                                  ((l = e).status === r.xo.HOVER_IN_FLIGHT ||
                                      (l.step === r.aY.APPLICATION &&
                                          l.status === r.xo.OK &&
                                          0 === l.resources.length)) &&
                                      ((a.category = u.C.UNATTRIBUTED),
                                      (a.details = {
                                          [h]: "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(n, x, e),
                      )
                    : p(
                          (function (e, t, n, l) {
                              let r,
                                  a = et(e, l),
                                  i = en(a - e.startMs),
                                  s = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: n,
                                  name: ((r = H(e.step)), `${r}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: u.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${i}ms, until +${en(a)}ms`, counted_in: `the earlier ${s} step` },
                              };
                          })(n, l, x, e),
                      );
        for (let t of ((K(n.step) || null != l) && (a = x), n.resources))
            !(function (t, n) {
                let { category: l, unattributedReason: a, children: i } = j(t),
                    s = (function (e, t, n) {
                        let l = e.startMs + e.durationMs,
                            a = P(e),
                            i = $(e, a),
                            s = { path: e.path },
                            u = D(null, a);
                        null != u && (s.label = u);
                        let o = l;
                        if (e.kind === r.tP.IFRAME) {
                            let t = Q(n, e);
                            t.ms < l &&
                                ((o = t.ms),
                                (i.reported_end = `+${en(l)}ms. The browser reports this request as ending at the page's load.`),
                                (i.drawn_until = ee(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: o, attrs: s, details: i };
                    })(t, n, e);
                ((s.category = l), null != a && (s.details = { ...s.details, [h]: a }));
                let u = p(s);
                for (let e of i) g(e, u);
            })(t, a);
    }
    let v =
        null ==
        ((f = e.steps.find((e) => e.step === r.aY.IFRAME_CREATED)),
        f?.resources.find((e) => e.kind === r.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === r.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let n = F(t.navigation, t.offsetMs),
                      l = q("request.iframe", t.navigation.url, n);
                  return (
                      (l.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...l.span.details,
                      }),
                      l
                  );
              })(e)
            : null;
    null != v && g(v, x);
    let b = (function (e, t) {
            let n = e.steps.find((e) => e.step === r.aY.IFRAME_CREATED);
            if (null == n) return null;
            let l = e.steps.find((e) => e.step === r.aY.READY),
                a = e.totalMs,
                s = u.C.UNATTRIBUTED,
                o = "The app never said it was ready, so this may not be the page loading.";
            null != l && ((a = l.startMs), (s = u.C.APP), (o = null));
            let c = n.resources.find((e) => e.kind === r.tP.IFRAME),
                d = n.startMs,
                f = `+${en(d)}ms, when the iframe was created.`;
            if (null == c) {
                let t = null != e.frame ? (0, i.YK)(e.frame) : null;
                null != t && t > n.startMs
                    ? ((d = t), (f = ee({ ms: t, source: "page_report" })))
                    : ((s = u.C.UNATTRIBUTED),
                      (o = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = Q(e, c);
                ((d = t.ms), (f = ee(t)));
            }
            if (a <= d) return null;
            let m = { starts: f };
            return (
                null != o && (m[h] = o), { parent: t, name: "app.page", start: d, end: a, category: s, details: m }
            );
        })(e, x),
        y = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let n = [],
                l = 0;
            for (let a of e.resources) {
                var r;
                let i = F(a, e.offsetMs);
                if (i.startMs >= t) {
                    l++;
                    continue;
                }
                n.push(
                    q(`page.${null != (r = a.initiatorType) && /^[a-z]+$/.test(r) ? (O[r] ?? r) : "other"}`, a.url, i),
                );
            }
            return { requests: n, startedAfterLaunch: l };
        })(e.frame, e.totalMs);
        if (((y = t.requests), null != b)) {
            let n,
                l,
                r =
                    ((s = e.frame),
                    (o = t.startedAfterLaunch),
                    (n = {}),
                    s.droppedResources > 0 &&
                        (n.requests_not_reported = `${s.droppedResources}. The page's report left these requests out, so they aren't drawn.`),
                    (l = Object.entries(s.droppedByType).map((e) => {
                        let [t, n] = e;
                        return `${t} ${n}`;
                    })).length > 0 &&
                        (n.requests_by_type = `${l.join(", ")}. Requests that can't hold up a launch, which are only counted.`),
                    s.droppedAfterCutoff > 0 &&
                        (n.requests_after_ready = `${s.droppedAfterCutoff}. Requests that started after the app was READY and its page had loaded and painted, which are only counted.`),
                    s.skippedRequests > 0 &&
                        (n.requests_not_captured = `${s.skippedRequests} more requests not captured. The page's report would have been too long with these, so it stopped before them.`),
                    o > 0 &&
                        (n.requests_after_launch = `${o}. The page started these once the launch had ended, so they aren't drawn.`),
                    n);
            b.details = { ...b.details, ...r };
        }
    }
    let w = x;
    for (let e of (null != b && (w = p(b)), y)) g(e, w);
    if (null != e.frame)
        for (let t of e.frame.marks)
            p(
                (function (e, t, n) {
                    let l = e.name.startsWith(a.O),
                        r = l ? a.O : "app:",
                        i = e.name.startsWith(r) ? e.name.slice(r.length) : e.name,
                        s = t + e.startTime;
                    return {
                        parent: n,
                        name: `mark.${r.slice(0, -1)}`,
                        start: s,
                        end: s,
                        attrs: { label: i },
                        category: l ? u.C.CONJURE_MARK : u.C.APP,
                        marker: "moment",
                    };
                })(t, e.frame.offsetMs, w),
            );
    null != e.firstContentfulPaintMs && p(Z("first_contentful_paint", "moment", e.firstContentfulPaintMs, x));
    let k = {
        id: `frame-launch:${e.launchId}`,
        name: "App Launch",
        started_at: e.startedAt,
        as_of: e.totalMs,
        started_by: null,
        spans: m,
        dropped: 0,
        live: !1,
        category_set: "launch",
    };
    return (
        !(e.capturedMs > e.totalMs) ||
            (function (e) {
                let t = 0;
                for (let n of e) null != n.end && n.end > t && (t = n.end);
                return t;
            })(m) <= e.totalMs ||
            (p(Z("ended", "end", e.totalMs, x)), (k.ended_at = e.totalMs)),
        k
    );
}
function Z(e, t, n, l) {
    return { parent: l, name: H(e), start: n, end: n, category: u.C.CLIENT, marker: t };
}
function Q(e, t) {
    let n = t.startMs + t.durationMs;
    if (b(t)) return { ms: n, source: "response_end" };
    let l = null;
    if ((null != e.frame && (l = (0, i.YK)(e.frame)), null != l && J(t, l))) return { ms: l, source: "page_report" };
    let r = e.shimConnectedMs;
    return null != r && J(t, r) ? { ms: r, source: "shim_connected" } : { ms: n, source: "request_end" };
}
function J(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function ee(e) {
    return `+${en(e.ms)}ms, ${B[e.source]}`;
}
function et(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === r.xo.PENDING ? t.totalMs : e.startMs;
}
function en(e) {
    return String(Math.round(10 * e) / 10);
}
