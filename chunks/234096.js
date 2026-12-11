(n.d(t, { x: () => k }), n(321073));
var l = n(991690),
    r = n(182025),
    a = n(418644),
    i = n(204512),
    s = n(691401);
let u = {
        [r.tP.PROXY_TICKET]: i.C.API,
        [r.tP.APPLICATION]: i.C.API,
        [r.tP.CSP]: i.C.APPLICATION_ROUTER,
        [r.tP.PREWARM]: i.C.APPLICATION_ROUTER,
        [r.tP.IFRAME]: i.C.UNATTRIBUTED,
    },
    o = new Set([r.tP.PROXY_TICKET, r.tP.APPLICATION]),
    c = "why_unattributed";
function d(e) {
    return e.phases.ttfb > 0;
}
function f(e) {
    let t = /^@(\d+(?:\.\d+)?)$/.exec(e.description);
    return null == t ? null : Number(t[1]);
}
function m(e, t, n) {
    let l = e.end - e.start,
        r = Math.max(0, Math.min(t, l)),
        a = e.start + (l - r) / 2;
    return (null != n && (a = Math.min(e.start + n, e.end - r)), { start: a, end: a + r });
}
function h(e, t) {
    let { start: n, end: l } = t.span;
    null != l && (0, s.K)(l - n) > 0 && e.push(t);
}
function g(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        r = { name: e, start: t.start, end: t.end, category: n };
    return (n === i.C.UNATTRIBUTED && null != l && (r.details = { [c]: l }), { span: r, children: [] });
}
let p = new Set([r.nW.FAILED, r.nW.TIMEOUT]),
    x = {
        response_end: "when the document's response ended.",
        page_report: "when the document arrived, by the page's own report.",
        shim_connected: "when the app connected, the first sign its document had arrived.",
        request_end: "where the document's request ended. Nothing says it arrived sooner.",
    },
    v = {
        [r.aY.LAUNCH_STARTED]: !0,
        [r.aY.DISPATCHED]: !0,
        [r.aY.IFRAME_CREATED]: !0,
        [r.aY.IFRAME_LOAD]: !0,
        [r.aY.HANDSHAKE]: !0,
        [r.aY.SHIM_CONNECTED]: !0,
        [r.aY.READY]: !0,
        [r.aY.FRAME_REPORT]: !1,
    },
    b = new Set(Object.keys(v));
