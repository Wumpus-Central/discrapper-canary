function r(e) {
    if (null == e) return window;
    if ("[object Window]" !== e.toString()) {
        var t = e.ownerDocument;
        return (t && t.defaultView) || window;
    }
    return e;
}
function a(e) {
    var t = r(e).Element;
    return e instanceof t || e instanceof Element;
}
function o(e) {
    var t = r(e).HTMLElement;
    return e instanceof t || e instanceof HTMLElement;
}
function i(e) {
    if ("u" < typeof ShadowRoot) return !1;
    var t = r(e).ShadowRoot;
    return e instanceof t || e instanceof ShadowRoot;
}
n.d(t, { n: () => es });
var u,
    l,
    s,
    c,
    f,
    d = Math.max,
    h = Math.min,
    p = Math.round;
function y() {
    var e = navigator.userAgentData;
    return null != e && e.brands && Array.isArray(e.brands)
        ? e.brands
              .map(function (e) {
                  return e.brand + "/" + e.version;
              })
              .join(" ")
        : navigator.userAgent;
}
function m() {
    return !/^((?!chrome|android).)*safari/i.test(y());
}
function v(e, t, n) {
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    var i = e.getBoundingClientRect(),
        u = 1,
        l = 1;
    t &&
        o(e) &&
        ((u = (e.offsetWidth > 0 && p(i.width) / e.offsetWidth) || 1),
        (l = (e.offsetHeight > 0 && p(i.height) / e.offsetHeight) || 1));
    var s = (a(e) ? r(e) : window).visualViewport,
        c = !m() && n,
        f = (i.left + (c && s ? s.offsetLeft : 0)) / u,
        d = (i.top + (c && s ? s.offsetTop : 0)) / l,
        h = i.width / u,
        y = i.height / l;
    return { width: h, height: y, top: d, right: f + h, bottom: d + y, left: f, x: f, y: d };
}
function g(e) {
    var t = r(e);
    return { scrollLeft: t.pageXOffset, scrollTop: t.pageYOffset };
}
function b(e) {
    return e ? (e.nodeName || "").toLowerCase() : null;
}
function w(e) {
    return ((a(e) ? e.ownerDocument : e.document) || window.document).documentElement;
}
function _(e) {
    return v(w(e)).left + g(e).scrollLeft;
}
function k(e) {
    return r(e).getComputedStyle(e);
}
function x(e) {
    var t = k(e),
        n = t.overflow,
        r = t.overflowX,
        a = t.overflowY;
    return /auto|scroll|overlay|hidden/.test(n + a + r);
}
function S(e) {
    var t = v(e),
        n = e.offsetWidth,
        r = e.offsetHeight;
    return (
        1 >= Math.abs(t.width - n) && (n = t.width),
        1 >= Math.abs(t.height - r) && (r = t.height),
        { x: e.offsetLeft, y: e.offsetTop, width: n, height: r }
    );
}
function O(e) {
    return "html" === b(e) ? e : e.assignedSlot || e.parentNode || (i(e) ? e.host : null) || w(e);
}
function E(e, t) {
    void 0 === t && (t = []);
    var n,
        a = (function e(t) {
            return ["html", "body", "#document"].indexOf(b(t)) >= 0 ? t.ownerDocument.body : o(t) && x(t) ? t : e(O(t));
        })(e),
        i = a === (null == (n = e.ownerDocument) ? void 0 : n.body),
        u = r(a),
        l = i ? [u].concat(u.visualViewport || [], x(a) ? a : []) : a,
        s = t.concat(l);
    return i ? s : s.concat(E(O(l)));
}
function T(e) {
    return o(e) && "fixed" !== k(e).position ? e.offsetParent : null;
}
function C(e) {
    for (var t = r(e), n = T(e); n && ["table", "td", "th"].indexOf(b(n)) >= 0 && "static" === k(n).position;) n = T(n);
    return n && ("html" === b(n) || ("body" === b(n) && "static" === k(n).position))
        ? t
        : n ||
              (function (e) {
                  var t = /firefox/i.test(y());
                  if (/Trident/i.test(y()) && o(e) && "fixed" === k(e).position) return null;
                  var n = O(e);
                  for (i(n) && (n = n.host); o(n) && 0 > ["html", "body"].indexOf(b(n));) {
                      var r = k(n);
                      if (
                          "none" !== r.transform ||
                          "none" !== r.perspective ||
                          "paint" === r.contain ||
                          -1 !== ["transform", "perspective"].indexOf(r.willChange) ||
                          (t && "filter" === r.willChange) ||
                          (t && r.filter && "none" !== r.filter)
                      )
                          return n;
                      n = n.parentNode;
                  }
                  return null;
              })(e) ||
              t;
}
var R = "bottom",
    A = "right",
    M = "left",
    P = "auto",
    D = ["top", R, A, M],
    j = "start",
    N = "viewport",
    L = "popper",
    z = D.reduce(function (e, t) {
        return e.concat([t + "-" + j, t + "-end"]);
    }, []),
    U = [].concat(D, [P]).reduce(function (e, t) {
        return e.concat([t, t + "-" + j, t + "-end"]);
    }, []),
    I = ["beforeRead", "read", "afterRead", "beforeMain", "main", "afterMain", "beforeWrite", "write", "afterWrite"],
    Y = { placement: "bottom", modifiers: [], strategy: "absolute" };
