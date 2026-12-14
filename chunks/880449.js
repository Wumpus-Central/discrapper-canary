(r.d(t, { x: () => V }), r(321073));
var n = r(991690),
    s = r(182025),
    a = r(730929),
    l = r(418644);
(r(323874), r(14289), r(35956));
var o = r(194139),
    u = r(204512),
    i = r(691401);
let c = "page_request",
    d = {
        [s.tP.PROXY_TICKET]: u.C.API,
        [s.tP.APPLICATION]: u.C.API,
        [s.tP.CSP]: u.C.APPLICATION_ROUTER,
        [s.tP.PREWARM]: u.C.APPLICATION_ROUTER,
        [s.tP.IFRAME]: u.C.UNATTRIBUTED,
        [c]: u.C.UNATTRIBUTED,
    },
    p = new Set([s.tP.PROXY_TICKET, s.tP.APPLICATION]),
    h = "conjure.",
    f = "why_unattributed",
    m = "conjure.before_handler",
    g = "conjure.total",
    _ = "conjure.child_fetch",
    M = new Set([m, g, _]);
function b(e) {
    return e.phases.ttfb > 0;
}
function T(e) {
    if (e.fromBrowserCache) return { category: u.C.BROWSER_CACHE, unattributedReason: null, children: [] };
    if (!b(e)) {
        let t = d[e.kind],
            r = null;
        return (
            t === u.C.UNATTRIBUTED && (r = "The browser hides this request's timing without a trace grant."),
            { category: t, unattributedReason: r, children: [] }
        );
    }
    let t = e.startMs + e.durationMs,
        r = Math.min(e.startMs + e.phases.ttfb, t),
        n = Math.max(r - e.phases.request, e.startMs),
        s = (function (e, t) {
            let { queue: r, dns: n, connect: s, tls: a } = e.phases,
                l = [],
                o = Math.max(t - s, e.startMs),
                i = Math.max(o - n, e.startMs),
                c = Math.max(t - a, o),
                d = Math.min(e.startMs + r, i);
            (j(l, I("network.queue", { start: e.startMs, end: d }, u.C.NETWORK)),
                j(l, I("network.dns", { start: i, end: o }, u.C.NETWORK)));
            let p = I("network.connect", { start: o, end: t }, u.C.NETWORK);
            return (j(p.children, I("network.tls", { start: c, end: t }, u.C.NETWORK)), j(l, p), l);
        })(e, n);
    j(
        s,
        (function (e, t) {
            let r,
                n =
                    ((s = e),
                    (a = t),
                    p.has(s.kind)
                        ? ((l = s.serverTiming),
                          (o = a),
                          null == (r = l.find((e) => "api" === e.name))
                              ? null
                              : I("api.request", N(o, r.duration, null), u.C.API))
                        : (function (e, t) {
                              let r = (function (e) {
                                      let t = new Map();
                                      for (let r of e)
                                          r.name.startsWith("router.") && !t.has(r.name) && t.set(r.name, r);
                                      return t;
                                  })(e),
                                  n = r.get("router.total");
                              if (null == n) return null;
                              let s = N(t, n.duration, null),
                                  a = I("router.request", s, u.C.APPLICATION_ROUTER),
                                  l = r.get("router.upstream_fetch");
                              if (null == l) return a;
                              let o = N(s, l.duration, y(l)),
                                  i = w(e, o, !0);
                              if (null == i) {
                                  let e = I(
                                      "router.upstream_fetch",
                                      o,
                                      u.C.UNATTRIBUTED,
                                      "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                  );
                                  return (j(a.children, e), a);
                              }
                              let c = I("router.upstream_fetch", o, u.C.NETWORK);
                              return (
                                  null != i.hop && j(c.children, i.hop), j(c.children, i.conjure), j(a.children, c), a
                              );
                          })(s.serverTiming, a));
            if (null == n) {
                var s,
                    a,
                    l,
                    o,
                    i = e,
                    c = t;
                let r = d[i.kind],
                    n = p.has(i.kind) ? null : w(i.serverTiming, c, !1);
                if (null == n)
                    return I(
                        "request.wait",
                        c,
                        r,
                        "The router reported no timing for this request, so its wait can't be split.",
                    );
                let u = I(
                    "request.wait",
                    c,
                    r,
                    "The router reported no timing, so its time and the network's can't be split.",
                );
                return (j(u.children, n.conjure), u);
            }
            let h = I("request.wait", t, u.C.NETWORK);
            return (j(h.children, n), h);
        })(e, { start: n, end: r }),
    );
    let a = Math.min(r + e.phases.download, t);
    return (
        j(s, I("network.download", { start: r, end: a }, u.C.NETWORK)),
        { category: u.C.NETWORK, unattributedReason: null, children: s }
    );
}
function w(e, t, r) {
    let n = A(e),
        s = n.get(g);
    if (null == s) return null;
    let a = n.get(m),
        l = null,
        o = N(t, s.duration, null);
    if (null != a && r) {
        let e = t.end - t.start,
            r = Math.min(s.duration, e),
            n = N(t, Math.min(a.duration, e - r), 0);
        (((l = I("conjure.before_handler", n, u.C.NETWORK)).span.details = {
            measures: "The hop from the router to Conjure, and starting Conjure on a new isolate.",
        }),
            (o = N(t, r, n.end - t.start)));
    }
    let i = I("conjure.request", o, u.C.CONJURE_ROUTER),
        c = (function (e, t) {
            let r = [];
            for (let n of e) {
                let e = y(n);
                if (!n.name.startsWith(h) || M.has(n.name) || null == e || e < 0) continue;
                let s = I(n.name, N(t, n.duration, e), u.C.CONJURE_ROUTER),
                    a = 2 * !R.has(n.name);
                r.push({ tree: s, rank: a });
            }
            return r;
        })(e, o),
        d = n.get(_);
    if (null != d) {
        let e = N(o, d.duration, y(d));
        c.push({ tree: I("app.request", e, u.C.APP), rank: 1 });
    }
    return (
        (function (e, t) {
            let r = t
                    .filter((e) => {
                        let { tree: t } = e;
                        return v(t);
                    })
                    .sort(C),
                n = [];
            for (let { tree: t } of r) {
                for (
                    var s, a;
                    n.length > 0 &&
                    ((s = n[n.length - 1]),
                    (a = t).span.start < s.span.start ||
                        E(a) > E(s) ||
                        (a.span.name === s.span.name && a.span.start === s.span.start && $(a) === $(s)));
                )
                    n.pop();
                ((n[n.length - 1] ?? e).children.push(t), n.push(t));
            }
        })(i, c),
        { hop: l, conjure: i }
    );
}
let R = new Set(["conjure.child"]);
function C(e, t) {
    if (e.tree.span.start !== t.tree.span.start) return e.tree.span.start - t.tree.span.start;
    let r = $(t.tree) - $(e.tree);
    return 0 !== r ? r : e.rank - t.rank;
}
function E(e) {
    return e.span.end ?? e.span.start;
}
function $(e) {
    return E(e) - e.span.start;
}
function A(e) {
    let t = new Map();
    for (let r of e) r.name.startsWith(h) && t.set(r.name, r);
    return t;
}
function y(e) {
    let t = /^@(-?\d+(?:\.\d+)?)$/.exec(e.description);
    return null == t ? null : Number(t[1]);
}
function N(e, t, r) {
    let n = e.end - e.start,
        s = Math.max(0, Math.min(t, n)),
        a = e.start + (n - s) / 2;
    return (null != r && (a = Math.min(e.start + r, e.end - s)), { start: a, end: a + s });
}
function j(e, t) {
    v(t) && e.push(t);
}
function v(e) {
    let { start: t, end: r } = e.span;
    return null != r && (0, i.K)(r - t) > 0;
}
function I(e, t, r) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        s = { name: e, start: t.start, end: t.end, category: r };
    return (r === u.C.UNATTRIBUTED && null != n && (s.details = { [f]: n }), { span: s, children: [] });
}
function O(e) {
    var t, r, n, s, a, l, o;
    let u, i, c, d, p, h, f;
    if (e.fromBrowserCache)
        return {
            details: { browser_cache: "The browser answered from its cache, so no server or network took any time." },
            labels: ["browser cache"],
        };
    let m = {},
        g = [],
        _ = A(e.serverTiming),
        M = _.get("conjure.worker_age");
    if (null != M) {
        let e = M.duration;
        e <= 1e3
            ? ((m.conjure_isolate =
                  0 === (t = e) ? "new, started by this request" : `new, started ${t}ms before this request`),
              g.push("new Conjure isolate"))
            : (m.conjure_isolate = `warm, started ${(r = e) < 6e4 ? `${Math.round(r / 1e3)}s` : r < 36e5 ? `${Math.round(r / 6e4)}m` : `${Math.round(r / 36e5)}h`} before this request`);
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
        let r = e.get("conjure.snapshot_load");
        if (null != r) return { detail: `cold, loaded for this request in ${r.duration}ms`, label: "app code loaded" };
        let n = e.get("conjure.child_fetch");
        return null != n
            ? {
                  detail: `already running, or joined another request starting it. This deploy doesn't say which, and the app took ${n.duration}ms`,
                  label: null,
              }
            : null;
    })(_);
    null != b && ((m.app_code = b.detail), null != b.label && g.push(b.label));
    let T =
        ((n = e.serverTiming),
        (s = _),
        (u = {}),
        (i = k(n, "conjure.asset_cache_hit")),
        (c = k(n, "conjure.asset_cache_miss")),
        (d = k(n, "conjure.asset_r2")),
        (p = s.get("conjure.served_asset_r2")),
        i.length > 0 || c.length > 0
            ? ((a = i),
              (h = []),
              (l = c).length > 0 && h.push(`${P(l.length, "miss", "misses")} in ${q(l)}ms`),
              a.length > 0 && h.push(`${P(a.length, "hit", "hits")} in ${q(a)}ms`),
              (u.asset_cache = h.join(", ")))
            : null != p
              ? (u.asset_cache = `miss, read from storage in ${p.duration}ms`)
              : (s.has("conjure.served_asset_cache") || n.some((e) => "blob_cache_hit" === e.name)) &&
                (u.asset_cache = "hit"),
        d.length > 0 && ((o = d), (u.asset_storage = `${P(o.length, "read", "reads")} in ${q(o)}ms`)),
        null != (f = s.get("conjure.asset_source")) && "" !== f.description && (u.asset_source = f.description),
        { details: u, missed: c.length > 0 || null != p });
    (Object.assign(m, T.details), T.missed && g.push("asset cache miss"));
    let w = _.get("conjure.tree");
    null != w && "" !== w.description && (m.build_tree = w.description);
    let R = _.get("conjure.deploy");
    return (null != R && "" !== R.description && (m.deploy_record = R.description), { details: m, labels: g });
}
function k(e, t) {
    return e.filter((e) => e.name === t);
}
function P(e, t, r) {
    return 1 === e ? t : `${e} ${r}`;
}
function q(e) {
    return Math.round(10 * e.reduce((e, t) => e + t.duration, 0)) / 10;
}
function x(e, t) {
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
        for (let t of e.serverTiming)
            n[`server ${t.name}`] = (function (e) {
                let t = `${e.duration}ms`;
                return "" === e.description ? t : `${t} ${e.description}`;
            })(t);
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
function U(e, t) {
    let r = null == e || "" === e ? t.labels : [e, ...t.labels];
    return 0 === r.length ? null : r.join(" \xb7 ");
}
let S = { xmlhttprequest: "xhr" };
function D(e, t, r) {
    let n,
        { category: s, unattributedReason: a, children: l } = T(r),
        { path: o, host: u } = (function (e) {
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
        i = O(r),
        c = U((n = o.split("/").filter((e) => "" !== e))[n.length - 1] ?? null, i),
        d = { path: o };
    null != c && (d.label = c);
    let p = x(r, i);
    return (
        null != u && (p.host = u),
        null != a && (p[f] = a),
        {
            span: { name: e, start: r.startMs, end: r.startMs + r.durationMs, category: s, attrs: d, details: p },
            children: l,
        }
    );
}
function L(e, t) {
    let { startTime: r, responseEnd: n } = e,
        s = e.duration;
    return (
        n > 0 && (s = W(Math.max(0, n - r))),
        {
            kind: c,
            startMs: W(t + r),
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
function W(e) {
    return Math.round(10 * e) / 10;
}
let K = new Set([s.nW.FAILED, s.nW.TIMEOUT]),
    F = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    B = {
        [s.aY.LAUNCH_STARTED]: !0,
        [s.aY.DISPATCHED]: !0,
        [s.aY.IFRAME_CREATED]: !0,
        [s.aY.IFRAME_LOAD]: !0,
        [s.aY.HANDSHAKE]: !0,
        [s.aY.SHIM_CONNECTED]: !0,
        [s.aY.READY]: !0,
        [s.aY.FRAME_REPORT]: !1,
    },
    Y = new Set(Object.keys(B));
function H(e) {
    return Y.has(e);
}
function z(e) {
    return `launch.${e}`;
}
let J = new Set([s.xo.PREFETCHED, s.xo.IN_FLIGHT]),
    G = new Set([s.xo.OK, s.xo.HOVER_IN_FLIGHT]);
function V(e) {
    var t, r, o, i;
    let c,
        d,
        p,
        h = [];
    function m(e) {
        let t = h.length;
        return (h.push({ id: t, ...e }), t);
    }
    function g(e, t) {
        let r = m({ ...e.span, parent: t });
        for (let t of e.children) g(t, r);
    }
    let _ = m(
        ((r = e),
        (c = n.U[r.surface].toLowerCase()),
        (d = {
            parent: null,
            name: `launch.${c}`,
            start: 0,
            end: r.totalMs,
            category: u.C.CLIENT,
            attrs: { outcome: r.outcome, trigger: r.trigger, surface: c, closed_by: r.closedBy },
            details: (function (e) {
                let t = { application_id: e.applicationId };
                if (
                    (null != e.readyMs && (t.ready_ms = e.readyMs),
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
        K.has(r.outcome) && (d.error = r.error ?? r.outcome),
        d),
    );
    for (let r of e.steps) {
        if (!(!H((t = r.step)) || B[t])) continue;
        let n = (function (e, t) {
                return H(t.step) || !J.has(t.status)
                    ? null
                    : (e.steps.find((e) => e !== t && e.step === t.step && G.has(e.status) && e.startMs <= t.startMs) ??
                          null);
            })(e, r),
            a =
                null == n
                    ? m(
                          (function (e, t, r) {
                              var n;
                              let a = {
                                  parent: t,
                                  name: z(e.step),
                                  start: e.startMs,
                                  end: et(e, r),
                                  category: u.C.CLIENT,
                              };
                              return (
                                  H(e.step) && (a.marker = "moment"),
                                  e.status !== s.xo.OK && (a.attrs = { status: e.status }),
                                  e.status === s.xo.FAILED && (a.error = "failed"),
                                  ((n = e).status === s.xo.HOVER_IN_FLIGHT ||
                                      (n.step === s.aY.APPLICATION &&
                                          n.status === s.xo.OK &&
                                          0 === n.resources.length)) &&
                                      ((a.category = u.C.UNATTRIBUTED),
                                      (a.details = {
                                          [f]: "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(r, _, e),
                      )
                    : m(
                          (function (e, t, r, n) {
                              let s,
                                  a = et(e, n),
                                  l = er(a - e.startMs),
                                  o = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: r,
                                  name: ((s = z(e.step)), `${s}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: u.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${l}ms, until +${er(a)}ms`, counted_in: `the earlier ${o} step` },
                              };
                          })(r, n, _, e),
                      );
        for (let t of ((H(r.step) || null != n) && (a = _), r.resources))
            !(function (t, r) {
                let { category: n, unattributedReason: a, children: l } = T(t),
                    o = (function (e, t, r) {
                        let n = e.startMs + e.durationMs,
                            a = O(e),
                            l = x(e, a),
                            o = { path: e.path },
                            u = U(null, a);
                        null != u && (o.label = u);
                        let i = n;
                        if (e.kind === s.tP.IFRAME) {
                            let t = Q(r, e);
                            t.ms < n &&
                                ((i = t.ms),
                                (l.reported_end = `+${er(n)}ms. The browser reports this request as ending at the page's load.`),
                                (l.drawn_until = ee(t)));
                        }
                        return { parent: t, name: `request.${e.kind}`, start: e.startMs, end: i, attrs: o, details: l };
                    })(t, r, e);
                ((o.category = n), null != a && (o.details = { ...o.details, [f]: a }));
                let u = m(o);
                for (let e of l) g(e, u);
            })(t, a);
    }
    let M =
        null ==
        ((p = e.steps.find((e) => e.step === s.aY.IFRAME_CREATED)),
        p?.resources.find((e) => e.kind === s.tP.IFRAME) ?? null)
            ? (function (e) {
                  if (!e.steps.some((e) => e.step === s.aY.IFRAME_CREATED) || null == e.frame) return null;
                  var t = e.frame;
                  if (null == t.navigation) return null;
                  let r = L(t.navigation, t.offsetMs),
                      n = D("request.iframe", t.navigation.url, r);
                  return (
                      (n.span.details = {
                          source: "The page's own report, since the browser recorded no request for it here.",
                          ...n.span.details,
                      }),
                      n
                  );
              })(e)
            : null;
    null != M && g(M, _);
    let b = (function (e, t) {
            let r = e.steps.find((e) => e.step === s.aY.IFRAME_CREATED);
            if (null == r) return null;
            let n = e.steps.find((e) => e.step === s.aY.READY),
                a = e.totalMs,
                o = u.C.UNATTRIBUTED,
                i = "The app never said it was ready, so this may not be the page loading.";
            null != n && ((a = n.startMs), (o = u.C.APP), (i = null));
            let c = r.resources.find((e) => e.kind === s.tP.IFRAME),
                d = r.startMs,
                p = `+${er(d)}ms, when the iframe was created.`;
            if (null == c) {
                let t = null != e.frame ? (0, l.YK)(e.frame) : null;
                null != t && t > r.startMs
                    ? ((d = t), (p = ee({ ms: t, source: "page_report" })))
                    : ((o = u.C.UNATTRIBUTED),
                      (i = "The browser recorded no request for the document, so this also holds it."));
            } else {
                let t = Q(e, c);
                ((d = t.ms), (p = ee(t)));
            }
            if (a <= d) return null;
            let h = { starts: p };
            return (
                null != i && (h[f] = i), { parent: t, name: "app.page", start: d, end: a, category: o, details: h }
            );
        })(e, _),
        w = [];
    if (null != e.frame) {
        let t = (function (e, t) {
            let r = [],
                n = 0;
            for (let a of e.resources) {
                var s;
                let l = L(a, e.offsetMs);
                if (l.startMs >= t) {
                    n++;
                    continue;
                }
                r.push(
                    D(`page.${null != (s = a.initiatorType) && /^[a-z]+$/.test(s) ? (S[s] ?? s) : "other"}`, a.url, l),
                );
            }
            return { requests: r, startedAfterLaunch: n };
        })(e.frame, e.totalMs);
        if (((w = t.requests), null != b)) {
            let r,
                n,
                s =
                    ((o = e.frame),
                    (i = t.startedAfterLaunch),
                    (r = {}),
                    o.droppedResources > 0 &&
                        (r.requests_not_reported = `${o.droppedResources}. The page's report left these requests out, so they aren't drawn.`),
                    (n = Object.entries(o.droppedByType).map((e) => {
                        let [t, r] = e;
                        return `${t} ${r}`;
                    })).length > 0 &&
                        (r.requests_by_type = `${n.join(", ")}. Requests that can't hold up a launch, which are only counted.`),
                    o.droppedAfterCutoff > 0 &&
                        (r.requests_after_ready = `${o.droppedAfterCutoff}. Requests that started after the app was READY and its page had loaded and painted, which are only counted.`),
                    o.skippedRequests > 0 &&
                        (r.requests_not_captured = `${o.skippedRequests} more requests not captured. The page's report would have been too long with these, so it stopped before them.`),
                    i > 0 &&
                        (r.requests_after_launch = `${i}. The page started these once the launch had ended, so they aren't drawn.`),
                    r);
            b.details = { ...b.details, ...s };
        }
    }
    let R = _;
    for (let e of (null != b && (R = m(b)), w)) g(e, R);
    if (null != e.frame)
        for (let t of e.frame.marks)
            m(
                (function (e, t, r) {
                    let n = e.name.startsWith(a.O),
                        s = n ? a.O : "app:",
                        l = e.name.startsWith(s) ? e.name.slice(s.length) : e.name,
                        o = t + e.startTime;
                    return {
                        parent: r,
                        name: `mark.${s.slice(0, -1)}`,
                        start: o,
                        end: o,
                        attrs: { label: l },
                        category: n ? u.C.CONJURE_MARK : u.C.APP,
                        marker: "moment",
                    };
                })(t, e.frame.offsetMs, R),
            );
    null != e.firstContentfulPaintMs && m(X("first_contentful_paint", "moment", e.firstContentfulPaintMs, _));
    let C = {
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
        !(e.capturedMs > e.totalMs) ||
            (function (e) {
                let t = 0;
                for (let r of e) null != r.end && r.end > t && (t = r.end);
                return t;
            })(h) <= e.totalMs ||
            (m(X("ended", "end", e.totalMs, _)), (C.ended_at = e.totalMs)),
        C
    );
}
function X(e, t, r, n) {
    return { parent: n, name: z(e), start: r, end: r, category: u.C.CLIENT, marker: t };
}
function Q(e, t) {
    let r = t.startMs + t.durationMs;
    if (b(t)) return { ms: r, source: "response_end" };
    let n = null;
    if ((null != e.frame && (n = (0, l.YK)(e.frame)), null != n && Z(t, n))) return { ms: n, source: "page_report" };
    let s = e.shimConnectedMs;
    return null != s && Z(t, s) ? { ms: s, source: "shim_connected" } : { ms: r, source: "request_end" };
}
function Z(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function ee(e) {
    return `+${er(e.ms)}ms, ${F[e.source]}`;
}
function et(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === s.xo.PENDING ? t.totalMs : e.startMs;
}
function er(e) {
    return String(Math.round(10 * e) / 10);
}
