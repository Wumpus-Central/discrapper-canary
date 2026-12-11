function r(e) {
    if (null == e) return window;
    if ("[object Window]" !== e.toString()) {
        var t = e.ownerDocument;
        return (t && t.defaultView) || window;
    }
    return e;
}
function i(e) {
    var t = r(e).Element;
    return e instanceof t || e instanceof Element;
}
function a(e) {
    var t = r(e).HTMLElement;
    return e instanceof t || e instanceof HTMLElement;
}
function o(e) {
    if ("u" < typeof ShadowRoot) return !1;
    var t = r(e).ShadowRoot;
    return e instanceof t || e instanceof ShadowRoot;
}
n.d(t, { n: () => el });
var u,
    s,
    l,
    c,
    f,
    d = Math.max,
    h = Math.min,
    p = Math.round;
function m() {
    var e = navigator.userAgentData;
    return null != e && e.brands && Array.isArray(e.brands)
        ? e.brands
              .map(function (e) {
                  return e.brand + "/" + e.version;
              })
              .join(" ")
        : navigator.userAgent;
}
function y() {
    return !/^((?!chrome|android).)*safari/i.test(m());
}
function v(e, t, n) {
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    var o = e.getBoundingClientRect(),
        u = 1,
        s = 1;
    t &&
        a(e) &&
        ((u = (e.offsetWidth > 0 && p(o.width) / e.offsetWidth) || 1),
        (s = (e.offsetHeight > 0 && p(o.height) / e.offsetHeight) || 1));
    var l = (i(e) ? r(e) : window).visualViewport,
        c = !y() && n,
        f = (o.left + (c && l ? l.offsetLeft : 0)) / u,
        d = (o.top + (c && l ? l.offsetTop : 0)) / s,
        h = o.width / u,
        m = o.height / s;
    return { width: h, height: m, top: d, right: f + h, bottom: d + m, left: f, x: f, y: d };
}
function g(e) {
    var t = r(e);
    return { scrollLeft: t.pageXOffset, scrollTop: t.pageYOffset };
}
function b(e) {
    return e ? (e.nodeName || "").toLowerCase() : null;
}
function _(e) {
    return ((i(e) ? e.ownerDocument : e.document) || window.document).documentElement;
}
function w(e) {
    return v(_(e)).left + g(e).scrollLeft;
}
function k(e) {
    return r(e).getComputedStyle(e);
}
function x(e) {
    var t = k(e),
        n = t.overflow,
        r = t.overflowX,
        i = t.overflowY;
    return /auto|scroll|overlay|hidden/.test(n + i + r);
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
    return "html" === b(e) ? e : e.assignedSlot || e.parentNode || (o(e) ? e.host : null) || _(e);
}
function E(e, t) {
    void 0 === t && (t = []);
    var n,
        i = (function e(t) {
            return ["html", "body", "#document"].indexOf(b(t)) >= 0 ? t.ownerDocument.body : a(t) && x(t) ? t : e(O(t));
        })(e),
        o = i === (null == (n = e.ownerDocument) ? void 0 : n.body),
        u = r(i),
        s = o ? [u].concat(u.visualViewport || [], x(i) ? i : []) : i,
        l = t.concat(s);
    return o ? l : l.concat(E(O(s)));
}
function T(e) {
    return a(e) && "fixed" !== k(e).position ? e.offsetParent : null;
}
function A(e) {
    for (var t = r(e), n = T(e); n && ["table", "td", "th"].indexOf(b(n)) >= 0 && "static" === k(n).position;) n = T(n);
    return n && ("html" === b(n) || ("body" === b(n) && "static" === k(n).position))
        ? t
        : n ||
              (function (e) {
                  var t = /firefox/i.test(m());
                  if (/Trident/i.test(m()) && a(e) && "fixed" === k(e).position) return null;
                  var n = O(e);
                  for (o(n) && (n = n.host); a(n) && 0 > ["html", "body"].indexOf(b(n));) {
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
var P = "bottom",
    C = "right",
    R = "left",
    j = "auto",
    D = ["top", P, C, R],
    M = "start",
    z = "viewport",
    N = "popper",
    L = D.reduce(function (e, t) {
        return e.concat([t + "-" + M, t + "-end"]);
    }, []),
    I = [].concat(D, [j]).reduce(function (e, t) {
        return e.concat([t, t + "-" + M, t + "-end"]);
    }, []),
    U = ["beforeRead", "read", "afterRead", "beforeMain", "main", "afterMain", "beforeWrite", "write", "afterWrite"],
    F = { placement: "bottom", modifiers: [], strategy: "absolute" };
function Y() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return !t.some(function (e) {
        return !(e && "function" == typeof e.getBoundingClientRect);
    });
}
var $ = { passive: !0 };
function Z(e) {
    return e.split("-")[0];
}
function W(e) {
    return e.split("-")[1];
}
function B(e) {
    return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function H(e) {
    var t,
        n = e.reference,
        r = e.element,
        i = e.placement,
        a = i ? Z(i) : null,
        o = i ? W(i) : null,
        u = n.x + n.width / 2 - r.width / 2,
        s = n.y + n.height / 2 - r.height / 2;
    switch (a) {
        case "top":
            t = { x: u, y: n.y - r.height };
            break;
        case P:
            t = { x: u, y: n.y + n.height };
            break;
        case C:
            t = { x: n.x + n.width, y: s };
            break;
        case R:
            t = { x: n.x - r.width, y: s };
            break;
        default:
            t = { x: n.x, y: n.y };
    }
    var l = a ? B(a) : null;
    if (null != l) {
        var c = "y" === l ? "height" : "width";
        switch (o) {
            case M:
                t[l] = t[l] - (n[c] / 2 - r[c] / 2);
                break;
            case "end":
                t[l] = t[l] + (n[c] / 2 - r[c] / 2);
        }
    }
    return t;
}
var q = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
function V(e) {
    var t,
        n,
        i,
        a,
        o,
        u,
        s,
        l = e.popper,
        c = e.popperRect,
        f = e.placement,
        d = e.variation,
        h = e.offsets,
        m = e.position,
        y = e.gpuAcceleration,
        v = e.adaptive,
        g = e.roundOffsets,
        b = e.isFixed,
        w = h.x,
        x = void 0 === w ? 0 : w,
        S = h.y,
        O = void 0 === S ? 0 : S,
        E = "function" == typeof g ? g({ x: x, y: O }) : { x: x, y: O };
    ((x = E.x), (O = E.y));
    var T = h.hasOwnProperty("x"),
        j = h.hasOwnProperty("y"),
        D = R,
        M = "top",
        z = window;
    if (v) {
        var N = A(l),
            L = "clientHeight",
            I = "clientWidth";
        (N === r(l) &&
            "static" !== k((N = _(l))).position &&
            "absolute" === m &&
            ((L = "scrollHeight"), (I = "scrollWidth")),
            ("top" === f || ((f === R || f === C) && "end" === d)) &&
                ((M = P),
                (O -= (b && N === z && z.visualViewport ? z.visualViewport.height : N[L]) - c.height),
                (O *= y ? 1 : -1)),
            (f === R || (("top" === f || f === P) && "end" === d)) &&
                ((D = C),
                (x -= (b && N === z && z.visualViewport ? z.visualViewport.width : N[I]) - c.width),
                (x *= y ? 1 : -1)));
    }
    var U = Object.assign({ position: m }, v && q),
        F =
            !0 === g
                ? ((t = { x: x, y: O }),
                  (n = r(l)),
                  (i = t.x),
                  (a = t.y),
                  { x: p(i * (o = n.devicePixelRatio || 1)) / o || 0, y: p(a * o) / o || 0 })
                : { x: x, y: O };
    return ((x = F.x), (O = F.y), y)
        ? Object.assign(
              {},
              U,
              (((s = {})[M] = j ? "0" : ""),
              (s[D] = T ? "0" : ""),
              (s.transform =
                  1 >= (z.devicePixelRatio || 1)
                      ? "translate(" + x + "px, " + O + "px)"
                      : "translate3d(" + x + "px, " + O + "px, 0)"),
              s),
          )
        : Object.assign({}, U, (((u = {})[M] = j ? O + "px" : ""), (u[D] = T ? x + "px" : ""), (u.transform = ""), u));
}
var G = { left: "right", right: "left", bottom: "top", top: "bottom" };
function X(e) {
    return e.replace(/left|right|bottom|top/g, function (e) {
        return G[e];
    });
}
var K = { start: "end", end: "start" };
function Q(e) {
    return e.replace(/start|end/g, function (e) {
        return K[e];
    });
}
function J(e, t) {
    var n = t.getRootNode && t.getRootNode();
    if (e.contains(t)) return !0;
    if (n && o(n)) {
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
    var a, o, u, s, l, c, f, h, p, m;
    return t === z
        ? ee(
              (function (e, t) {
                  var n = r(e),
                      i = _(e),
                      a = n.visualViewport,
                      o = i.clientWidth,
                      u = i.clientHeight,
                      s = 0,
                      l = 0;
                  if (a) {
                      ((o = a.width), (u = a.height));
                      var c = y();
                      (c || (!c && "fixed" === t)) && ((s = a.offsetLeft), (l = a.offsetTop));
                  }
                  return { width: o, height: u, x: s + w(e), y: l };
              })(e, n),
          )
        : i(t)
          ? (((a = v(t, !1, "fixed" === n)).top = a.top + t.clientTop),
            (a.left = a.left + t.clientLeft),
            (a.bottom = a.top + t.clientHeight),
            (a.right = a.left + t.clientWidth),
            (a.width = t.clientWidth),
            (a.height = t.clientHeight),
            (a.x = a.left),
            (a.y = a.top),
            a)
          : ee(
                ((o = _(e)),
                (s = _(o)),
                (l = g(o)),
                (c = null == (u = o.ownerDocument) ? void 0 : u.body),
                (f = d(s.scrollWidth, s.clientWidth, c ? c.scrollWidth : 0, c ? c.clientWidth : 0)),
                (h = d(s.scrollHeight, s.clientHeight, c ? c.scrollHeight : 0, c ? c.clientHeight : 0)),
                (p = -l.scrollLeft + w(o)),
                (m = -l.scrollTop),
                "rtl" === k(c || s).direction && (p += d(s.clientWidth, c ? c.clientWidth : 0) - f),
                { width: f, height: h, x: p, y: m }),
            );
}
function en() {
    return { top: 0, right: 0, bottom: 0, left: 0 };
}
function er(e) {
    return Object.assign({}, en(), e);
}
function ei(e, t) {
    return t.reduce(function (t, n) {
        return ((t[n] = e), t);
    }, {});
}
function ea(e, t) {
    void 0 === t && (t = {});
    var n,
        r,
        o,
        u,
        s,
        l,
        c,
        f,
        p = t,
        m = p.placement,
        y = void 0 === m ? e.placement : m,
        g = p.strategy,
        w = void 0 === g ? e.strategy : g,
        x = p.boundary,
        S = p.rootBoundary,
        T = p.elementContext,
        R = void 0 === T ? N : T,
        j = p.altBoundary,
        M = p.padding,
        L = void 0 === M ? 0 : M,
        I = er("number" != typeof L ? L : ei(L, D)),
        U = e.rects.popper,
        F = e.elements[void 0 !== j && j ? (R === N ? "reference" : N) : R],
        Y =
            ((n = i(F) ? F : F.contextElement || _(e.elements.popper)),
            (r = void 0 === x ? "clippingParents" : x),
            (o = void 0 === S ? z : S),
            (c = (l = [].concat(
                "clippingParents" === r
                    ? ((u = E(O(n))),
                      !i((s = ["absolute", "fixed"].indexOf(k(n).position) >= 0 && a(n) ? A(n) : n))
                          ? []
                          : u.filter(function (e) {
                                return i(e) && J(e, s) && "body" !== b(e);
                            }))
                    : [].concat(r),
                [o],
            ))[0]),
            ((f = l.reduce(
                function (e, t) {
                    var r = et(n, t, w);
                    return (
                        (e.top = d(r.top, e.top)),
                        (e.right = h(r.right, e.right)),
                        (e.bottom = h(r.bottom, e.bottom)),
                        (e.left = d(r.left, e.left)),
                        e
                    );
                },
                et(n, c, w),
            )).width = f.right - f.left),
            (f.height = f.bottom - f.top),
            (f.x = f.left),
            (f.y = f.top),
            f),
        $ = v(e.elements.reference),
        Z = H({ reference: $, element: U, strategy: "absolute", placement: y }),
        W = ee(Object.assign({}, U, Z)),
        B = R === N ? W : $,
        q = {
            top: Y.top - B.top + I.top,
            bottom: B.bottom - Y.bottom + I.bottom,
            left: Y.left - B.left + I.left,
            right: B.right - Y.right + I.right,
        },
        V = e.modifiersData.offset;
    if (R === N && V) {
        var G = V[y];
        Object.keys(q).forEach(function (e) {
            var t = [C, P].indexOf(e) >= 0 ? 1 : -1,
                n = ["top", P].indexOf(e) >= 0 ? "y" : "x";
            q[e] += G[n] * t;
        });
    }
    return q;
}
function eo(e, t, n) {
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
function es(e) {
    return ["top", C, P, R].some(function (t) {
        return e[t] >= 0;
    });
}
var el =
    ((l =
        void 0 ===
        (s = (u = {
            defaultModifiers: [
                {
                    name: "eventListeners",
                    enabled: !0,
                    phase: "write",
                    fn: function () {},
                    effect: function (e) {
                        var t = e.state,
                            n = e.instance,
                            i = e.options,
                            a = i.scroll,
                            o = void 0 === a || a,
                            u = i.resize,
                            s = void 0 === u || u,
                            l = r(t.elements.popper),
                            c = [].concat(t.scrollParents.reference, t.scrollParents.popper);
                        return (
                            o &&
                                c.forEach(function (e) {
                                    e.addEventListener("scroll", n.update, $);
                                }),
                            s && l.addEventListener("resize", n.update, $),
                            function () {
                                (o &&
                                    c.forEach(function (e) {
                                        e.removeEventListener("scroll", n.update, $);
                                    }),
                                    s && l.removeEventListener("resize", n.update, $));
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
                        t.modifiersData[n] = H({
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
                            i = n.adaptive,
                            a = n.roundOffsets,
                            o = void 0 === a || a,
                            u = {
                                placement: Z(t.placement),
                                variation: W(t.placement),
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
                                        adaptive: void 0 === i || i,
                                        roundOffsets: o,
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
                                            roundOffsets: o,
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
                                i = t.elements[e];
                            a(i) &&
                                b(i) &&
                                (Object.assign(i.style, n),
                                Object.keys(r).forEach(function (e) {
                                    var t = r[e];
                                    !1 === t ? i.removeAttribute(e) : i.setAttribute(e, !0 === t ? "" : t);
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
                                        i = t.attributes[e] || {},
                                        o = Object.keys(t.styles.hasOwnProperty(e) ? t.styles[e] : n[e]).reduce(
                                            function (e, t) {
                                                return ((e[t] = ""), e);
                                            },
                                            {},
                                        );
                                    a(r) &&
                                        b(r) &&
                                        (Object.assign(r.style, o),
                                        Object.keys(i).forEach(function (e) {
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
                            i = n.offset,
                            a = void 0 === i ? [0, 0] : i,
                            o = I.reduce(function (e, n) {
                                var r, i, o, u, s, l;
                                return (
                                    (e[n] =
                                        ((r = t.rects),
                                        (o = [R, "top"].indexOf((i = Z(n))) >= 0 ? -1 : 1),
                                        (s = (u =
                                            "function" == typeof a ? a(Object.assign({}, r, { placement: n })) : a)[0]),
                                        (l = u[1]),
                                        (s = s || 0),
                                        (l = (l || 0) * o),
                                        [R, C].indexOf(i) >= 0 ? { x: l, y: s } : { x: s, y: l })),
                                    e
                                );
                            }, {}),
                            u = o[t.placement],
                            s = u.x,
                            l = u.y;
                        (null != t.modifiersData.popperOffsets &&
                            ((t.modifiersData.popperOffsets.x += s), (t.modifiersData.popperOffsets.y += l)),
                            (t.modifiersData[r] = o));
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
                                var i = n.mainAxis,
                                    a = void 0 === i || i,
                                    o = n.altAxis,
                                    u = void 0 === o || o,
                                    s = n.fallbackPlacements,
                                    l = n.padding,
                                    c = n.boundary,
                                    f = n.rootBoundary,
                                    d = n.altBoundary,
                                    h = n.flipVariations,
                                    p = void 0 === h || h,
                                    m = n.allowedAutoPlacements,
                                    y = t.options.placement,
                                    v = Z(y) === y,
                                    g =
                                        s ||
                                        (v || !p
                                            ? [X(y)]
                                            : (function (e) {
                                                  if (Z(e) === j) return [];
                                                  var t = X(e);
                                                  return [Q(e), t, Q(t)];
                                              })(y)),
                                    b = [y].concat(g).reduce(function (e, n) {
                                        var r, i, a, o, u, s, d, h, y, v, g, b;
                                        return e.concat(
                                            Z(n) === j
                                                ? ((i = (r = {
                                                      placement: n,
                                                      boundary: c,
                                                      rootBoundary: f,
                                                      padding: l,
                                                      flipVariations: p,
                                                      allowedAutoPlacements: m,
                                                  }).placement),
                                                  (a = r.boundary),
                                                  (o = r.rootBoundary),
                                                  (u = r.padding),
                                                  (s = r.flipVariations),
                                                  (h = void 0 === (d = r.allowedAutoPlacements) ? I : d),
                                                  0 ===
                                                      (g = (v = (y = W(i))
                                                          ? s
                                                              ? L
                                                              : L.filter(function (e) {
                                                                    return W(e) === y;
                                                                })
                                                          : D).filter(function (e) {
                                                          return h.indexOf(e) >= 0;
                                                      })).length && (g = v),
                                                  Object.keys(
                                                      (b = g.reduce(function (e, n) {
                                                          return (
                                                              (e[n] = ea(t, {
                                                                  placement: n,
                                                                  boundary: a,
                                                                  rootBoundary: o,
                                                                  padding: u,
                                                              })[Z(n)]),
                                                              e
                                                          );
                                                      }, {})),
                                                  ).sort(function (e, t) {
                                                      return b[e] - b[t];
                                                  }))
                                                : n,
                                        );
                                    }, []),
                                    _ = t.rects.reference,
                                    w = t.rects.popper,
                                    k = new Map(),
                                    x = !0,
                                    S = b[0],
                                    O = 0;
                                O < b.length;
                                O++
                            ) {
                                var E = b[O],
                                    T = Z(E),
                                    A = W(E) === M,
                                    z = ["top", P].indexOf(T) >= 0,
                                    N = z ? "width" : "height",
                                    U = ea(t, {
                                        placement: E,
                                        boundary: c,
                                        rootBoundary: f,
                                        altBoundary: d,
                                        padding: l,
                                    }),
                                    F = z ? (A ? C : R) : A ? P : "top";
                                _[N] > w[N] && (F = X(F));
                                var Y = X(F),
                                    $ = [];
                                if (
                                    (a && $.push(U[T] <= 0),
                                    u && $.push(U[F] <= 0, U[Y] <= 0),
                                    $.every(function (e) {
                                        return e;
                                    }))
                                ) {
                                    ((S = E), (x = !1));
                                    break;
                                }
                                k.set(E, $);
                            }
                            if (x)
                                for (
                                    var B = p ? 3 : 1,
                                        H = function (e) {
                                            var t = b.find(function (t) {
                                                var n = k.get(t);
                                                if (n)
                                                    return n.slice(0, e).every(function (e) {
                                                        return e;
                                                    });
                                            });
                                            if (t) return ((S = t), "break");
                                        },
                                        q = B;
                                    q > 0 && "break" !== H(q);
                                    q--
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
                            i = n.mainAxis,
                            a = n.altAxis,
                            o = n.boundary,
                            u = n.rootBoundary,
                            s = n.altBoundary,
                            l = n.padding,
                            c = n.tether,
                            f = void 0 === c || c,
                            p = n.tetherOffset,
                            m = void 0 === p ? 0 : p,
                            y = ea(t, { boundary: o, rootBoundary: u, padding: l, altBoundary: s }),
                            v = Z(t.placement),
                            g = W(t.placement),
                            b = !g,
                            _ = B(v),
                            w = "x" === _ ? "y" : "x",
                            k = t.modifiersData.popperOffsets,
                            x = t.rects.reference,
                            O = t.rects.popper,
                            E = "function" == typeof m ? m(Object.assign({}, t.rects, { placement: t.placement })) : m,
                            T =
                                "number" == typeof E
                                    ? { mainAxis: E, altAxis: E }
                                    : Object.assign({ mainAxis: 0, altAxis: 0 }, E),
                            j = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null,
                            D = { x: 0, y: 0 };
                        if (k) {
                            if (void 0 === i || i) {
                                var z,
                                    N = "y" === _ ? "top" : R,
                                    L = "y" === _ ? P : C,
                                    I = "y" === _ ? "height" : "width",
                                    U = k[_],
                                    F = U + y[N],
                                    Y = U - y[L],
                                    $ = f ? -O[I] / 2 : 0,
                                    H = g === M ? x[I] : O[I],
                                    q = g === M ? -O[I] : -x[I],
                                    V = t.elements.arrow,
                                    G = f && V ? S(V) : { width: 0, height: 0 },
                                    X = t.modifiersData["arrow#persistent"]
                                        ? t.modifiersData["arrow#persistent"].padding
                                        : en(),
                                    K = X[N],
                                    Q = X[L],
                                    J = eo(0, x[I], G[I]),
                                    ee = b ? x[I] / 2 - $ - J - K - T.mainAxis : H - J - K - T.mainAxis,
                                    et = b ? -x[I] / 2 + $ + J + Q + T.mainAxis : q + J + Q + T.mainAxis,
                                    er = t.elements.arrow && A(t.elements.arrow),
                                    ei = er ? ("y" === _ ? er.clientTop || 0 : er.clientLeft || 0) : 0,
                                    eu = null != (z = null == j ? void 0 : j[_]) ? z : 0,
                                    es = eo(f ? h(F, U + ee - eu - ei) : F, U, f ? d(Y, U + et - eu) : Y);
                                ((k[_] = es), (D[_] = es - U));
                            }
                            if (void 0 !== a && a) {
                                var el,
                                    ec,
                                    ef = "x" === _ ? "top" : R,
                                    ed = "x" === _ ? P : C,
                                    eh = k[w],
                                    ep = "y" === w ? "height" : "width",
                                    em = eh + y[ef],
                                    ey = eh - y[ed],
                                    ev = -1 !== ["top", R].indexOf(v),
                                    eg = null != (ec = null == j ? void 0 : j[w]) ? ec : 0,
                                    eb = ev ? em : eh - x[ep] - O[ep] - eg + T.altAxis,
                                    e_ = ev ? eh + x[ep] + O[ep] - eg - T.altAxis : ey,
                                    ew =
                                        f && ev
                                            ? (el = eo(eb, eh, e_)) > e_
                                                ? e_
                                                : el
                                            : eo(f ? eb : em, eh, f ? e_ : ey);
                                ((k[w] = ew), (D[w] = ew - eh));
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
                            i = e.options,
                            a = n.elements.arrow,
                            o = n.modifiersData.popperOffsets,
                            u = Z(n.placement),
                            s = B(u),
                            l = [R, C].indexOf(u) >= 0 ? "height" : "width";
                        if (a && o) {
                            var c,
                                f =
                                    ((c = i.padding),
                                    er(
                                        "number" !=
                                            typeof (c =
                                                "function" == typeof c
                                                    ? c(Object.assign({}, n.rects, { placement: n.placement }))
                                                    : c)
                                            ? c
                                            : ei(c, D),
                                    )),
                                d = S(a),
                                h = "y" === s ? "top" : R,
                                p = "y" === s ? P : C,
                                m = n.rects.reference[l] + n.rects.reference[s] - o[s] - n.rects.popper[l],
                                y = o[s] - n.rects.reference[s],
                                v = A(a),
                                g = v ? ("y" === s ? v.clientHeight || 0 : v.clientWidth || 0) : 0,
                                b = f[h],
                                _ = g - d[l] - f[p],
                                w = g / 2 - d[l] / 2 + (m / 2 - y / 2),
                                k = eo(b, w, _);
                            n.modifiersData[r] = (((t = {})[s] = k), (t.centerOffset = k - w), t);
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
                            i = t.rects.popper,
                            a = t.modifiersData.preventOverflow,
                            o = ea(t, { elementContext: "reference" }),
                            u = ea(t, { altBoundary: !0 }),
                            s = eu(o, r),
                            l = eu(u, i, a),
                            c = es(s),
                            f = es(l);
                        ((t.modifiersData[n] = {
                            referenceClippingOffsets: s,
                            popperEscapeOffsets: l,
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
            : s),
    (f = void 0 === (c = u.defaultOptions) ? F : c),
    function (e, t, n) {
        void 0 === n && (n = f);
        var o,
            u,
            s = {
                placement: "bottom",
                orderedModifiers: [],
                options: Object.assign({}, F, f),
                modifiersData: {},
                elements: { reference: e, popper: t },
                attributes: {},
                styles: {},
            },
            c = [],
            d = !1,
            h = {
                state: s,
                setOptions: function (n) {
                    var r,
                        a,
                        o,
                        u,
                        d,
                        p,
                        y = "function" == typeof n ? n(s.options) : n;
                    (m(),
                        (s.options = Object.assign({}, f, s.options, y)),
                        (s.scrollParents = {
                            reference: i(e) ? E(e) : e.contextElement ? E(e.contextElement) : [],
                            popper: E(t),
                        }));
                    var v =
                        ((a = Object.keys(
                            (r = [].concat(l, s.options.modifiers).reduce(function (e, t) {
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
                        (o = new Map()),
                        (u = new Set()),
                        (d = []),
                        a.forEach(function (e) {
                            o.set(e.name, e);
                        }),
                        a.forEach(function (e) {
                            u.has(e.name) ||
                                (function e(t) {
                                    (u.add(t.name),
                                        [].concat(t.requires || [], t.requiresIfExists || []).forEach(function (t) {
                                            if (!u.has(t)) {
                                                var n = o.get(t);
                                                n && e(n);
                                            }
                                        }),
                                        d.push(t));
                                })(e);
                        }),
                        (p = d),
                        U.reduce(function (e, t) {
                            return e.concat(
                                p.filter(function (e) {
                                    return e.phase === t;
                                }),
                            );
                        }, []));
                    return (
                        (s.orderedModifiers = v.filter(function (e) {
                            return e.enabled;
                        })),
                        s.orderedModifiers.forEach(function (e) {
                            var t = e.name,
                                n = e.options,
                                r = e.effect;
                            if ("function" == typeof r) {
                                var i = r({ state: s, name: t, instance: h, options: void 0 === n ? {} : n });
                                c.push(i || function () {});
                            }
                        }),
                        h.update()
                    );
                },
                forceUpdate: function () {
                    if (!d) {
                        var e = s.elements,
                            t = e.reference,
                            n = e.popper;
                        if (Y(t, n)) {
                            ((s.rects = {
                                reference:
                                    ((i = A(n)),
                                    (o = "fixed" === s.options.strategy),
                                    (u = a(i)),
                                    (m =
                                        a(i) &&
                                        ((c = p((l = i.getBoundingClientRect()).width) / i.offsetWidth || 1),
                                        (f = p(l.height) / i.offsetHeight || 1),
                                        1 !== c || 1 !== f)),
                                    (y = _(i)),
                                    (k = v(t, m, o)),
                                    (O = { scrollLeft: 0, scrollTop: 0 }),
                                    (E = { x: 0, y: 0 }),
                                    (u || (!u && !o)) &&
                                        (("body" !== b(i) || x(y)) &&
                                            (O = (function (e) {
                                                return e !== r(e) && a(e)
                                                    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
                                                    : g(e);
                                            })(i)),
                                        a(i)
                                            ? ((E = v(i, !0)), (E.x += i.clientLeft), (E.y += i.clientTop))
                                            : y && (E.x = w(y))),
                                    {
                                        x: k.left + O.scrollLeft - E.x,
                                        y: k.top + O.scrollTop - E.y,
                                        width: k.width,
                                        height: k.height,
                                    }),
                                popper: S(n),
                            }),
                                (s.reset = !1),
                                (s.placement = s.options.placement),
                                s.orderedModifiers.forEach(function (e) {
                                    return (s.modifiersData[e.name] = Object.assign({}, e.data));
                                }));
                            for (var i, o, u, l, c, f, m, y, k, O, E, T = 0; T < s.orderedModifiers.length; T++) {
                                if (!0 === s.reset) {
                                    ((s.reset = !1), (T = -1));
                                    continue;
                                }
                                var P = s.orderedModifiers[T],
                                    C = P.fn,
                                    R = P.options,
                                    j = void 0 === R ? {} : R,
                                    D = P.name;
                                "function" == typeof C && (s = C({ state: s, options: j, name: D, instance: h }) || s);
                            }
                        }
                    }
                },
                update:
                    ((o = function () {
                        return new Promise(function (e) {
                            (h.forceUpdate(), e(s));
                        });
                    }),
                    function () {
                        return (
                            u ||
                                (u = new Promise(function (e) {
                                    Promise.resolve().then(function () {
                                        ((u = void 0), e(o()));
                                    });
                                })),
                            u
                        );
                    }),
                destroy: function () {
                    (m(), (d = !0));
                },
            };
        if (!Y(e, t)) return h;
        function m() {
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