function F() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return !t.some(function (e) {
        return !(e && "function" == typeof e.getBoundingClientRect);
    });
}
var W = { passive: !0 };
function B(e) {
    return e.split("-")[0];
}
function H(e) {
    return e.split("-")[1];
}
function Z(e) {
    return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function q(e) {
    var t,
        n = e.reference,
        r = e.element,
        a = e.placement,
        o = a ? B(a) : null,
        i = a ? H(a) : null,
        u = n.x + n.width / 2 - r.width / 2,
        l = n.y + n.height / 2 - r.height / 2;
    switch (o) {
        case "top":
            t = { x: u, y: n.y - r.height };
            break;
        case R:
            t = { x: u, y: n.y + n.height };
            break;
        case A:
            t = { x: n.x + n.width, y: l };
            break;
        case M:
            t = { x: n.x - r.width, y: l };
            break;
        default:
            t = { x: n.x, y: n.y };
    }
    var s = o ? Z(o) : null;
    if (null != s) {
        var c = "y" === s ? "height" : "width";
        switch (i) {
            case j:
                t[s] = t[s] - (n[c] / 2 - r[c] / 2);
                break;
            case "end":
                t[s] = t[s] + (n[c] / 2 - r[c] / 2);
        }
    }
    return t;
}
var $ = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
function V(e) {
    var t,
        n,
        a,
        o,
        i,
        u,
        l,
        s = e.popper,
        c = e.popperRect,
        f = e.placement,
        d = e.variation,
        h = e.offsets,
        y = e.position,
        m = e.gpuAcceleration,
        v = e.adaptive,
        g = e.roundOffsets,
        b = e.isFixed,
        _ = h.x,
        x = void 0 === _ ? 0 : _,
        S = h.y,
        O = void 0 === S ? 0 : S,
        E = "function" == typeof g ? g({ x: x, y: O }) : { x: x, y: O };
    ((x = E.x), (O = E.y));
    var T = h.hasOwnProperty("x"),
        P = h.hasOwnProperty("y"),
        D = M,
        j = "top",
        N = window;
    if (v) {
        var L = C(s),
            z = "clientHeight",
            U = "clientWidth";
        (L === r(s) &&
            "static" !== k((L = w(s))).position &&
            "absolute" === y &&
            ((z = "scrollHeight"), (U = "scrollWidth")),
            ("top" === f || ((f === M || f === A) && "end" === d)) &&
                ((j = R),
                (O -= (b && L === N && N.visualViewport ? N.visualViewport.height : L[z]) - c.height),
                (O *= m ? 1 : -1)),
            (f === M || (("top" === f || f === R) && "end" === d)) &&
                ((D = A),
                (x -= (b && L === N && N.visualViewport ? N.visualViewport.width : L[U]) - c.width),
                (x *= m ? 1 : -1)));
    }
    var I = Object.assign({ position: y }, v && $),
        Y =
            !0 === g
                ? ((t = { x: x, y: O }),
                  (n = r(s)),
                  (a = t.x),
                  (o = t.y),
                  { x: p(a * (i = n.devicePixelRatio || 1)) / i || 0, y: p(o * i) / i || 0 })
                : { x: x, y: O };
    return ((x = Y.x), (O = Y.y), m)
        ? Object.assign(
              {},
              I,
              (((l = {})[j] = P ? "0" : ""),
              (l[D] = T ? "0" : ""),
              (l.transform =
                  1 >= (N.devicePixelRatio || 1)
                      ? "translate(" + x + "px, " + O + "px)"
                      : "translate3d(" + x + "px, " + O + "px, 0)"),
              l),
          )
        : Object.assign({}, I, (((u = {})[j] = P ? O + "px" : ""), (u[D] = T ? x + "px" : ""), (u.transform = ""), u));
}
var G = { left: "right", right: "left", bottom: "top", top: "bottom" };
function X(e) {
    return e.replace(/left|right|bottom|top/g, function (e) {
        return G[e];
    });
}
var Q = { start: "end", end: "start" };
function K(e) {
    return e.replace(/start|end/g, function (e) {
        return Q[e];
    });
}
function J(e, t) {
    var n = t.getRootNode && t.getRootNode();
    if (e.contains(t)) return !0;
    if (n && i(n)) {
        var r = t;
        do {
            if (r && e.isSameNode(r)) return !0;
            r = r.parentNode || r.host;
        } while (r);
    }
    return !1;
}
function ee(e) {
    return Object.assign({}, e, { left: e.x, top: e.y, right: e.x + e.width, bottom: e.y + e.height });
}
function et(e, t, n) {
    var o, i, u, l, s, c, f, h, p, y;
    return t === N
        ? ee(
              (function (e, t) {
                  var n = r(e),
                      a = w(e),
                      o = n.visualViewport,
                      i = a.clientWidth,
                      u = a.clientHeight,
                      l = 0,
                      s = 0;
                  if (o) {
                      ((i = o.width), (u = o.height));
                      var c = m();
                      (c || (!c && "fixed" === t)) && ((l = o.offsetLeft), (s = o.offsetTop));
                  }
                  return { width: i, height: u, x: l + _(e), y: s };
              })(e, n),
          )
        : a(t)
          ? (((o = v(t, !1, "fixed" === n)).top = o.top + t.clientTop),
            (o.left = o.left + t.clientLeft),
            (o.bottom = o.top + t.clientHeight),
            (o.right = o.left + t.clientWidth),
            (o.width = t.clientWidth),
            (o.height = t.clientHeight),
            (o.x = o.left),
            (o.y = o.top),
            o)
          : ee(
                ((i = w(e)),
                (l = w(i)),
                (s = g(i)),
                (c = null == (u = i.ownerDocument) ? void 0 : u.body),
                (f = d(l.scrollWidth, l.clientWidth, c ? c.scrollWidth : 0, c ? c.clientWidth : 0)),
                (h = d(l.scrollHeight, l.clientHeight, c ? c.scrollHeight : 0, c ? c.clientHeight : 0)),
                (p = -s.scrollLeft + _(i)),
                (y = -s.scrollTop),
                "rtl" === k(c || l).direction && (p += d(l.clientWidth, c ? c.clientWidth : 0) - f),
                { width: f, height: h, x: p, y: y }),
            );
}
function en() {
    return { top: 0, right: 0, bottom: 0, left: 0 };
}
function er(e) {
    return Object.assign({}, en(), e);
}
function ea(e, t) {
    return t.reduce(function (t, n) {
        return ((t[n] = e), t);
    }, {});
}
function eo(e, t) {
    void 0 === t && (t = {});
    var n,
        r,
        i,
        u,
        l,
        s,
        c,
        f,
        p = t,
        y = p.placement,
        m = void 0 === y ? e.placement : y,
        g = p.strategy,
        _ = void 0 === g ? e.strategy : g,
        x = p.boundary,
        S = p.rootBoundary,
        T = p.elementContext,
        M = void 0 === T ? L : T,
        P = p.altBoundary,
        j = p.padding,
        z = void 0 === j ? 0 : j,
        U = er("number" != typeof z ? z : ea(z, D)),
        I = e.rects.popper,
        Y = e.elements[void 0 !== P && P ? (M === L ? "reference" : L) : M],
        F =
            ((n = a(Y) ? Y : Y.contextElement || w(e.elements.popper)),
            (r = void 0 === x ? "clippingParents" : x),
            (i = void 0 === S ? N : S),
            (c = (s = [].concat(
                "clippingParents" === r
                    ? ((u = E(O(n))),
                      !a((l = ["absolute", "fixed"].indexOf(k(n).position) >= 0 && o(n) ? C(n) : n))
                          ? []
                          : u.filter(function (e) {
                                return a(e) && J(e, l) && "body" !== b(e);
                            }))
                    : [].concat(r),
                [i],
            ))[0]),
            ((f = s.reduce(
                function (e, t) {
                    var r = et(n, t, _);
                    return (
                        (e.top = d(r.top, e.top)),
                        (e.right = h(r.right, e.right)),
                        (e.bottom = h(r.bottom, e.bottom)),
                        (e.left = d(r.left, e.left)),
                        e
                    );
                },
                et(n, c, _),
            )).width = f.right - f.left),
            (f.height = f.bottom - f.top),
            (f.x = f.left),
            (f.y = f.top),
            f),
        W = v(e.elements.reference),
        B = q({ reference: W, element: I, strategy: "absolute", placement: m }),
        H = ee(Object.assign({}, I, B)),
        Z = M === L ? H : W,
        $ = {
            top: F.top - Z.top + U.top,
            bottom: Z.bottom - F.bottom + U.bottom,
            left: F.left - Z.left + U.left,
            right: Z.right - F.right + U.right,
        },
        V = e.modifiersData.offset;
    if (M === L && V) {
        var G = V[m];
        Object.keys($).forEach(function (e) {
            var t = [A, R].indexOf(e) >= 0 ? 1 : -1,
                n = ["top", R].indexOf(e) >= 0 ? "y" : "x";
            $[e] += G[n] * t;
        });
    }
    return $;
}
function ei(e, t, n) {
    return d(e, h(t, n));
}
function eu(e, t, n) {
    return (
        void 0 === n && (n = { x: 0, y: 0 }),
        {
            top: e.top - t.height - n.y,
            right: e.right - t.width + n.x,
            bottom: e.bottom - t.height + n.y,
            left: e.left - t.width - n.x,
        }
    );
}
function el(e) {
    return ["top", A, R, M].some(function (t) {
        return e[t] >= 0;
    });
}
var es =
    ((s =
        void 0 ===
        (l = (u = {
            defaultModifiers: [
                {
                    name: "eventListeners",
                    enabled: !0,
                    phase: "write",
                    fn: function () {},
                    effect: function (e) {
                        var t = e.state,
                            n = e.instance,
                            a = e.options,
                            o = a.scroll,
                            i = void 0 === o || o,
                            u = a.resize,
                            l = void 0 === u || u,
                            s = r(t.elements.popper),
                            c = [].concat(t.scrollParents.reference, t.scrollParents.popper);
                        return (
                            i &&
                                c.forEach(function (e) {
                                    e.addEventListener("scroll", n.update, W);
                                }),
                            l && s.addEventListener("resize", n.update, W),
                            function () {
                                (i &&
                                    c.forEach(function (e) {
                                        e.removeEventListener("scroll", n.update, W);
                                    }),
                                    l && s.removeEventListener("resize", n.update, W));
                            }
                        );
                    },
                    data: {},
                },
                {
                    name: "popperOffsets",
                    enabled: !0,
                    phase: "read",
                    fn: function (e) {
                        var t = e.state,
                            n = e.name;
                        t.modifiersData[n] = q({
                            reference: t.rects.reference,
                            element: t.rects.popper,
                            strategy: "absolute",
                            placement: t.placement,
                        });
                    },
                    data: {},
                },
                {
                    name: "computeStyles",
                    enabled: !0,
                    phase: "beforeWrite",
                    fn: function (e) {
                        var t = e.state,
                            n = e.options,
                            r = n.gpuAcceleration,
                            a = n.adaptive,
                            o = n.roundOffsets,
                            i = void 0 === o || o,
                            u = {
                                placement: B(t.placement),
                                variation: H(t.placement),
                                popper: t.elements.popper,
                                popperRect: t.rects.popper,
                                gpuAcceleration: void 0 === r || r,
                                isFixed: "fixed" === t.options.strategy,
                            };
                        (null != t.modifiersData.popperOffsets &&
                            (t.styles.popper = Object.assign(
                                {},
                                t.styles.popper,
                                V(
                                    Object.assign({}, u, {
                                        offsets: t.modifiersData.popperOffsets,
                                        position: t.options.strategy,
                                        adaptive: void 0 === a || a,
                                        roundOffsets: i,
                                    }),
                                ),
                            )),
                            null != t.modifiersData.arrow &&
                                (t.styles.arrow = Object.assign(
                                    {},
                                    t.styles.arrow,
                                    V(
                                        Object.assign({}, u, {
                                            offsets: t.modifiersData.arrow,
                                            position: "absolute",
                                            adaptive: !1,
                                            roundOffsets: i,
                                        }),
                                    ),
                                )),
                            (t.attributes.popper = Object.assign({}, t.attributes.popper, {
                                "data-popper-placement": t.placement,
                            })));
                    },
                    data: {},
                },
                {
                    name: "applyStyles",
                    enabled: !0,
                    phase: "write",
                    fn: function (e) {
                        var t = e.state;
                        Object.keys(t.elements).forEach(function (e) {
                            var n = t.styles[e] || {},
                                r = t.attributes[e] || {},
                                a = t.elements[e];
                            o(a) &&
                                b(a) &&
                                (Object.assign(a.style, n),
                                Object.keys(r).forEach(function (e) {
                                    var t = r[e];
                                    !1 === t ? a.removeAttribute(e) : a.setAttribute(e, !0 === t ? "" : t);
                                }));
                        });
                    },
                    effect: function (e) {
                        var t = e.state,
                            n = {
                                popper: { position: t.options.strategy, left: "0", top: "0", margin: "0" },
                                arrow: { position: "absolute" },
                                reference: {},
                            };
                        return (
                            Object.assign(t.elements.popper.style, n.popper),
                            (t.styles = n),
                            t.elements.arrow && Object.assign(t.elements.arrow.style, n.arrow),
                            function () {
                                Object.keys(t.elements).forEach(function (e) {
                                    var r = t.elements[e],
                                        a = t.attributes[e] || {},
                                        i = Object.keys(t.styles.hasOwnProperty(e) ? t.styles[e] : n[e]).reduce(
                                            function (e, t) {
                                                return ((e[t] = ""), e);
                                            },
                                            {},
                                        );
                                    o(r) &&
                                        b(r) &&
                                        (Object.assign(r.style, i),
                                        Object.keys(a).forEach(function (e) {
                                            r.removeAttribute(e);
                                        }));
                                });
                            }
                        );
                    },
                    requires: ["computeStyles"],
                },
                {
                    name: "offset",
                    enabled: !0,
                    phase: "main",
                    requires: ["popperOffsets"],
                    fn: function (e) {
                        var t = e.state,
                            n = e.options,
                            r = e.name,
                            a = n.offset,
                            o = void 0 === a ? [0, 0] : a,
                            i = U.reduce(function (e, n) {
                                var r, a, i, u, l, s;
                                return (
                                    (e[n] =
                                        ((r = t.rects),
                                        (i = [M, "top"].indexOf((a = B(n))) >= 0 ? -1 : 1),
                                        (l = (u =
                                            "function" == typeof o ? o(Object.assign({}, r, { placement: n })) : o)[0]),
                                        (s = u[1]),
                                        (l = l || 0),
                                        (s = (s || 0) * i),
                                        [M, A].indexOf(a) >= 0 ? { x: s, y: l } : { x: l, y: s })),
                                    e
                                );
                            }, {}),
                            u = i[t.placement],
                            l = u.x,
                            s = u.y;
                        (null != t.modifiersData.popperOffsets &&
                            ((t.modifiersData.popperOffsets.x += l), (t.modifiersData.popperOffsets.y += s)),
                            (t.modifiersData[r] = i));
                    },
                },
                {
                    name: "flip",
                    enabled: !0,
                    phase: "main",
                    fn: function (e) {
                        var t = e.state,
                            n = e.options,
                            r = e.name;
                        if (!t.modifiersData[r]._skip) {
                            for (
                                var a = n.mainAxis,
                                    o = void 0 === a || a,
                                    i = n.altAxis,
                                    u = void 0 === i || i,
                                    l = n.fallbackPlacements,
                                    s = n.padding,
                                    c = n.boundary,
                                    f = n.rootBoundary,
                                    d = n.altBoundary,
                                    h = n.flipVariations,
                                    p = void 0 === h || h,
                                    y = n.allowedAutoPlacements,
                                    m = t.options.placement,
                                    v = B(m) === m,
                                    g =
                                        l ||
                                        (v || !p
                                            ? [X(m)]
                                            : (function (e) {
                                                  if (B(e) === P) return [];
                                                  var t = X(e);
                                                  return [K(e), t, K(t)];
                                              })(m)),
                                    b = [m].concat(g).reduce(function (e, n) {
                                        var r, a, o, i, u, l, d, h, m, v, g, b;
                                        return e.concat(
                                            B(n) === P
                                                ? ((a = (r = {
                                                      placement: n,
                                                      boundary: c,
                                                      rootBoundary: f,
                                                      padding: s,
                                                      flipVariations: p,
                                                      allowedAutoPlacements: y,
                                                  }).placement),
                                                  (o = r.boundary),
                                                  (i = r.rootBoundary),
                                                  (u = r.padding),
                                                  (l = r.flipVariations),
                                                  (h = void 0 === (d = r.allowedAutoPlacements) ? U : d),
                                                  0 ===
                                                      (g = (v = (m = H(a))
                                                          ? l
                                                              ? z
                                                              : z.filter(function (e) {
                                                                    return H(e) === m;
                                                                })
                                                          : D).filter(function (e) {
                                                          return h.indexOf(e) >= 0;
                                                      })).length && (g = v),
                                                  Object.keys(
                                                      (b = g.reduce(function (e, n) {
                                                          return (
                                                              (e[n] = eo(t, {
                                                                  placement: n,
                                                                  boundary: o,
                                                                  rootBoundary: i,
                                                                  padding: u,
                                                              })[B(n)]),
                                                              e
                                                          );
                                                      }, {})),
                                                  ).sort(function (e, t) {
                                                      return b[e] - b[t];
                                                  }))
                                                : n,
                                        );
                                    }, []),
                                    w = t.rects.reference,
                                    _ = t.rects.popper,
                                    k = new Map(),
                                    x = !0,
                                    S = b[0],
                                    O = 0;
                                O < b.length;
                                O++
                            ) {
                                var E = b[O],
                                    T = B(E),
                                    C = H(E) === j,
                                    N = ["top", R].indexOf(T) >= 0,
                                    L = N ? "width" : "height",
                                    I = eo(t, {
                                        placement: E,
                                        boundary: c,
                                        rootBoundary: f,
                                        altBoundary: d,
                                        padding: s,
                                    }),
                                    Y = N ? (C ? A : M) : C ? R : "top";
                                w[L] > _[L] && (Y = X(Y));
                                var F = X(Y),
                                    W = [];
                                if (
                                    (o && W.push(I[T] <= 0),
                                    u && W.push(I[Y] <= 0, I[F] <= 0),
                                    W.every(function (e) {
                                        return e;
                                    }))
                                ) {
                                    ((S = E), (x = !1));
                                    break;
                                }
                                k.set(E, W);
                            }
                            if (x)
                                for (
                                    var Z = p ? 3 : 1,
                                        q = function (e) {
                                            var t = b.find(function (t) {
                                                var n = k.get(t);
                                                if (n)
                                                    return n.slice(0, e).every(function (e) {
                                                        return e;
                                                    });
                                            });
                                            if (t) return ((S = t), "break");
                                        },
                                        $ = Z;
                                    $ > 0 && "break" !== q($);
                                    $--
                                );
                            t.placement !== S && ((t.modifiersData[r]._skip = !0), (t.placement = S), (t.reset = !0));
                        }
                    },
                    requiresIfExists: ["offset"],
                    data: { _skip: !1 },
                },
                {
                    name: "preventOverflow",
                    enabled: !0,
                    phase: "main",
                    fn: function (e) {
                        var t = e.state,
                            n = e.options,
                            r = e.name,
                            a = n.mainAxis,
                            o = n.altAxis,
                            i = n.boundary,
                            u = n.rootBoundary,
                            l = n.altBoundary,
                            s = n.padding,
                            c = n.tether,
                            f = void 0 === c || c,
                            p = n.tetherOffset,
                            y = void 0 === p ? 0 : p,
                            m = eo(t, { boundary: i, rootBoundary: u, padding: s, altBoundary: l }),
                            v = B(t.placement),
                            g = H(t.placement),
                            b = !g,
                            w = Z(v),
                            _ = "x" === w ? "y" : "x",
                            k = t.modifiersData.popperOffsets,
                            x = t.rects.reference,
                            O = t.rects.popper,
                            E = "function" == typeof y ? y(Object.assign({}, t.rects, { placement: t.placement })) : y,
                            T =
                                "number" == typeof E
                                    ? { mainAxis: E, altAxis: E }
                                    : Object.assign({ mainAxis: 0, altAxis: 0 }, E),
                            P = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null,
                            D = { x: 0, y: 0 };
                        if (k) {
                            if (void 0 === a || a) {
                                var N,
                                    L = "y" === w ? "top" : M,
                                    z = "y" === w ? R : A,
                                    U = "y" === w ? "height" : "width",
                                    I = k[w],
                                    Y = I + m[L],
                                    F = I - m[z],
                                    W = f ? -O[U] / 2 : 0,
                                    q = g === j ? x[U] : O[U],
                                    $ = g === j ? -O[U] : -x[U],
                                    V = t.elements.arrow,
                                    G = f && V ? S(V) : { width: 0, height: 0 },
                                    X = t.modifiersData["arrow#persistent"]
                                        ? t.modifiersData["arrow#persistent"].padding
                                        : en(),
                                    Q = X[L],
                                    K = X[z],
                                    J = ei(0, x[U], G[U]),
                                    ee = b ? x[U] / 2 - W - J - Q - T.mainAxis : q - J - Q - T.mainAxis,
                                    et = b ? -x[U] / 2 + W + J + K + T.mainAxis : $ + J + K + T.mainAxis,
                                    er = t.elements.arrow && C(t.elements.arrow),
                                    ea = er ? ("y" === w ? er.clientTop || 0 : er.clientLeft || 0) : 0,
                                    eu = null != (N = null == P ? void 0 : P[w]) ? N : 0,
                                    el = ei(f ? h(Y, I + ee - eu - ea) : Y, I, f ? d(F, I + et - eu) : F);
                                ((k[w] = el), (D[w] = el - I));
                            }
                            if (void 0 !== o && o) {
                                var es,
                                    ec,
                                    ef = "x" === w ? "top" : M,
                                    ed = "x" === w ? R : A,
                                    eh = k[_],
                                    ep = "y" === _ ? "height" : "width",
                                    ey = eh + m[ef],
                                    em = eh - m[ed],
                                    ev = -1 !== ["top", M].indexOf(v),
                                    eg = null != (ec = null == P ? void 0 : P[_]) ? ec : 0,
                                    eb = ev ? ey : eh - x[ep] - O[ep] - eg + T.altAxis,
                                    ew = ev ? eh + x[ep] + O[ep] - eg - T.altAxis : em,
                                    e_ =
                                        f && ev
                                            ? (es = ei(eb, eh, ew)) > ew
                                                ? ew
                                                : es
                                            : ei(f ? eb : ey, eh, f ? ew : em);
                                ((k[_] = e_), (D[_] = e_ - eh));
                            }
                            t.modifiersData[r] = D;
                        }
                    },
                    requiresIfExists: ["offset"],
                },
                {
                    name: "arrow",
                    enabled: !0,
                    phase: "main",
                    fn: function (e) {
                        var t,
                            n = e.state,
                            r = e.name,
                            a = e.options,
                            o = n.elements.arrow,
                            i = n.modifiersData.popperOffsets,
                            u = B(n.placement),
                            l = Z(u),
                            s = [M, A].indexOf(u) >= 0 ? "height" : "width";
                        if (o && i) {
                            var c,
                                f =
                                    ((c = a.padding),
                                    er(
                                        "number" !=
                                            typeof (c =
                                                "function" == typeof c
                                                    ? c(Object.assign({}, n.rects, { placement: n.placement }))
                                                    : c)
                                            ? c
                                            : ea(c, D),
                                    )),
                                d = S(o),
                                h = "y" === l ? "top" : M,
                                p = "y" === l ? R : A,
                                y = n.rects.reference[s] + n.rects.reference[l] - i[l] - n.rects.popper[s],
                                m = i[l] - n.rects.reference[l],
                                v = C(o),
                                g = v ? ("y" === l ? v.clientHeight || 0 : v.clientWidth || 0) : 0,
                                b = f[h],
                                w = g - d[s] - f[p],
                                _ = g / 2 - d[s] / 2 + (y / 2 - m / 2),
                                k = ei(b, _, w);
                            n.modifiersData[r] = (((t = {})[l] = k), (t.centerOffset = k - _), t);
                        }
                    },
                    effect: function (e) {
                        var t = e.state,
                            n = e.options.element,
                            r = void 0 === n ? "[data-popper-arrow]" : n;
                        null == r ||
                            (("string" != typeof r || (r = t.elements.popper.querySelector(r))) &&
                                J(t.elements.popper, r) &&
                                (t.elements.arrow = r));
                    },
                    requires: ["popperOffsets"],
                    requiresIfExists: ["preventOverflow"],
                },
                {
                    name: "hide",
                    enabled: !0,
                    phase: "main",
                    requiresIfExists: ["preventOverflow"],
                    fn: function (e) {
                        var t = e.state,
                            n = e.name,
                            r = t.rects.reference,
                            a = t.rects.popper,
                            o = t.modifiersData.preventOverflow,
                            i = eo(t, { elementContext: "reference" }),
                            u = eo(t, { altBoundary: !0 }),
                            l = eu(i, r),
                            s = eu(u, a, o),
                            c = el(l),
                            f = el(s);
                        ((t.modifiersData[n] = {
                            referenceClippingOffsets: l,
                            popperEscapeOffsets: s,
                            isReferenceHidden: c,
                            hasPopperEscaped: f,
                        }),
                            (t.attributes.popper = Object.assign({}, t.attributes.popper, {
                                "data-popper-reference-hidden": c,
                                "data-popper-escaped": f,
                            })));
                    },
                },
            ],
        }).defaultModifiers)
            ? []
            : l),
    (f = void 0 === (c = u.defaultOptions) ? Y : c),
    function (e, t, n) {
        void 0 === n && (n = f);
        var i,
            u,
            l = {
                placement: "bottom",
                orderedModifiers: [],
                options: Object.assign({}, Y, f),
                modifiersData: {},
                elements: { reference: e, popper: t },
                attributes: {},
                styles: {},
            },
            c = [],
            d = !1,
            h = {
                state: l,
                setOptions: function (n) {
                    var r,
                        o,
                        i,
                        u,
                        d,
                        p,
                        m = "function" == typeof n ? n(l.options) : n;
                    (y(),
                        (l.options = Object.assign({}, f, l.options, m)),
                        (l.scrollParents = {
                            reference: a(e) ? E(e) : e.contextElement ? E(e.contextElement) : [],
                            popper: E(t),
                        }));
                    var v =
                        ((o = Object.keys(
                            (r = [].concat(s, l.options.modifiers).reduce(function (e, t) {
                                var n = e[t.name];
                                return (
                                    (e[t.name] = n
                                        ? Object.assign({}, n, t, {
                                              options: Object.assign({}, n.options, t.options),
                                              data: Object.assign({}, n.data, t.data),
                                          })
                                        : t),
                                    e
                                );
                            }, {})),
                        ).map(function (e) {
                            return r[e];
                        })),
                        (i = new Map()),
                        (u = new Set()),
                        (d = []),
                        o.forEach(function (e) {
                            i.set(e.name, e);
                        }),
                        o.forEach(function (e) {
                            u.has(e.name) ||
                                (function e(t) {
                                    (u.add(t.name),
                                        [].concat(t.requires || [], t.requiresIfExists || []).forEach(function (t) {
                                            if (!u.has(t)) {
                                                var n = i.get(t);
                                                n && e(n);
                                            }
                                        }),
                                        d.push(t));
                                })(e);
                        }),
                        (p = d),
                        I.reduce(function (e, t) {
                            return e.concat(
                                p.filter(function (e) {
                                    return e.phase === t;
                                }),
                            );
                        }, []));
                    return (
                        (l.orderedModifiers = v.filter(function (e) {
                            return e.enabled;
                        })),
                        l.orderedModifiers.forEach(function (e) {
                            var t = e.name,
                                n = e.options,
                                r = e.effect;
                            if ("function" == typeof r) {
                                var a = r({ state: l, name: t, instance: h, options: void 0 === n ? {} : n });
                                c.push(a || function () {});
                            }
                        }),
                        h.update()
                    );
                },
                forceUpdate: function () {
                    if (!d) {
                        var e = l.elements,
                            t = e.reference,
                            n = e.popper;
                        if (F(t, n)) {
                            ((l.rects = {
                                reference:
                                    ((a = C(n)),
                                    (i = "fixed" === l.options.strategy),
                                    (u = o(a)),
                                    (y =
                                        o(a) &&
                                        ((c = p((s = a.getBoundingClientRect()).width) / a.offsetWidth || 1),
                                        (f = p(s.height) / a.offsetHeight || 1),
                                        1 !== c || 1 !== f)),
                                    (m = w(a)),
                                    (k = v(t, y, i)),
                                    (O = { scrollLeft: 0, scrollTop: 0 }),
                                    (E = { x: 0, y: 0 }),
                                    (u || (!u && !i)) &&
                                        (("body" !== b(a) || x(m)) &&
                                            (O = (function (e) {
                                                return e !== r(e) && o(e)
                                                    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
                                                    : g(e);
                                            })(a)),
                                        o(a)
                                            ? ((E = v(a, !0)), (E.x += a.clientLeft), (E.y += a.clientTop))
                                            : m && (E.x = _(m))),
                                    {
                                        x: k.left + O.scrollLeft - E.x,
                                        y: k.top + O.scrollTop - E.y,
                                        width: k.width,
                                        height: k.height,
                                    }),
                                popper: S(n),
                            }),
                                (l.reset = !1),
                                (l.placement = l.options.placement),
                                l.orderedModifiers.forEach(function (e) {
                                    return (l.modifiersData[e.name] = Object.assign({}, e.data));
                                }));
                            for (var a, i, u, s, c, f, y, m, k, O, E, T = 0; T < l.orderedModifiers.length; T++) {
                                if (!0 === l.reset) {
                                    ((l.reset = !1), (T = -1));
                                    continue;
                                }
                                var R = l.orderedModifiers[T],
                                    A = R.fn,
                                    M = R.options,
                                    P = void 0 === M ? {} : M,
                                    D = R.name;
                                "function" == typeof A && (l = A({ state: l, options: P, name: D, instance: h }) || l);
                            }
                        }
                    }
                },
                update:
                    ((i = function () {
                        return new Promise(function (e) {
                            (h.forceUpdate(), e(l));
                        });
                    }),
                    function () {
                        return (
                            u ||
                                (u = new Promise(function (e) {
                                    Promise.resolve().then(function () {
                                        ((u = void 0), e(i()));
                                    });
                                })),
                            u
                        );
                    }),
                destroy: function () {
                    (y(), (d = !0));
                },
            };
        if (!F(e, t)) return h;
        function y() {
            (c.forEach(function (e) {
                return e();
            }),
                (c = []));
        }
        return (
            h.setOptions(n).then(function (e) {
                !d && n.onFirstUpdate && n.onFirstUpdate(e);
            }),
            h
        );
    });