function j(e) {
    return b.has(e);
}
function y(e) {
    return `launch.${e}`;
}
let w = new Set([r.xo.PREFETCHED, r.xo.IN_FLIGHT]);
function k(e) {
    var t, n;
    let a,
        s,
        x = [];
    function b(e) {
        let t = x.length;
        return (x.push({ id: t, ...e }), t);
    }
    let k = b(
        ((n = e),
        (a = l.U[n.surface].toLowerCase()),
        (s = {
            parent: null,
            name: `launch.${a}`,
            start: 0,
            end: n.totalMs,
            category: i.C.CLIENT,
            attrs: { outcome: n.outcome, trigger: n.trigger, surface: a, closed_by: n.closedBy },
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
        p.has(n.outcome) && (s.error = n.error ?? n.outcome),
        s),
    );
    for (let n of e.steps) {
        if (!(!j((t = n.step)) || v[t])) continue;
        let l = (function (e, t) {
                return j(t.step) || !w.has(t.status)
                    ? null
                    : (e.steps.find(
                          (e) => e !== t && e.step === t.step && e.status === r.xo.OK && e.startMs <= t.startMs,
                      ) ?? null);
            })(e, n),
            a =
                null == l
                    ? b(
                          (function (e, t, n) {
                              var l;
                              let a = {
                                  parent: t,
                                  name: y(e.step),
                                  start: e.startMs,
                                  end: N(e, n),
                                  category: i.C.CLIENT,
                              };
                              return (
                                  j(e.step) && (a.marker = "moment"),
                                  e.status !== r.xo.OK && (a.attrs = { status: e.status }),
                                  e.status === r.xo.FAILED && (a.error = "failed"),
                                  (l = e).step === r.aY.APPLICATION &&
                                      l.status === r.xo.OK &&
                                      0 === l.resources.length &&
                                      ((a.category = i.C.UNATTRIBUTED),
                                      (a.details = {
                                          [c]: "This step waited on a request that started before it, so it wasn't recorded.",
                                      })),
                                  a
                              );
                          })(n, k, e),
                      )
                    : b(
                          (function (e, t, n, l) {
                              let r,
                                  a = N(e, l),
                                  s = E(a - e.startMs),
                                  u = `launch ${t.step.replace(/_/g, " ")}`;
                              return {
                                  parent: n,
                                  name: ((r = y(e.step)), `${r}_joined`),
                                  start: e.startMs,
                                  end: e.startMs,
                                  category: i.C.CLIENT,
                                  marker: "moment",
                                  attrs: { status: e.status },
                                  details: { waited: `${s}ms, until +${E(a)}ms`, counted_in: `the earlier ${u} step` },
                              };
                          })(n, l, k, e),
                      );
        for (let t of ((j(n.step) || null != l) && (a = k), n.resources))
            !(function (t, n) {
                let {
                        category: l,
                        unattributedReason: a,
                        children: s,
                    } = (function (e) {
                        if (!d(e)) {
                            let t = u[e.kind],
                                n = null;
                            return (
                                t === i.C.UNATTRIBUTED &&
                                    (n = "The browser hides this request's timing without a trace grant."),
                                { category: t, unattributedReason: n, children: [] }
                            );
                        }
                        let t = e.startMs + e.durationMs,
                            n = Math.min(e.startMs + e.phases.ttfb, t),
                            l = Math.max(n - e.phases.request, e.startMs),
                            r = (function (e, t) {
                                let { dns: n, connect: l, tls: r } = e.phases,
                                    a = [],
                                    s = Math.max(t - l, e.startMs),
                                    u = Math.max(s - n, e.startMs),
                                    o = Math.max(t - r, s);
                                h(a, g("network.dns", { start: u, end: s }, i.C.NETWORK));
                                let c = g("network.connect", { start: s, end: t }, i.C.NETWORK);
                                return (h(c.children, g("network.tls", { start: o, end: t }, i.C.NETWORK)), h(a, c), a);
                            })(e, l);
                        h(
                            r,
                            (function (e, t) {
                                var n, l;
                                let r =
                                    ((n = e),
                                    (l = t),
                                    o.has(n.kind)
                                        ? (function (e, t) {
                                              let n = e.find((e) => "api" === e.name);
                                              return null == n
                                                  ? null
                                                  : g("api.request", m(t, n.duration, null), i.C.API);
                                          })(n.serverTiming, l)
                                        : (function (e, t) {
                                              let n = (function (e) {
                                                      let t = new Map();
                                                      for (let n of e)
                                                          n.name.startsWith("router.") &&
                                                              !t.has(n.name) &&
                                                              t.set(n.name, n);
                                                      return t;
                                                  })(e),
                                                  l = n.get("router.total");
                                              if (null == l) return null;
                                              let r = m(t, l.duration, null),
                                                  a = g("router.request", r, i.C.APPLICATION_ROUTER),
                                                  s = n.get("router.upstream_fetch");
                                              if (null == s) return a;
                                              let u = m(r, s.duration, f(s)),
                                                  o = (function (e, t) {
                                                      let n = (function (e) {
                                                              let t = new Map();
                                                              for (let n of e)
                                                                  n.name.startsWith("conjure.") && t.set(n.name, n);
                                                              return t;
                                                          })(e),
                                                          l = n.get("conjure.total");
                                                      if (null == l) return null;
                                                      let r = m(t, l.duration, null),
                                                          a = g("conjure.request", r, i.C.CONJURE_ROUTER),
                                                          s = n.get("conjure.child_fetch");
                                                      if (null != s) {
                                                          let e = m(r, s.duration, f(s));
                                                          h(a.children, g("app.request", e, i.C.APP));
                                                      }
                                                      return a;
                                                  })(e, u);
                                              if (null == o) {
                                                  let e = g(
                                                      "router.upstream_fetch",
                                                      u,
                                                      i.C.UNATTRIBUTED,
                                                      "Conjure reported no timing, so Conjure, app and network time can't be split.",
                                                  );
                                                  return (h(a.children, e), a);
                                              }
                                              let c = g("router.upstream_fetch", u, i.C.NETWORK);
                                              return (h(c.children, o), h(a.children, c), a);
                                          })(n.serverTiming, l));
                                if (null == r)
                                    return g(
                                        "request.wait",
                                        t,
                                        u[e.kind],
                                        "The router reported no timing for this request, so its wait can't be split.",
                                    );
                                let a = g("request.wait", t, i.C.NETWORK);
                                return (h(a.children, r), a);
                            })(e, { start: l, end: n }),
                        );
                        let a = Math.min(n + e.phases.download, t);
                        return (
                            h(r, g("network.download", { start: n, end: a }, i.C.NETWORK)),
                            { category: i.C.NETWORK, unattributedReason: null, children: r }
                        );
                    })(t),
                    p = (function (e, t, n) {
                        let l = e.startMs + e.durationMs,
                            a = (function (e) {
                                let { phases: t } = e,
                                    n = {};
                                for (let l of ("" !== e.protocol && (n.protocol = e.protocol),
                                (n.transfer_size = e.transferSize),
                                (n.dns_ms = t.dns),
                                (n.connect_ms = t.connect),
                                (n.tls_ms = t.tls),
                                (n.request_ms = t.request),
                                (n.ttfb_ms = t.ttfb),
                                (n.download_ms = t.download),
                                e.serverTiming))
                                    n[`server ${l.name}`] = (function (e) {
                                        let t = `${e.duration}ms`;
                                        return "" === e.description ? t : `${t} ${e.description}`;
                                    })(l);
                                return n;
                            })(e),
                            i = l;
                        if (e.kind === r.tP.IFRAME) {
                            let t = S(n, e);
                            t.ms < l &&
                                ((i = t.ms),
                                (a.reported_end = `+${E(l)}ms. The browser reports this request as ending at the page's load.`),
                                (a.drawn_until = I(t)));
                        }
                        return {
                            parent: t,
                            name: `request.${e.kind}`,
                            start: e.startMs,
                            end: i,
                            attrs: { path: e.path },
                            details: a,
                        };
                    })(t, n, e);
                ((p.category = l), null != a && (p.details = { ...p.details, [c]: a }));
                let x = b(p);
                for (let e of s)
                    !(function e(t, n) {
                        let l = b({ ...t.span, parent: n });
                        for (let n of t.children) e(n, l);
                    })(e, x);
            })(t, a);
    }
    let C = (function (e, t) {
        let n = e.steps.find((e) => e.step === r.aY.IFRAME_CREATED);
        if (null == n) return null;
        let l = e.steps.find((e) => e.step === r.aY.READY),
            a = e.totalMs,
            s = i.C.UNATTRIBUTED,
            u = "The app never said it was ready, so this may not be the page loading.";
        null != l && ((a = l.startMs), (s = i.C.APP), (u = null));
        let o = n.resources.find((e) => e.kind === r.tP.IFRAME),
            d = n.startMs,
            f = `+${E(d)}ms, when the iframe was created.`;
        if (null == o)
            ((s = i.C.UNATTRIBUTED), (u = "The browser recorded no request for the document, so this also holds it."));
        else {
            let t = S(e, o);
            ((d = t.ms), (f = I(t)));
        }
        if (a <= d) return null;
        let m = { starts: f };
        return (null != u && (m[c] = u), { parent: t, name: "app.page", start: d, end: a, category: s, details: m });
    })(e, k);
    (null != C && b(C),
        null != e.firstContentfulPaintMs && b(A("first_contentful_paint", "moment", e.firstContentfulPaintMs, k)));
    let _ = {
        id: `frame-launch:${e.launchId}`,
        name: "App Launch",
        started_at: e.startedAt,
        as_of: e.totalMs,
        started_by: null,
        spans: x,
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
            })(x) <= e.totalMs ||
            (b(A("ended", "end", e.totalMs, k)), (_.ended_at = e.totalMs)),
        _
    );
}
function A(e, t, n, l) {
    return { parent: l, name: y(e), start: n, end: n, category: i.C.CLIENT, marker: t };
}
function S(e, t) {
    let n = t.startMs + t.durationMs;
    if (d(t)) return { ms: n, source: "response_end" };
    let l = null;
    if ((null != e.frame && (l = (0, a.YK)(e.frame)), null != l && C(t, l))) return { ms: l, source: "page_report" };
    let r = e.shimConnectedMs;
    return null != r && C(t, r) ? { ms: r, source: "shim_connected" } : { ms: n, source: "request_end" };
}
function C(e, t) {
    return t > e.startMs && t <= e.startMs + e.durationMs;
}
function I(e) {
    return `+${E(e.ms)}ms, ${x[e.source]}`;
}
function N(e, t) {
    return null != e.durationMs ? e.startMs + e.durationMs : e.status === r.xo.PENDING ? t.totalMs : e.startMs;
}
function E(e) {
    return String(Math.round(10 * e) / 10);
}
