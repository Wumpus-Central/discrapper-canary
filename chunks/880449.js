(n.d(t, { x: () => X }), n(321073));
var l = n(991690),
    r = n(182025),
    a = n(418644);
(n(323874), n(14289), n(35956));
var i = n(194139),
    s = n(204512),
    u = n(691401);
let o = "page_request",
    c = {
        [r.tP.PROXY_TICKET]: s.C.API,
        [r.tP.APPLICATION]: s.C.API,
        [r.tP.CSP]: s.C.APPLICATION_ROUTER,
        [r.tP.PREWARM]: s.C.APPLICATION_ROUTER,
        [r.tP.IFRAME]: s.C.UNATTRIBUTED,
        [o]: s.C.UNATTRIBUTED,
    },
    d = new Set([r.tP.PROXY_TICKET, r.tP.APPLICATION]),
    f = "conjure.",
    m = "why_unattributed",
    h = "conjure.before_handler",
    p = "conjure.total",
    g = "conjure.child_fetch",
    x = new Set([h, p, g]);
function v(e) {
    return e.phases.ttfb > 0;
}
function b(e) {
    if (e.fromBrowserCache) return { category: s.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!v(e)) {
        let t = c[e.kind],
            n = null;
        return (
            t === s.C.UNATTRIBUTED && (n = "The browser hides this request's timing without a trace grant."),
            { category: t, unattributedReason: n, children: [] }
        );
    }
    let t = e.startMs + e.durationMs,
        n = Math.min(e.startMs + e.phases.ttfb, t),
        l = Math.max(n - e.phases.request, e.startMs),
        r = (function (e, t) {
            let { queue: n, dns: l, connect: r, tls: a } = e.phases,
                i = [],
                u = Math.max(t - r, e.startMs),
                o = Math.max(u - l, e.startMs),
                c = Math.max(t - a, u),
                d = Math.min(e.startMs + n, o);
            (N(i, _("network.queue", { start: e.startMs, end: d }, s.C.NETWORK)),
                N(i, _("network.dns", { start: o, end: u }, s.C.NETWORK)));
            let f = _("network.connect", { start: u, end: t }, s.C.NETWORK);
            return (N(f.children, _("network.tls", { start: c, end: t }, s.C.NETWORK)), N(i, f), i);
        })(e, l);
    N(
        r,
        (function (e, t) {
            let n,
                l =
                    ((r = e),
                    (a = t),
                    d.has(r.kind)
                        ? ((i = r.serverTiming),
                          (u = a),
                          null == (n = i.find((e) => "api" === e.name))
                              ? null
                              : _("api.request", S(u, n.duration, null), s.C.API))
                        : (function (e, t) {
                              let n = (function (e) {
                                      let t = new Map();
                                      for (let n of e)
                                          n.name.startsWith("router.") && !t.has(n.name) && t.set(n.name, n);
                                      return t;
                                  })(e),
                                  l = n.get("router.total");
                              if (null == l) return null;
                              let r = S(t, l.duration, null),
                                  a = _("router.request", r, s.C.APPLICATION_ROUTER),
                                  i = n.get("router.upstream_fetch");
                              if (null == i) return a;
                              let u = S(r, i.duration, C(i)),
                                  o = j(e, u, !0);
                              if (null == o) {
                                  let e = _(
                                      "router.upstream_fetch",
                                      u,
                                      s.C.UNATTRIBUTED,
                                      "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                  );
                                  return (N(a.children, e), a);
                              }
                              let c = _("router.upstream_fetch", u, s.C.NETWORK);
                              return (
                                  null != o.hop && N(c.children, o.hop), N(c.children, o.conjure), N(a.children, c), a
                              );
                          })(r.serverTiming, a));
            if (null == l) {
                var r,
                    a,
                    i,
                    u,
                    o = e,
                    f = t;
                let n = c[o.kind],
                    l = d.has(o.kind) ? null : j(o.serverTiming, f, !1);
                if (null == l)
                    return _(
                        "request.wait",
                        f,
                        n,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let s = _(
                    "request.wait",
                    f,
                    n,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (N(s.children, l.conjure), s);
            }
            let m = _("request.wait", t, s.C.NETWORK);
            return (N(m.children, l), m);
        })(e, { start: l, end: n }),
    );
    let a = Math.min(n + e.phases.download, t);
    return (
        N(r, _("network.download", { start: n, end: a }, s.C.NETWORK)),
        { category: s.C.NETWORK, unattributedReason: null, children: r }
    );
}
function j(e, t, n) {
    let l = I(e),
        r = l.get(p);
    if (null == r) return null;
    let a = l.get(h),
        i = null,
        u = S(t, r.duration, null);
    if (null != a && n) {
        let e = t.end - t.start,
            n = Math.min(r.duration, e),
            l = S(t, Math.min(a.duration, e - n), 0);
        (((i = _("conjure.before_handler", l, s.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (u = S(t, n, l.end - t.start)));
    }
    let o = _("conjure.request", u, s.C.CONJURE_ROUTER),
        c = (function (e, t) {
            let n = [];
            for (let l of e) {
                let e = C(l);
                if (!l.name.startsWith(f) || x.has(l.name) || null == e || e < 0) continue;
                let r = _(l.name, S(t, l.duration, e), s.C.CONJURE_ROUTER),
                    a = 2 * !y.has(l.name);
                n.push({ tree: r, rank: a });
            }
            return n;
        })(e, u),
        d = l.get(g);
    if (null != d) {
        let e = S(u, d.duration, C(d));
        c.push({ tree: _("app.request", e, s.C.APP), rank: 1 });
    }
    return (
        (function (e, t) {
            let n = t
                    .filter((e) => {
                        let { tree: t } = e;
                        return E(t);
                    })
                    .sort(w),
                l = [];
            for (let { tree: t } of n) {
                for (
                    var r, a;
                    l.length > 0 &&
                    ((r = l[l.length - 1]),
                    (a = t).span.start < r.span.start ||
                        k(a) > k(r) ||
                        (a.span.name === r.span.name && a.span.start === r.span.start && A(a) === A(r)));
                )
                    l.pop();
                ((l[l.length - 1] ?? e).children.push(t), l.push(t));
            }
        })(o, c),
        { hop: i, conjure: o }
    );
}
let y = new Set(["conjure.child"]);
function w(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let n = A(t.tree) - A(e.tree);
    return 0 !== n ? n : e.rank - t.rank;
}
function k(e) {
    return e.span.end ?? e.span.start;
}
function A(e) {
    return k(e) - e.span.start;
}
function I(e) {
    let t = new Map();
    for (let n of e) n.name.startsWith(f) && t.set(n.name, n);
    return t;
}
function C(e) {
    let t = /^@(-?\d+(?:\.\d+)?)$/.exec(e.description);
    return null == t ? null : Number(t[1]);
}
function S(e, t, n) {
    let l = e.end - e.start,
        r = Math.max(0, Math.min(t, l)),
        a = e.start + (l - r) / 2;
    return (null != n && (a = Math.min(e.start + n, e.end - r)), { start: a, end: a + r });
}
function N(e, t) {
    E(t) && e.push(t);
}
function E(e) {
    let { start: t, end: n } = e.span;
    return null != n && (0, u.K)(n - t) > 0;
}
function _(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        r = { name: e, start: t.start, end: t.end, category: n };
    return (n === s.C.UNATTRIBUTED && null != l && (r.details = { [m]: l }), { span: r, children: [] });
}
function M(e) {
    var t, n, l, r, a, i, s;
    let u, o, c, d, f, m, h;
    if (e.fromBrowserCache)
        return {
            details: { browser_cache: "The browser answered from its cache, so no server or network took any time." },
            labels: ["browser cache"],
        };
    let p = {},
        g = [],
        x = I(e.serverTiming),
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
        (o = P(l, "conjure.asset_cache_hit")),
        (c = P(l, "conjure.asset_cache_miss")),
        (d = P(l, "conjure.asset_r2")),
        (f = r.get("conjure.served_asset_r2")),
        o.length > 0 || c.length > 0
            ? ((a = o),
              (m = []),
              (i = c).length > 0 && m.push(`${R(i.length, "miss", "misses")} in ${T(i)}ms`),
              a.length > 0 && m.push(`${R(a.length, "hit", "hits")} in ${T(a)}ms`),
              (u.asset_cache = m.join(", ")))
            : null != f
              ? (u.asset_cache = `miss, read from storage in ${f.duration}ms`)
              : (r.has("conjure.served_asset_cache") || l.some((e) => "blob_cache_hit" === e.name)) &&
                (u.asset_cache = "hit"),
        d.length > 0 && ((s = d), (u.asset_storage = `${R(s.length, "read", "reads")} in ${T(s)}ms`)),
        null != (h = r.get("conjure.asset_source")) && "" !== h.description && (u.asset_source = h.description),
        { details: u, missed: c.length > 0 || null != f });
    (Object.assign(p, j.details), j.missed && g.push("asset cache miss"));
    let y = x.get("conjure.tree");
    null != y && "" !== y.description && (p.build_tree = y.description);
    let w = x.get("conjure.deploy");
    return (null != w && "" !== w.description && (p.deploy_record = w.description), { details: p, labels: g });
}
function P(e, t) {
    return e.filter((e) => e.name === t);
}
function R(e, t, n) {
    return 1 === e ? t : `${e} ${n}`;
}
function T(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function L(e, t) {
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
function $(e, t) {
    let n = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === n.length ? null : n.join(" \xb7 ");
}
let D = { xmlhttprequest: "xhr" };
function O(e, t, n) {
    let l,
        { category: r, unattributedReason: a, children: i } = b(n),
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
        o = M(n),
        c = $((l = s.split("/").filter((e) => "" !== e))[l.length - 1] ?? null, o),
        d = { path: s };
    null != c && (d.label = c);
    let f = L(n, o);
    return (
        null != u && (f.host = u),
        null != a && (f[m] = a),
        {
            span: { name: e, start: n.startMs, end: n.startMs + n.durationMs, category: r, attrs: d, details: f },
            children: i,
        }
    );
}
function q(e, t) {
    let { startTime: n, responseEnd: l } = e,
        r = e.duration;
    return (
        l > 0 && (r = F(Math.max(0, l - n))),
        {
            kind: o,
            startMs: F(t + n),
            durationMs: r,
            phases: (0, i.K)(e),
            connectionReused: (0, i.D)(e, e.fromBrowserCache),
            serverTiming: e.serverTiming ?? [],
            fromBrowserCache: e.fromBrowserCache,
            protocol: e.nextHopProtocol ?? "",
            transferSize: e.transferSize,
        }
    );
}
function F(e) {
    return Math.round(10 * e) / 10;
}
let U = new Set([r.nW.FAILED, r.nW.TIMEOUT]),
    G = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    B = {
        [r.aY.LAUNCH_STARTED]: !0,
        [r.aY.DISPATCHED]: !0,
        [r.aY.IFRAME_CREATED]: !0,
        [r.aY.IFRAME_LOAD]: !0,
        [r.aY.HANDSHAKE]: !0,
        [r.aY.SHIM_CONNECTED]: !0,
        [r.aY.READY]: !0,
        [r.aY.FRAME_REPORT]: !1,
    },
    z = new Set(Object.keys(B));
function W(e) {
    return z.has(e);
}
function K(e) {
    return `launch.${e}`;
}
let H = new Set([r.xo.PREFETCHED, r.xo.IN_FLIGHT]),
    V = new Set([r.xo.OK, r.xo.HOVER_IN_FLIGHT]);
function X(e) {
    var t, n, i, u;
    let o,
        c,
        d,
        f = [];
    function h(e) {
        let t = f.length;
        return (f.push({ id: t, ...e }), t);
    }
    function p(e, t) {
        let n = h({ ...e.span, parent: t });
        for (let t of e.children) p(t, n);
    }
    let g = h(
        ((n = e),
        (o = l.U[n.surface].toLowerCase()),
        (c = {
            parent: null,
            name: `launch.${o}`,
            start: 0,
            end: n.totalMs,
            category: s.C.CLIENT,
            attrs: { outcome: n.outcome, trigger: n.trigger, surface: o, closed_by: n.closedBy },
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
        U.has(n.outcome) && (c.error = n.error ?? n.outcome),
        c),
    );
    for (let n of e.steps) {
        if (!(!W((t = n.step)) || B[t])) continue;
        let l = (function (e, t) {
                return W(t.step) || !H.has(t.status)
                    ? null
                    : (e.steps.find((e) => e !== t && e.step === t.step && V.has(e.status) && e.startMs <= t.startMs) ??
                          null);
            })(e, n),
            a =
                null == l
                    ? h(
                          (function (e, t, n) {
                              var l;
                              let a = {
                                  parent: t,
                                  name: K(e.step),
                                  start: e.startMs,
                                  end: ee(e, n),
                                  category: s.C.CLIENT,
                              };
                              return (
                                  W(e.step) && (a.marker = "moment"),
                                  e.status !== r.xo.OK && (a.attrs = { status: e.status }),
                                  e.status === r.xo.FAILED && (a.error = "failed"),
                                  ((l = e).status === r.xo.HOVER_IN_FLIGHT ||
                                      (l.step === r.aY.APPLICATION &&
                                          l.status === r.xo.OK &&
                                          0 === l.resources.length)) &&
                                      ((a.category = s.C.UNATTRIBUTED),
                                      (a.details = {
                                          [m]: "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(n, g, e),
                      )
                    : h(
                          (function (e, t, n, l) {
                              let r,
                                  a = ee(e, l),
                                  i = et(a - e.startMs),
                                  u = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: n,
                                  name: ((r = K(e.step)), `${r}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: s.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${i}ms, until +${et(a)}ms`, counted_in: `the earlier ${u} step` },
                              };
                          })(n, l, g, e),
                      );
        for (let t of ((W(n.step) || null != l) && (a = g), n.resources))
            !(function (t, n) {
                let { category: l, unattributedReason: a, children: i } = b(t),
                    s = (function (e, t, n) {
                        let l = e.startMs + e.durationMs,
                            a = M(e),
                            i = L(e, a),
                            s = { path: e.path },
                            u = $(null, a);
                        null != u && (s.label = u);
                        let o = l;
                        if (e.kind === r.tP.IFRAME) {
                            let t = Z(n, e);
                            t.ms < l &&
                                ((o = t.ms),
                                (i.reported_end = `+${et(l)}ms. The browser reports this request as ending at the page's load.`),
                                (i.drawn_until = J(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: o, attrs: s, details: i };
                    })(t, n, e);
                ((s.category = l), null != a && (s.details = { ...s.details, [m]: a }));
                let u = h(s);
                for (let e of i) p(e, u);
            })(t, a);
    }
    let x =
        null ==
        ((d = e.steps.find((e) => e.step === r.aY.IFRAME_CREATED)),
        d?.resources.find((e) => e.kind === r.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === r.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let n = q(t.navigation, t.offsetMs),
                      l = O("request.iframe", t.navigation.url, n);
                  return (
                      (l.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...l.span.details,
                      }),
                      l
                  );
              })(e)
            : null;
    null != x && p(x, g);
    let v = (function (e, t) {
            let n = e.steps.find((e) => e.step === r.aY.IFRAME_CREATED);
            if (null == n) return null;
            let l = e.steps.find((e) => e.step === r.aY.READY),
                i = e.totalMs,
                u = s.C.UNATTRIBUTED,
                o = "The app never said it was ready, so this may not be the page loading.";
            null != l && ((i = l.startMs), (u = s.C.APP), (o = null));
            let c = n.resources.find((e) => e.kind === r.tP.IFRAME),
                d = n.startMs,
                f = `+${et(d)}ms, when the iframe was created.`;
            if (null == c) {
                let t = null != e.frame ? (0, a.YK)(e.frame) : null;
                null != t && t > n.startMs
                    ? ((d = t), (f = J({ ms: t, source: "page_report" })))
                    : ((u = s.C.UNATTRIBUTED),
                      (o = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = Z(e, c);
                ((d = t.ms), (f = J(t)));
            }
            if (i <= d) return null;
            let h = { starts: f };
            return (
                null != o && (h[m] = o), { parent: t, name: "app.page", start: d, end: i, category: u, details: h }
            );
        })(e, g),
        j = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let n = [],
                l = 0;
            for (let a of e.resources) {
                var r;
                let i = q(a, e.offsetMs);
                if (i.startMs >= t) {
                    l++;
                    continue;
                }
                n.push(
                    O(`page.${null != (r = a.initiatorType) && /^[a-z]+$/.test(r) ? (D[r] ?? r) : "other"}`, a.url, i),
                );
            }
            return { requests: n, startedAfterLaunch: l };
        })(e.frame, e.totalMs);
        if (((j = t.requests), null != v)) {
            let n,
                l =
                    ((i = e.frame.droppedResources),
                    (u = t.startedAfterLaunch),
                    (n = {}),
                    i > 0 &&
                        (n.requests_not_reported = `${i}. The page made more requests than its report keeps, so they aren't drawn.`),
                    u > 0 &&
                        (n.requests_after_launch = `${u}. The page started these once the launch had ended, so they aren't drawn.`),
                    n);
            v.details = { ...v.details, ...l };
        }
    }
    let y = g;
    for (let e of (null != v && (y = h(v)), j)) p(e, y);
    null != e.firstContentfulPaintMs && h(Y("first_contentful_paint", "moment", e.firstContentfulPaintMs, g));
    let w = {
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
        !(e.capturedMs > e.totalMs) ||
            (function (e) {
                let t = 0;
                for (let n of e) null != n.end && n.end > t && (t = n.end);
                return t;
            })(f) <= e.totalMs ||
            (h(Y("ended", "end", e.totalMs, g)), (w.ended_at = e.totalMs)),
        w
    );
}
function Y(e, t, n, l) {
    return { parent: l, name: K(e), start: n, end: n, category: s.C.CLIENT, marker: t };
}
function Z(e, t) {
    let n = t.startMs + t.durationMs;
    if (v(t)) return { ms: n, source: "response_end" };
    let l = null;
    if ((null != e.frame && (l = (0, a.YK)(e.frame)), null != l && Q(t, l))) return { ms: l, source: "page_report" };
    let r = e.shimConnectedMs;
    return null != r && Q(t, r) ? { ms: r, source: "shim_connected" } : { ms: n, source: "request_end" };
}
function Q(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function J(e) {
    return `+${et(e.ms)}ms, ${G[e.source]}`;
}
function ee(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === r.xo.PENDING ? t.totalMs : e.startMs;
}
function et(e) {
    return String(Math.round(10 * e) / 10);
}
