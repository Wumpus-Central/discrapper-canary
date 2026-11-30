n.d(t, {
    RK: () => X,
    ll: () => V,
    rD: () => en,
    UU: () => K,
    jD: () => ee,
    ER: () => et,
    cY: () => G,
    BN: () => Q,
    Ej: () => J,
});
let r = ["top", "right", "bottom", "left"],
    a = r.reduce((e, t) => e.concat(t, t + "-start", t + "-end"), []),
    o = Math.min,
    i = Math.max,
    u = Math.round,
    l = Math.floor,
    s = (e) => ({ x: e, y: e }),
    c = { left: "right", right: "left", bottom: "top", top: "bottom" },
    f = { start: "end", end: "start" };
function d(e, t) {
    return "function" == typeof e ? e(t) : e;
}
function h(e) {
    return e.split("-")[0];
}
function p(e) {
    return e.split("-")[1];
}
function y(e) {
    return "x" === e ? "y" : "x";
}
function m(e) {
    return "y" === e ? "height" : "width";
}
let v = new Set(["top", "bottom"]);
function g(e) {
    return v.has(h(e)) ? "y" : "x";
}
function b(e, t, n) {
    void 0 === n && (n = !1);
    let r = p(e),
        a = y(g(e)),
        o = m(a),
        i = "x" === a ? (r === (n ? "end" : "start") ? "right" : "left") : "start" === r ? "bottom" : "top";
    return (t.reference[o] > t.floating[o] && (i = O(i)), [i, O(i)]);
}
function w(e) {
    return e.replace(/start|end/g, (e) => f[e]);
}
let _ = ["left", "right"],
    k = ["right", "left"],
    x = ["top", "bottom"],
    S = ["bottom", "top"];
function O(e) {
    return e.replace(/left|right|bottom|top/g, (e) => c[e]);
}
function E(e) {
    let { x: t, y: n, width: r, height: a } = e;
    return { width: r, height: a, top: n, left: t, right: t + r, bottom: n + a, x: t, y: n };
}
function T(e, t, n) {
    let r,
        { reference: a, floating: o } = e,
        i = g(t),
        u = y(g(t)),
        l = m(u),
        s = h(t),
        c = "y" === i,
        f = a.x + a.width / 2 - o.width / 2,
        d = a.y + a.height / 2 - o.height / 2,
        v = a[l] / 2 - o[l] / 2;
    switch (s) {
        case "top":
            r = { x: f, y: a.y - o.height };
            break;
        case "bottom":
            r = { x: f, y: a.y + a.height };
            break;
        case "right":
            r = { x: a.x + a.width, y: d };
            break;
        case "left":
            r = { x: a.x - o.width, y: d };
            break;
        default:
            r = { x: a.x, y: a.y };
    }
    switch (p(t)) {
        case "start":
            r[u] -= v * (n && c ? -1 : 1);
            break;
        case "end":
            r[u] += v * (n && c ? -1 : 1);
    }
    return r;
}
async function C(e, t) {
    var n, r;
    void 0 === t && (t = {});
    let { x: a, y: o, platform: i, rects: u, elements: l, strategy: s } = e,
        {
            boundary: c = "clippingAncestors",
            rootBoundary: f = "viewport",
            elementContext: h = "floating",
            altBoundary: p = !1,
            padding: y = 0,
        } = d(t, e),
        m =
            "number" != typeof (r = y)
                ? { top: 0, right: 0, bottom: 0, left: 0, ...r }
                : { top: r, right: r, bottom: r, left: r },
        v = l[p ? ("floating" === h ? "reference" : "floating") : h],
        g = E(
            await i.getClippingRect({
                element:
                    null == (n = await (null == i.isElement ? void 0 : i.isElement(v))) || n
                        ? v
                        : v.contextElement ||
                          (await (null == i.getDocumentElement ? void 0 : i.getDocumentElement(l.floating))),
                boundary: c,
                rootBoundary: f,
                strategy: s,
            }),
        ),
        b = "floating" === h ? { x: a, y: o, width: u.floating.width, height: u.floating.height } : u.reference,
        w = await (null == i.getOffsetParent ? void 0 : i.getOffsetParent(l.floating)),
        _ = ((await (null == i.isElement ? void 0 : i.isElement(w))) &&
            (await (null == i.getScale ? void 0 : i.getScale(w)))) || { x: 1, y: 1 },
        k = E(
            i.convertOffsetParentRelativeRectToViewportRelativeRect
                ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
                      elements: l,
                      rect: b,
                      offsetParent: w,
                      strategy: s,
                  })
                : b,
        );
    return {
        top: (g.top - k.top + m.top) / _.y,
        bottom: (k.bottom - g.bottom + m.bottom) / _.y,
        left: (g.left - k.left + m.left) / _.x,
        right: (k.right - g.right + m.right) / _.x,
    };
}
function R(e, t) {
    return { top: e.top - t.height, right: e.right - t.width, bottom: e.bottom - t.height, left: e.left - t.width };
}
function A(e) {
    return r.some((t) => e[t] >= 0);
}
let M = new Set(["left", "top"]);
var P = n(84157);
function D(e) {
    let t = (0, P.L9)(e),
        n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0,
        a = (0, P.sb)(e),
        o = a ? e.offsetWidth : n,
        i = a ? e.offsetHeight : r,
        l = u(n) !== o || u(r) !== i;
    return (l && ((n = o), (r = i)), { width: n, height: r, $: l });
}
function j(e) {
    return (0, P.vq)(e) ? e : e.contextElement;
}
function N(e) {
    let t = j(e);
    if (!(0, P.sb)(t)) return s(1);
    let n = t.getBoundingClientRect(),
        { width: r, height: a, $: o } = D(t),
        i = (o ? u(n.width) : n.width) / r,
        l = (o ? u(n.height) : n.height) / a;
    return ((i && Number.isFinite(i)) || (i = 1), (l && Number.isFinite(l)) || (l = 1), { x: i, y: l });
}
let L = s(0);
function z(e) {
    let t = (0, P.zk)(e);
    return (0, P.Tc)() && t.visualViewport ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop } : L;
}
function U(e, t, n, r) {
    var a;
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    let o = e.getBoundingClientRect(),
        i = j(e),
        u = s(1);
    t && (r ? (0, P.vq)(r) && (u = N(r)) : (u = N(e)));
    let l = (void 0 === (a = n) && (a = !1), r && (!a || r === (0, P.zk)(i)) && a) ? z(i) : s(0),
        c = (o.left + l.x) / u.x,
        f = (o.top + l.y) / u.y,
        d = o.width / u.x,
        h = o.height / u.y;
    if (i) {
        let e = (0, P.zk)(i),
            t = r && (0, P.vq)(r) ? (0, P.zk)(r) : r,
            n = e,
            a = (0, P._m)(n);
        for (; a && r && t !== n;) {
            let e = N(a),
                t = a.getBoundingClientRect(),
                r = (0, P.L9)(a),
                o = t.left + (a.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                i = t.top + (a.clientTop + parseFloat(r.paddingTop)) * e.y;
            ((c *= e.x),
                (f *= e.y),
                (d *= e.x),
                (h *= e.y),
                (c += o),
                (f += i),
                (n = (0, P.zk)(a)),
                (a = (0, P._m)(n)));
        }
    }
    return E({ width: d, height: h, x: c, y: f });
}
function I(e, t) {
    let n = (0, P.CP)(e).scrollLeft;
    return t ? t.left + n : U((0, P.ep)(e)).left + n;
}
function Y(e, t) {
    let n = e.getBoundingClientRect();
    return { x: n.left + t.scrollLeft - I(e, n), y: n.top + t.scrollTop };
}
let F = new Set(["absolute", "fixed"]);
function W(e, t, n) {
    var r;
    let a;
    if ("viewport" === t)
        a = (function (e, t) {
            let n = (0, P.zk)(e),
                r = (0, P.ep)(e),
                a = n.visualViewport,
                o = r.clientWidth,
                i = r.clientHeight,
                u = 0,
                l = 0;
            if (a) {
                ((o = a.width), (i = a.height));
                let e = (0, P.Tc)();
                (!e || (e && "fixed" === t)) && ((u = a.offsetLeft), (l = a.offsetTop));
            }
            let s = I(r);
            if (s <= 0) {
                let e = r.ownerDocument,
                    t = e.body,
                    n = getComputedStyle(t),
                    a = ("CSS1Compat" === e.compatMode && parseFloat(n.marginLeft) + parseFloat(n.marginRight)) || 0,
                    i = Math.abs(r.clientWidth - t.clientWidth - a);
                i <= 25 && (o -= i);
            } else s <= 25 && (o += s);
            return { width: o, height: i, x: u, y: l };
        })(e, n);
    else if ("document" === t) {
        let t, n, o, u, l, s, c;
        ((r = (0, P.ep)(e)),
            (t = (0, P.ep)(r)),
            (n = (0, P.CP)(r)),
            (o = r.ownerDocument.body),
            (u = i(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth)),
            (l = i(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight)),
            (s = -n.scrollLeft + I(r)),
            (c = -n.scrollTop),
            "rtl" === (0, P.L9)(o).direction && (s += i(t.clientWidth, o.clientWidth) - u),
            (a = { width: u, height: l, x: s, y: c }));
    } else if ((0, P.vq)(t)) {
        let e, r, o, i, u, l;
        ((r = (e = U(t, !0, "fixed" === n)).top + t.clientTop),
            (o = e.left + t.clientLeft),
            (i = (0, P.sb)(t) ? N(t) : s(1)),
            (u = t.clientWidth * i.x),
            (l = t.clientHeight * i.y),
            (a = { width: u, height: l, x: o * i.x, y: r * i.y }));
    } else {
        let n = z(e);
        a = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
    }
    return E(a);
}
function B(e) {
    return "static" === (0, P.L9)(e).position;
}
function H(e, t) {
    if (!(0, P.sb)(e) || "fixed" === (0, P.L9)(e).position) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return ((0, P.ep)(e) === n && (n = n.ownerDocument.body), n);
}
function Z(e, t) {
    let n = (0, P.zk)(e);
    if ((0, P.Tf)(e)) return n;
    if (!(0, P.sb)(e)) {
        let t = (0, P.$4)(e);
        for (; t && !(0, P.eu)(t);) {
            if ((0, P.vq)(t) && !B(t)) return t;
            t = (0, P.$4)(t);
        }
        return n;
    }
    let r = H(e, t);
    for (; r && (0, P.Lv)(r) && B(r);) r = H(r, t);
    return r && (0, P.eu)(r) && B(r) && !(0, P.sQ)(r) ? n : r || (0, P.gJ)(e) || n;
}
let q = {
    convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
        let { elements: t, rect: n, offsetParent: r, strategy: a } = e,
            o = "fixed" === a,
            i = (0, P.ep)(r),
            u = !!t && (0, P.Tf)(t.floating);
        if (r === i || (u && o)) return n;
        let l = { scrollLeft: 0, scrollTop: 0 },
            c = s(1),
            f = s(0),
            d = (0, P.sb)(r);
        if ((d || (!d && !o)) && (("body" !== (0, P.mq)(r) || (0, P.ZU)(i)) && (l = (0, P.CP)(r)), (0, P.sb)(r))) {
            let e = U(r);
            ((c = N(r)), (f.x = e.x + r.clientLeft), (f.y = e.y + r.clientTop));
        }
        let h = !i || d || o ? s(0) : Y(i, l);
        return {
            width: n.width * c.x,
            height: n.height * c.y,
            x: n.x * c.x - l.scrollLeft * c.x + f.x + h.x,
            y: n.y * c.y - l.scrollTop * c.y + f.y + h.y,
        };
    },
    getDocumentElement: P.ep,
    getClippingRect: function (e) {
        let { element: t, boundary: n, rootBoundary: r, strategy: a } = e,
            u = [
                ...("clippingAncestors" === n
                    ? (0, P.Tf)(t)
                        ? []
                        : (function (e, t) {
                              let n = t.get(e);
                              if (n) return n;
                              let r = (0, P.v9)(e, [], !1).filter((e) => (0, P.vq)(e) && "body" !== (0, P.mq)(e)),
                                  a = null,
                                  o = "fixed" === (0, P.L9)(e).position,
                                  i = o ? (0, P.$4)(e) : e;
                              for (; (0, P.vq)(i) && !(0, P.eu)(i);) {
                                  let t = (0, P.L9)(i),
                                      n = (0, P.sQ)(i);
                                  (n || "fixed" !== t.position || (a = null),
                                      (
                                          o
                                              ? !n && !a
                                              : (!n && "static" === t.position && !!a && F.has(a.position)) ||
                                                ((0, P.ZU)(i) &&
                                                    !n &&
                                                    (function e(t, n) {
                                                        let r = (0, P.$4)(t);
                                                        return (
                                                            !(r === n || !(0, P.vq)(r) || (0, P.eu)(r)) &&
                                                            ("fixed" === (0, P.L9)(r).position || e(r, n))
                                                        );
                                                    })(e, i))
                                      )
                                          ? (r = r.filter((e) => e !== i))
                                          : (a = t),
                                      (i = (0, P.$4)(i)));
                              }
                              return (t.set(e, r), r);
                          })(t, this._c)
                    : [].concat(n)),
                r,
            ],
            l = u[0],
            s = u.reduce(
                (e, n) => {
                    let r = W(t, n, a);
                    return (
                        (e.top = i(r.top, e.top)),
                        (e.right = o(r.right, e.right)),
                        (e.bottom = o(r.bottom, e.bottom)),
                        (e.left = i(r.left, e.left)),
                        e
                    );
                },
                W(t, l, a),
            );
        return { width: s.right - s.left, height: s.bottom - s.top, x: s.left, y: s.top };
    },
    getOffsetParent: Z,
    getElementRects: async function (e) {
        let t = this.getOffsetParent || Z,
            n = this.getDimensions,
            r = await n(e.floating);
        return {
            reference: (function (e, t, n) {
                let r = (0, P.sb)(t),
                    a = (0, P.ep)(t),
                    o = "fixed" === n,
                    i = U(e, !0, o, t),
                    u = { scrollLeft: 0, scrollTop: 0 },
                    l = s(0);
                if (r || (!r && !o))
                    if ((("body" !== (0, P.mq)(t) || (0, P.ZU)(a)) && (u = (0, P.CP)(t)), r)) {
                        let e = U(t, !0, o, t);
                        ((l.x = e.x + t.clientLeft), (l.y = e.y + t.clientTop));
                    } else a && (l.x = I(a));
                o && !r && a && (l.x = I(a));
                let c = !a || r || o ? s(0) : Y(a, u);
                return {
                    x: i.left + u.scrollLeft - l.x - c.x,
                    y: i.top + u.scrollTop - l.y - c.y,
                    width: i.width,
                    height: i.height,
                };
            })(e.reference, await t(e.floating), e.strategy),
            floating: { x: 0, y: 0, width: r.width, height: r.height },
        };
    },
    getClientRects: function (e) {
        return Array.from(e.getClientRects());
    },
    getDimensions: function (e) {
        let { width: t, height: n } = D(e);
        return { width: t, height: n };
    },
    getScale: N,
    isElement: P.vq,
    isRTL: function (e) {
        return "rtl" === (0, P.L9)(e).direction;
    },
};
function $(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function V(e, t, n, r) {
    let a;
    void 0 === r && (r = {});
    let {
            ancestorScroll: u = !0,
            ancestorResize: s = !0,
            elementResize: c = "function" == typeof ResizeObserver,
            layoutShift: f = "function" == typeof IntersectionObserver,
            animationFrame: d = !1,
        } = r,
        h = j(e),
        p = u || s ? [...(h ? (0, P.v9)(h) : []), ...(0, P.v9)(t)] : [];
    p.forEach((e) => {
        (u && e.addEventListener("scroll", n, { passive: !0 }), s && e.addEventListener("resize", n));
    });
    let y =
            h && f
                ? (function (e, t) {
                      let n,
                          r = null,
                          a = (0, P.ep)(e);
                      function u() {
                          var e;
                          (clearTimeout(n), null == (e = r) || e.disconnect(), (r = null));
                      }
                      return (
                          !(function s(c, f) {
                              (void 0 === c && (c = !1), void 0 === f && (f = 1), u());
                              let d = e.getBoundingClientRect(),
                                  { left: h, top: p, width: y, height: m } = d;
                              if ((c || t(), !y || !m)) return;
                              let v = {
                                      rootMargin:
                                          -l(p) +
                                          "px " +
                                          -l(a.clientWidth - (h + y)) +
                                          "px " +
                                          -l(a.clientHeight - (p + m)) +
                                          "px " +
                                          -l(h) +
                                          "px",
                                      threshold: i(0, o(1, f)) || 1,
                                  },
                                  g = !0;
                              function b(t) {
                                  let r = t[0].intersectionRatio;
                                  if (r !== f) {
                                      if (!g) return s();
                                      r
                                          ? s(!1, r)
                                          : (n = setTimeout(() => {
                                                s(!1, 1e-7);
                                            }, 1e3));
                                  }
                                  (1 !== r || $(d, e.getBoundingClientRect()) || s(), (g = !1));
                              }
                              try {
                                  r = new IntersectionObserver(b, { ...v, root: a.ownerDocument });
                              } catch (e) {
                                  r = new IntersectionObserver(b, v);
                              }
                              r.observe(e);
                          })(!0),
                          u
                      );
                  })(h, n)
                : null,
        m = -1,
        v = null;
    c &&
        ((v = new ResizeObserver((e) => {
            let [r] = e;
            (r &&
                r.target === h &&
                v &&
                (v.unobserve(t),
                cancelAnimationFrame(m),
                (m = requestAnimationFrame(() => {
                    var e;
                    null == (e = v) || e.observe(t);
                }))),
                n());
        })),
        h && !d && v.observe(h),
        v.observe(t));
    let g = d ? U(e) : null;
    return (
        d &&
            (function t() {
                let r = U(e);
                (g && !$(g, r) && n(), (g = r), (a = requestAnimationFrame(t)));
            })(),
        n(),
        () => {
            var e;
            (p.forEach((e) => {
                (u && e.removeEventListener("scroll", n), s && e.removeEventListener("resize", n));
            }),
                null == y || y(),
                null == (e = v) || e.disconnect(),
                (v = null),
                d && cancelAnimationFrame(a));
        }
    );
}
let G = function (e) {
        return (
            void 0 === e && (e = 0),
            {
                name: "offset",
                options: e,
                async fn(t) {
                    var n, r;
                    let { x: a, y: o, placement: i, middlewareData: u } = t,
                        l = await (async function (e, t) {
                            let { placement: n, platform: r, elements: a } = e,
                                o = await (null == r.isRTL ? void 0 : r.isRTL(a.floating)),
                                i = h(n),
                                u = p(n),
                                l = "y" === g(n),
                                s = M.has(i) ? -1 : 1,
                                c = o && l ? -1 : 1,
                                f = d(t, e),
                                {
                                    mainAxis: y,
                                    crossAxis: m,
                                    alignmentAxis: v,
                                } = "number" == typeof f
                                    ? { mainAxis: f, crossAxis: 0, alignmentAxis: null }
                                    : {
                                          mainAxis: f.mainAxis || 0,
                                          crossAxis: f.crossAxis || 0,
                                          alignmentAxis: f.alignmentAxis,
                                      };
                            return (
                                u && "number" == typeof v && (m = "end" === u ? -1 * v : v),
                                l ? { x: m * c, y: y * s } : { x: y * s, y: m * c }
                            );
                        })(t, e);
                    return i === (null == (n = u.offset) ? void 0 : n.placement) &&
                        null != (r = u.arrow) &&
                        r.alignmentOffset
                        ? {}
                        : { x: a + l.x, y: o + l.y, data: { ...l, placement: i } };
                },
            }
        );
    },
    X = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "autoPlacement",
                options: e,
                async fn(t) {
                    var n, r, o, i;
                    let { rects: u, middlewareData: l, placement: s, platform: c, elements: f } = t,
                        {
                            crossAxis: y = !1,
                            alignment: m,
                            allowedPlacements: v = a,
                            autoAlignment: g = !0,
                            ..._
                        } = d(e, t),
                        k =
                            void 0 !== m || v === a
                                ? ((i = m || null)
                                      ? [...v.filter((e) => p(e) === i), ...v.filter((e) => p(e) !== i)]
                                      : v.filter((e) => h(e) === e)
                                  ).filter((e) => !i || p(e) === i || (!!g && w(e) !== e))
                                : v,
                        x = await C(t, _),
                        S = (null == (n = l.autoPlacement) ? void 0 : n.index) || 0,
                        O = k[S];
                    if (null == O) return {};
                    let E = b(O, u, await (null == c.isRTL ? void 0 : c.isRTL(f.floating)));
                    if (s !== O) return { reset: { placement: k[0] } };
                    let T = [x[h(O)], x[E[0]], x[E[1]]],
                        R = [
                            ...((null == (r = l.autoPlacement) ? void 0 : r.overflows) || []),
                            { placement: O, overflows: T },
                        ],
                        A = k[S + 1];
                    if (A) return { data: { index: S + 1, overflows: R }, reset: { placement: A } };
                    let M = R.map((e) => {
                            let t = p(e.placement);
                            return [
                                e.placement,
                                t && y ? e.overflows.slice(0, 2).reduce((e, t) => e + t, 0) : e.overflows[0],
                                e.overflows,
                            ];
                        }).sort((e, t) => e[1] - t[1]),
                        P =
                            (null == (o = M.filter((e) => e[2].slice(0, p(e[0]) ? 2 : 3).every((e) => e <= 0))[0])
                                ? void 0
                                : o[0]) || M[0][0];
                    return P !== s ? { data: { index: S + 1, overflows: R }, reset: { placement: P } } : {};
                },
            }
        );
    },
    Q = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "shift",
                options: e,
                async fn(t) {
                    let { x: n, y: r, placement: a } = t,
                        {
                            mainAxis: u = !0,
                            crossAxis: l = !1,
                            limiter: s = {
                                fn: (e) => {
                                    let { x: t, y: n } = e;
                                    return { x: t, y: n };
                                },
                            },
                            ...c
                        } = d(e, t),
                        f = { x: n, y: r },
                        p = await C(t, c),
                        m = g(h(a)),
                        v = y(m),
                        b = f[v],
                        w = f[m];
                    if (u) {
                        let e = "y" === v ? "top" : "left",
                            t = "y" === v ? "bottom" : "right",
                            n = b + p[e],
                            r = b - p[t];
                        b = i(n, o(b, r));
                    }
                    if (l) {
                        let e = "y" === m ? "top" : "left",
                            t = "y" === m ? "bottom" : "right",
                            n = w + p[e],
                            r = w - p[t];
                        w = i(n, o(w, r));
                    }
                    let _ = s.fn({ ...t, [v]: b, [m]: w });
                    return { ..._, data: { x: _.x - n, y: _.y - r, enabled: { [v]: u, [m]: l } } };
                },
            }
        );
    },
    K = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "flip",
                options: e,
                async fn(t) {
                    var n, r, a, o, i;
                    let u,
                        l,
                        s,
                        {
                            placement: c,
                            middlewareData: f,
                            rects: y,
                            initialPlacement: m,
                            platform: v,
                            elements: E,
                        } = t,
                        {
                            mainAxis: T = !0,
                            crossAxis: R = !0,
                            fallbackPlacements: A,
                            fallbackStrategy: M = "bestFit",
                            fallbackAxisSideDirection: P = "none",
                            flipAlignment: D = !0,
                            ...j
                        } = d(e, t);
                    if (null != (n = f.arrow) && n.alignmentOffset) return {};
                    let N = h(c),
                        L = g(m),
                        z = h(m) === m,
                        U = await (null == v.isRTL ? void 0 : v.isRTL(E.floating)),
                        I = A || (z || !D ? [O(m)] : ((u = O(m)), [w(m), u, w(u)])),
                        Y = "none" !== P;
                    !A &&
                        Y &&
                        I.push(
                            ...((l = p(m)),
                            (s = (function (e, t, n) {
                                switch (e) {
                                    case "top":
                                    case "bottom":
                                        if (n) return t ? k : _;
                                        return t ? _ : k;
                                    case "left":
                                    case "right":
                                        return t ? x : S;
                                    default:
                                        return [];
                                }
                            })(h(m), "start" === P, U)),
                            l && ((s = s.map((e) => e + "-" + l)), D && (s = s.concat(s.map(w)))),
                            s),
                        );
                    let F = [m, ...I],
                        W = await C(t, j),
                        B = [],
                        H = (null == (r = f.flip) ? void 0 : r.overflows) || [];
                    if ((T && B.push(W[N]), R)) {
                        let e = b(c, y, U);
                        B.push(W[e[0]], W[e[1]]);
                    }
                    if (((H = [...H, { placement: c, overflows: B }]), !B.every((e) => e <= 0))) {
                        let e = ((null == (a = f.flip) ? void 0 : a.index) || 0) + 1,
                            t = F[e];
                        if (
                            t &&
                            ("alignment" !== R ||
                                L === g(t) ||
                                H.every((e) => g(e.placement) !== L || e.overflows[0] > 0))
                        )
                            return { data: { index: e, overflows: H }, reset: { placement: t } };
                        let n =
                            null ==
                            (o = H.filter((e) => e.overflows[0] <= 0).sort(
                                (e, t) => e.overflows[1] - t.overflows[1],
                            )[0])
                                ? void 0
                                : o.placement;
                        if (!n)
                            switch (M) {
                                case "bestFit": {
                                    let e =
                                        null ==
                                        (i = H.filter((e) => {
                                            if (Y) {
                                                let t = g(e.placement);
                                                return t === L || "y" === t;
                                            }
                                            return !0;
                                        })
                                            .map((e) => [
                                                e.placement,
                                                e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0),
                                            ])
                                            .sort((e, t) => e[1] - t[1])[0])
                                            ? void 0
                                            : i[0];
                                    e && (n = e);
                                    break;
                                }
                                case "initialPlacement":
                                    n = m;
                            }
                        if (c !== n) return { reset: { placement: n } };
                    }
                    return {};
                },
            }
        );
    },
    J = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "size",
                options: e,
                async fn(t) {
                    var n, r;
                    let a,
                        u,
                        { placement: l, rects: s, platform: c, elements: f } = t,
                        { apply: y = () => {}, ...m } = d(e, t),
                        v = await C(t, m),
                        b = h(l),
                        w = p(l),
                        _ = "y" === g(l),
                        { width: k, height: x } = s.floating;
                    "top" === b || "bottom" === b
                        ? ((a = b),
                          (u =
                              w === ((await (null == c.isRTL ? void 0 : c.isRTL(f.floating))) ? "start" : "end")
                                  ? "left"
                                  : "right"))
                        : ((u = b), (a = "end" === w ? "top" : "bottom"));
                    let S = x - v.top - v.bottom,
                        O = k - v.left - v.right,
                        E = o(x - v[a], S),
                        T = o(k - v[u], O),
                        R = !t.middlewareData.shift,
                        A = E,
                        M = T;
                    if (
                        (null != (n = t.middlewareData.shift) && n.enabled.x && (M = O),
                        null != (r = t.middlewareData.shift) && r.enabled.y && (A = S),
                        R && !w)
                    ) {
                        let e = i(v.left, 0),
                            t = i(v.right, 0),
                            n = i(v.top, 0),
                            r = i(v.bottom, 0);
                        _
                            ? (M = k - 2 * (0 !== e || 0 !== t ? e + t : i(v.left, v.right)))
                            : (A = x - 2 * (0 !== n || 0 !== r ? n + r : i(v.top, v.bottom)));
                    }
                    await y({ ...t, availableWidth: M, availableHeight: A });
                    let P = await c.getDimensions(f.floating);
                    return k !== P.width || x !== P.height ? { reset: { rects: !0 } } : {};
                },
            }
        );
    },
    ee = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "hide",
                options: e,
                async fn(t) {
                    let { rects: n } = t,
                        { strategy: r = "referenceHidden", ...a } = d(e, t);
                    switch (r) {
                        case "referenceHidden": {
                            let e = R(await C(t, { ...a, elementContext: "reference" }), n.reference);
                            return { data: { referenceHiddenOffsets: e, referenceHidden: A(e) } };
                        }
                        case "escaped": {
                            let e = R(await C(t, { ...a, altBoundary: !0 }), n.floating);
                            return { data: { escapedOffsets: e, escaped: A(e) } };
                        }
                        default:
                            return {};
                    }
                },
            }
        );
    },
    et = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                options: e,
                fn(t) {
                    let { x: n, y: r, placement: a, rects: o, middlewareData: i } = t,
                        { offset: u = 0, mainAxis: l = !0, crossAxis: s = !0 } = d(e, t),
                        c = { x: n, y: r },
                        f = g(a),
                        p = y(f),
                        m = c[p],
                        v = c[f],
                        b = d(u, t),
                        w = "number" == typeof b ? { mainAxis: b, crossAxis: 0 } : { mainAxis: 0, crossAxis: 0, ...b };
                    if (l) {
                        let e = "y" === p ? "height" : "width",
                            t = o.reference[p] - o.floating[e] + w.mainAxis,
                            n = o.reference[p] + o.reference[e] - w.mainAxis;
                        m < t ? (m = t) : m > n && (m = n);
                    }
                    if (s) {
                        var _, k;
                        let e = "y" === p ? "width" : "height",
                            t = M.has(h(a)),
                            n =
                                o.reference[f] -
                                o.floating[e] +
                                ((t && (null == (_ = i.offset) ? void 0 : _[f])) || 0) +
                                (t ? 0 : w.crossAxis),
                            r =
                                o.reference[f] +
                                o.reference[e] +
                                (t ? 0 : (null == (k = i.offset) ? void 0 : k[f]) || 0) -
                                (t ? w.crossAxis : 0);
                        v < n ? (v = n) : v > r && (v = r);
                    }
                    return { [p]: m, [f]: v };
                },
            }
        );
    },
    en = (e, t, n) => {
        let r = new Map(),
            a = { platform: q, ...n },
            o = { ...a.platform, _c: r };
        return (async (e, t, n) => {
            let { placement: r = "bottom", strategy: a = "absolute", middleware: o = [], platform: i } = n,
                u = o.filter(Boolean),
                l = await (null == i.isRTL ? void 0 : i.isRTL(t)),
                s = await i.getElementRects({ reference: e, floating: t, strategy: a }),
                { x: c, y: f } = T(s, r, l),
                d = r,
                h = {},
                p = 0;
            for (let n = 0; n < u.length; n++) {
                let { name: o, fn: y } = u[n],
                    {
                        x: m,
                        y: v,
                        data: g,
                        reset: b,
                    } = await y({
                        x: c,
                        y: f,
                        initialPlacement: r,
                        placement: d,
                        strategy: a,
                        middlewareData: h,
                        rects: s,
                        platform: i,
                        elements: { reference: e, floating: t },
                    });
                ((c = null != m ? m : c),
                    (f = null != v ? v : f),
                    (h = { ...h, [o]: { ...h[o], ...g } }),
                    b &&
                        p <= 50 &&
                        (p++,
                        "object" == typeof b &&
                            (b.placement && (d = b.placement),
                            b.rects &&
                                (s =
                                    !0 === b.rects
                                        ? await i.getElementRects({ reference: e, floating: t, strategy: a })
                                        : b.rects),
                            ({ x: c, y: f } = T(s, d, l))),
                        (n = -1)));
            }
            return { x: c, y: f, placement: d, strategy: a, middlewareData: h };
        })(e, t, { ...a, platform: o });
    };
