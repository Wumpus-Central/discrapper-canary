n.d(t, {
    RK: () => X,
    ll: () => V,
    rD: () => en,
    UU: () => Q,
    jD: () => ee,
    ER: () => et,
    cY: () => G,
    BN: () => K,
    Ej: () => J,
});
let r = ["top", "right", "bottom", "left"],
    i = r.reduce((e, t) => e.concat(t, t + "-start", t + "-end"), []),
    a = Math.min,
    o = Math.max,
    u = Math.round,
    s = Math.floor,
    l = (e) => ({ x: e, y: e }),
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
function m(e) {
    return "x" === e ? "y" : "x";
}
function y(e) {
    return "y" === e ? "height" : "width";
}
let v = new Set(["top", "bottom"]);
function g(e) {
    return v.has(h(e)) ? "y" : "x";
}
function b(e, t, n) {
    void 0 === n && (n = !1);
    let r = p(e),
        i = m(g(e)),
        a = y(i),
        o = "x" === i ? (r === (n ? "end" : "start") ? "right" : "left") : "start" === r ? "bottom" : "top";
    return (t.reference[a] > t.floating[a] && (o = O(o)), [o, O(o)]);
}
function _(e) {
    return e.replace(/start|end/g, (e) => f[e]);
}
let w = ["left", "right"],
    k = ["right", "left"],
    x = ["top", "bottom"],
    S = ["bottom", "top"];
function O(e) {
    return e.replace(/left|right|bottom|top/g, (e) => c[e]);
}
function E(e) {
    let { x: t, y: n, width: r, height: i } = e;
    return { width: r, height: i, top: n, left: t, right: t + r, bottom: n + i, x: t, y: n };
}
function T(e, t, n) {
    let r,
        { reference: i, floating: a } = e,
        o = g(t),
        u = m(g(t)),
        s = y(u),
        l = h(t),
        c = "y" === o,
        f = i.x + i.width / 2 - a.width / 2,
        d = i.y + i.height / 2 - a.height / 2,
        v = i[s] / 2 - a[s] / 2;
    switch (l) {
        case "top":
            r = { x: f, y: i.y - a.height };
            break;
        case "bottom":
            r = { x: f, y: i.y + i.height };
            break;
        case "right":
            r = { x: i.x + i.width, y: d };
            break;
        case "left":
            r = { x: i.x - a.width, y: d };
            break;
        default:
            r = { x: i.x, y: i.y };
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
async function A(e, t) {
    var n, r;
    void 0 === t && (t = {});
    let { x: i, y: a, platform: o, rects: u, elements: s, strategy: l } = e,
        {
            boundary: c = "clippingAncestors",
            rootBoundary: f = "viewport",
            elementContext: h = "floating",
            altBoundary: p = !1,
            padding: m = 0,
        } = d(t, e),
        y =
            "number" != typeof (r = m)
                ? { top: 0, right: 0, bottom: 0, left: 0, ...r }
                : { top: r, right: r, bottom: r, left: r },
        v = s[p ? ("floating" === h ? "reference" : "floating") : h],
        g = E(
            await o.getClippingRect({
                element:
                    null == (n = await (null == o.isElement ? void 0 : o.isElement(v))) || n
                        ? v
                        : v.contextElement ||
                          (await (null == o.getDocumentElement ? void 0 : o.getDocumentElement(s.floating))),
                boundary: c,
                rootBoundary: f,
                strategy: l,
            }),
        ),
        b = "floating" === h ? { x: i, y: a, width: u.floating.width, height: u.floating.height } : u.reference,
        _ = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(s.floating)),
        w = ((await (null == o.isElement ? void 0 : o.isElement(_))) &&
            (await (null == o.getScale ? void 0 : o.getScale(_)))) || { x: 1, y: 1 },
        k = E(
            o.convertOffsetParentRelativeRectToViewportRelativeRect
                ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
                      elements: s,
                      rect: b,
                      offsetParent: _,
                      strategy: l,
                  })
                : b,
        );
    return {
        top: (g.top - k.top + y.top) / w.y,
        bottom: (k.bottom - g.bottom + y.bottom) / w.y,
        left: (g.left - k.left + y.left) / w.x,
        right: (k.right - g.right + y.right) / w.x,
    };
}
function P(e, t) {
    return { top: e.top - t.height, right: e.right - t.width, bottom: e.bottom - t.height, left: e.left - t.width };
}
function C(e) {
    return r.some((t) => e[t] >= 0);
}
let R = new Set(["left", "top"]);
var j = n(84157);
function D(e) {
    let t = (0, j.L9)(e),
        n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0,
        i = (0, j.sb)(e),
        a = i ? e.offsetWidth : n,
        o = i ? e.offsetHeight : r,
        s = u(n) !== a || u(r) !== o;
    return (s && ((n = a), (r = o)), { width: n, height: r, $: s });
}
function M(e) {
    return (0, j.vq)(e) ? e : e.contextElement;
}
function z(e) {
    let t = M(e);
    if (!(0, j.sb)(t)) return l(1);
    let n = t.getBoundingClientRect(),
        { width: r, height: i, $: a } = D(t),
        o = (a ? u(n.width) : n.width) / r,
        s = (a ? u(n.height) : n.height) / i;
    return ((o && Number.isFinite(o)) || (o = 1), (s && Number.isFinite(s)) || (s = 1), { x: o, y: s });
}
let N = l(0);
function L(e) {
    let t = (0, j.zk)(e);
    return (0, j.Tc)() && t.visualViewport ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop } : N;
}
function I(e, t, n, r) {
    var i;
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    let a = e.getBoundingClientRect(),
        o = M(e),
        u = l(1);
    t && (r ? (0, j.vq)(r) && (u = z(r)) : (u = z(e)));
    let s = (void 0 === (i = n) && (i = !1), r && (!i || r === (0, j.zk)(o)) && i) ? L(o) : l(0),
        c = (a.left + s.x) / u.x,
        f = (a.top + s.y) / u.y,
        d = a.width / u.x,
        h = a.height / u.y;
    if (o) {
        let e = (0, j.zk)(o),
            t = r && (0, j.vq)(r) ? (0, j.zk)(r) : r,
            n = e,
            i = (0, j._m)(n);
        for (; i && r && t !== n;) {
            let e = z(i),
                t = i.getBoundingClientRect(),
                r = (0, j.L9)(i),
                a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
            ((c *= e.x),
                (f *= e.y),
                (d *= e.x),
                (h *= e.y),
                (c += a),
                (f += o),
                (n = (0, j.zk)(i)),
                (i = (0, j._m)(n)));
        }
    }
    return E({ width: d, height: h, x: c, y: f });
}
function U(e, t) {
    let n = (0, j.CP)(e).scrollLeft;
    return t ? t.left + n : I((0, j.ep)(e)).left + n;
}
function F(e, t) {
    let n = e.getBoundingClientRect();
    return { x: n.left + t.scrollLeft - U(e, n), y: n.top + t.scrollTop };
}
let Y = new Set(["absolute", "fixed"]);
function $(e, t, n) {
    var r;
    let i;
    if ("viewport" === t)
        i = (function (e, t) {
            let n = (0, j.zk)(e),
                r = (0, j.ep)(e),
                i = n.visualViewport,
                a = r.clientWidth,
                o = r.clientHeight,
                u = 0,
                s = 0;
            if (i) {
                ((a = i.width), (o = i.height));
                let e = (0, j.Tc)();
                (!e || (e && "fixed" === t)) && ((u = i.offsetLeft), (s = i.offsetTop));
            }
            let l = U(r);
            if (l <= 0) {
                let e = r.ownerDocument,
                    t = e.body,
                    n = getComputedStyle(t),
                    i = ("CSS1Compat" === e.compatMode && parseFloat(n.marginLeft) + parseFloat(n.marginRight)) || 0,
                    o = Math.abs(r.clientWidth - t.clientWidth - i);
                o <= 25 && (a -= o);
            } else l <= 25 && (a += l);
            return { width: a, height: o, x: u, y: s };
        })(e, n);
    else if ("document" === t) {
        let t, n, a, u, s, l, c;
        ((r = (0, j.ep)(e)),
            (t = (0, j.ep)(r)),
            (n = (0, j.CP)(r)),
            (a = r.ownerDocument.body),
            (u = o(t.scrollWidth, t.clientWidth, a.scrollWidth, a.clientWidth)),
            (s = o(t.scrollHeight, t.clientHeight, a.scrollHeight, a.clientHeight)),
            (l = -n.scrollLeft + U(r)),
            (c = -n.scrollTop),
            "rtl" === (0, j.L9)(a).direction && (l += o(t.clientWidth, a.clientWidth) - u),
            (i = { width: u, height: s, x: l, y: c }));
    } else if ((0, j.vq)(t)) {
        let e, r, a, o, u, s;
        ((r = (e = I(t, !0, "fixed" === n)).top + t.clientTop),
            (a = e.left + t.clientLeft),
            (o = (0, j.sb)(t) ? z(t) : l(1)),
            (u = t.clientWidth * o.x),
            (s = t.clientHeight * o.y),
            (i = { width: u, height: s, x: a * o.x, y: r * o.y }));
    } else {
        let n = L(e);
        i = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
    }
    return E(i);
}
function Z(e) {
    return "static" === (0, j.L9)(e).position;
}
function W(e, t) {
    if (!(0, j.sb)(e) || "fixed" === (0, j.L9)(e).position) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return ((0, j.ep)(e) === n && (n = n.ownerDocument.body), n);
}
function B(e, t) {
    let n = (0, j.zk)(e);
    if ((0, j.Tf)(e)) return n;
    if (!(0, j.sb)(e)) {
        let t = (0, j.$4)(e);
        for (; t && !(0, j.eu)(t);) {
            if ((0, j.vq)(t) && !Z(t)) return t;
            t = (0, j.$4)(t);
        }
        return n;
    }
    let r = W(e, t);
    for (; r && (0, j.Lv)(r) && Z(r);) r = W(r, t);
    return r && (0, j.eu)(r) && Z(r) && !(0, j.sQ)(r) ? n : r || (0, j.gJ)(e) || n;
}
let H = {
    convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
        let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
            a = "fixed" === i,
            o = (0, j.ep)(r),
            u = !!t && (0, j.Tf)(t.floating);
        if (r === o || (u && a)) return n;
        let s = { scrollLeft: 0, scrollTop: 0 },
            c = l(1),
            f = l(0),
            d = (0, j.sb)(r);
        if ((d || (!d && !a)) && (("body" !== (0, j.mq)(r) || (0, j.ZU)(o)) && (s = (0, j.CP)(r)), (0, j.sb)(r))) {
            let e = I(r);
            ((c = z(r)), (f.x = e.x + r.clientLeft), (f.y = e.y + r.clientTop));
        }
        let h = !o || d || a ? l(0) : F(o, s);
        return {
            width: n.width * c.x,
            height: n.height * c.y,
            x: n.x * c.x - s.scrollLeft * c.x + f.x + h.x,
            y: n.y * c.y - s.scrollTop * c.y + f.y + h.y,
        };
    },
    getDocumentElement: j.ep,
    getClippingRect: function (e) {
        let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
            u = [
                ...("clippingAncestors" === n
                    ? (0, j.Tf)(t)
                        ? []
                        : (function (e, t) {
                              let n = t.get(e);
                              if (n) return n;
                              let r = (0, j.v9)(e, [], !1).filter((e) => (0, j.vq)(e) && "body" !== (0, j.mq)(e)),
                                  i = null,
                                  a = "fixed" === (0, j.L9)(e).position,
                                  o = a ? (0, j.$4)(e) : e;
                              for (; (0, j.vq)(o) && !(0, j.eu)(o);) {
                                  let t = (0, j.L9)(o),
                                      n = (0, j.sQ)(o);
                                  (n || "fixed" !== t.position || (i = null),
                                      (
                                          a
                                              ? !n && !i
                                              : (!n && "static" === t.position && !!i && Y.has(i.position)) ||
                                                ((0, j.ZU)(o) &&
                                                    !n &&
                                                    (function e(t, n) {
                                                        let r = (0, j.$4)(t);
                                                        return (
                                                            !(r === n || !(0, j.vq)(r) || (0, j.eu)(r)) &&
                                                            ("fixed" === (0, j.L9)(r).position || e(r, n))
                                                        );
                                                    })(e, o))
                                      )
                                          ? (r = r.filter((e) => e !== o))
                                          : (i = t),
                                      (o = (0, j.$4)(o)));
                              }
                              return (t.set(e, r), r);
                          })(t, this._c)
                    : [].concat(n)),
                r,
            ],
            s = u[0],
            l = u.reduce(
                (e, n) => {
                    let r = $(t, n, i);
                    return (
                        (e.top = o(r.top, e.top)),
                        (e.right = a(r.right, e.right)),
                        (e.bottom = a(r.bottom, e.bottom)),
                        (e.left = o(r.left, e.left)),
                        e
                    );
                },
                $(t, s, i),
            );
        return { width: l.right - l.left, height: l.bottom - l.top, x: l.left, y: l.top };
    },
    getOffsetParent: B,
    getElementRects: async function (e) {
        let t = this.getOffsetParent || B,
            n = this.getDimensions,
            r = await n(e.floating);
        return {
            reference: (function (e, t, n) {
                let r = (0, j.sb)(t),
                    i = (0, j.ep)(t),
                    a = "fixed" === n,
                    o = I(e, !0, a, t),
                    u = { scrollLeft: 0, scrollTop: 0 },
                    s = l(0);
                if (r || (!r && !a))
                    if ((("body" !== (0, j.mq)(t) || (0, j.ZU)(i)) && (u = (0, j.CP)(t)), r)) {
                        let e = I(t, !0, a, t);
                        ((s.x = e.x + t.clientLeft), (s.y = e.y + t.clientTop));
                    } else i && (s.x = U(i));
                a && !r && i && (s.x = U(i));
                let c = !i || r || a ? l(0) : F(i, u);
                return {
                    x: o.left + u.scrollLeft - s.x - c.x,
                    y: o.top + u.scrollTop - s.y - c.y,
                    width: o.width,
                    height: o.height,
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
    getScale: z,
    isElement: j.vq,
    isRTL: function (e) {
        return "rtl" === (0, j.L9)(e).direction;
    },
};
function q(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function V(e, t, n, r) {
    let i;
    void 0 === r && (r = {});
    let {
            ancestorScroll: u = !0,
            ancestorResize: l = !0,
            elementResize: c = "function" == typeof ResizeObserver,
            layoutShift: f = "function" == typeof IntersectionObserver,
            animationFrame: d = !1,
        } = r,
        h = M(e),
        p = u || l ? [...(h ? (0, j.v9)(h) : []), ...(0, j.v9)(t)] : [];
    p.forEach((e) => {
        (u && e.addEventListener("scroll", n, { passive: !0 }), l && e.addEventListener("resize", n));
    });
    let m =
            h && f
                ? (function (e, t) {
                      let n,
                          r = null,
                          i = (0, j.ep)(e);
                      function u() {
                          var e;
                          (clearTimeout(n), null == (e = r) || e.disconnect(), (r = null));
                      }
                      return (
                          !(function l(c, f) {
                              (void 0 === c && (c = !1), void 0 === f && (f = 1), u());
                              let d = e.getBoundingClientRect(),
                                  { left: h, top: p, width: m, height: y } = d;
                              if ((c || t(), !m || !y)) return;
                              let v = {
                                      rootMargin:
                                          -s(p) +
                                          "px " +
                                          -s(i.clientWidth - (h + m)) +
                                          "px " +
                                          -s(i.clientHeight - (p + y)) +
                                          "px " +
                                          -s(h) +
                                          "px",
                                      threshold: o(0, a(1, f)) || 1,
                                  },
                                  g = !0;
                              function b(t) {
                                  let r = t[0].intersectionRatio;
                                  if (r !== f) {
                                      if (!g) return l();
                                      r
                                          ? l(!1, r)
                                          : (n = setTimeout(() => {
                                                l(!1, 1e-7);
                                            }, 1e3));
                                  }
                                  (1 !== r || q(d, e.getBoundingClientRect()) || l(), (g = !1));
                              }
                              try {
                                  r = new IntersectionObserver(b, { ...v, root: i.ownerDocument });
                              } catch (e) {
                                  r = new IntersectionObserver(b, v);
                              }
                              r.observe(e);
                          })(!0),
                          u
                      );
                  })(h, n)
                : null,
        y = -1,
        v = null;
    c &&
        ((v = new ResizeObserver((e) => {
            let [r] = e;
            (r &&
                r.target === h &&
                v &&
                (v.unobserve(t),
                cancelAnimationFrame(y),
                (y = requestAnimationFrame(() => {
                    var e;
                    null == (e = v) || e.observe(t);
                }))),
                n());
        })),
        h && !d && v.observe(h),
        v.observe(t));
    let g = d ? I(e) : null;
    return (
        d &&
            (function t() {
                let r = I(e);
                (g && !q(g, r) && n(), (g = r), (i = requestAnimationFrame(t)));
            })(),
        n(),
        () => {
            var e;
            (p.forEach((e) => {
                (u && e.removeEventListener("scroll", n), l && e.removeEventListener("resize", n));
            }),
                null == m || m(),
                null == (e = v) || e.disconnect(),
                (v = null),
                d && cancelAnimationFrame(i));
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
                    let { x: i, y: a, placement: o, middlewareData: u } = t,
                        s = await (async function (e, t) {
                            let { placement: n, platform: r, elements: i } = e,
                                a = await (null == r.isRTL ? void 0 : r.isRTL(i.floating)),
                                o = h(n),
                                u = p(n),
                                s = "y" === g(n),
                                l = R.has(o) ? -1 : 1,
                                c = a && s ? -1 : 1,
                                f = d(t, e),
                                {
                                    mainAxis: m,
                                    crossAxis: y,
                                    alignmentAxis: v,
                                } = "number" == typeof f
                                    ? { mainAxis: f, crossAxis: 0, alignmentAxis: null }
                                    : {
                                          mainAxis: f.mainAxis || 0,
                                          crossAxis: f.crossAxis || 0,
                                          alignmentAxis: f.alignmentAxis,
                                      };
                            return (
                                u && "number" == typeof v && (y = "end" === u ? -1 * v : v),
                                s ? { x: y * c, y: m * l } : { x: m * l, y: y * c }
                            );
                        })(t, e);
                    return o === (null == (n = u.offset) ? void 0 : n.placement) &&
                        null != (r = u.arrow) &&
                        r.alignmentOffset
                        ? {}
                        : { x: i + s.x, y: a + s.y, data: { ...s, placement: o } };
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
                    var n, r, a, o;
                    let { rects: u, middlewareData: s, placement: l, platform: c, elements: f } = t,
                        {
                            crossAxis: m = !1,
                            alignment: y,
                            allowedPlacements: v = i,
                            autoAlignment: g = !0,
                            ...w
                        } = d(e, t),
                        k =
                            void 0 !== y || v === i
                                ? ((o = y || null)
                                      ? [...v.filter((e) => p(e) === o), ...v.filter((e) => p(e) !== o)]
                                      : v.filter((e) => h(e) === e)
                                  ).filter((e) => !o || p(e) === o || (!!g && _(e) !== e))
                                : v,
                        x = await A(t, w),
                        S = (null == (n = s.autoPlacement) ? void 0 : n.index) || 0,
                        O = k[S];
                    if (null == O) return {};
                    let E = b(O, u, await (null == c.isRTL ? void 0 : c.isRTL(f.floating)));
                    if (l !== O) return { reset: { placement: k[0] } };
                    let T = [x[h(O)], x[E[0]], x[E[1]]],
                        P = [
                            ...((null == (r = s.autoPlacement) ? void 0 : r.overflows) || []),
                            { placement: O, overflows: T },
                        ],
                        C = k[S + 1];
                    if (C) return { data: { index: S + 1, overflows: P }, reset: { placement: C } };
                    let R = P.map((e) => {
                            let t = p(e.placement);
                            return [
                                e.placement,
                                t && m ? e.overflows.slice(0, 2).reduce((e, t) => e + t, 0) : e.overflows[0],
                                e.overflows,
                            ];
                        }).sort((e, t) => e[1] - t[1]),
                        j =
                            (null == (a = R.filter((e) => e[2].slice(0, p(e[0]) ? 2 : 3).every((e) => e <= 0))[0])
                                ? void 0
                                : a[0]) || R[0][0];
                    return j !== l ? { data: { index: S + 1, overflows: P }, reset: { placement: j } } : {};
                },
            }
        );
    },
    K = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "shift",
                options: e,
                async fn(t) {
                    let { x: n, y: r, placement: i } = t,
                        {
                            mainAxis: u = !0,
                            crossAxis: s = !1,
                            limiter: l = {
                                fn: (e) => {
                                    let { x: t, y: n } = e;
                                    return { x: t, y: n };
                                },
                            },
                            ...c
                        } = d(e, t),
                        f = { x: n, y: r },
                        p = await A(t, c),
                        y = g(h(i)),
                        v = m(y),
                        b = f[v],
                        _ = f[y];
                    if (u) {
                        let e = "y" === v ? "top" : "left",
                            t = "y" === v ? "bottom" : "right",
                            n = b + p[e],
                            r = b - p[t];
                        b = o(n, a(b, r));
                    }
                    if (s) {
                        let e = "y" === y ? "top" : "left",
                            t = "y" === y ? "bottom" : "right",
                            n = _ + p[e],
                            r = _ - p[t];
                        _ = o(n, a(_, r));
                    }
                    let w = l.fn({ ...t, [v]: b, [y]: _ });
                    return { ...w, data: { x: w.x - n, y: w.y - r, enabled: { [v]: u, [y]: s } } };
                },
            }
        );
    },
    Q = function (e) {
        return (
            void 0 === e && (e = {}),
            {
                name: "flip",
                options: e,
                async fn(t) {
                    var n, r, i, a, o;
                    let u,
                        s,
                        l,
                        {
                            placement: c,
                            middlewareData: f,
                            rects: m,
                            initialPlacement: y,
                            platform: v,
                            elements: E,
                        } = t,
                        {
                            mainAxis: T = !0,
                            crossAxis: P = !0,
                            fallbackPlacements: C,
                            fallbackStrategy: R = "bestFit",
                            fallbackAxisSideDirection: j = "none",
                            flipAlignment: D = !0,
                            ...M
                        } = d(e, t);
                    if (null != (n = f.arrow) && n.alignmentOffset) return {};
                    let z = h(c),
                        N = g(y),
                        L = h(y) === y,
                        I = await (null == v.isRTL ? void 0 : v.isRTL(E.floating)),
                        U = C || (L || !D ? [O(y)] : ((u = O(y)), [_(y), u, _(u)])),
                        F = "none" !== j;
                    !C &&
                        F &&
                        U.push(
                            ...((s = p(y)),
                            (l = (function (e, t, n) {
                                switch (e) {
                                    case "top":
                                    case "bottom":
                                        if (n) return t ? k : w;
                                        return t ? w : k;
                                    case "left":
                                    case "right":
                                        return t ? x : S;
                                    default:
                                        return [];
                                }
                            })(h(y), "start" === j, I)),
                            s && ((l = l.map((e) => e + "-" + s)), D && (l = l.concat(l.map(_)))),
                            l),
                        );
                    let Y = [y, ...U],
                        $ = await A(t, M),
                        Z = [],
                        W = (null == (r = f.flip) ? void 0 : r.overflows) || [];
                    if ((T && Z.push($[z]), P)) {
                        let e = b(c, m, I);
                        Z.push($[e[0]], $[e[1]]);
                    }
                    if (((W = [...W, { placement: c, overflows: Z }]), !Z.every((e) => e <= 0))) {
                        let e = ((null == (i = f.flip) ? void 0 : i.index) || 0) + 1,
                            t = Y[e];
                        if (
                            t &&
                            ("alignment" !== P ||
                                N === g(t) ||
                                W.every((e) => g(e.placement) !== N || e.overflows[0] > 0))
                        )
                            return { data: { index: e, overflows: W }, reset: { placement: t } };
                        let n =
                            null ==
                            (a = W.filter((e) => e.overflows[0] <= 0).sort(
                                (e, t) => e.overflows[1] - t.overflows[1],
                            )[0])
                                ? void 0
                                : a.placement;
                        if (!n)
                            switch (R) {
                                case "bestFit": {
                                    let e =
                                        null ==
                                        (o = W.filter((e) => {
                                            if (F) {
                                                let t = g(e.placement);
                                                return t === N || "y" === t;
                                            }
                                            return !0;
                                        })
                                            .map((e) => [
                                                e.placement,
                                                e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0),
                                            ])
                                            .sort((e, t) => e[1] - t[1])[0])
                                            ? void 0
                                            : o[0];
                                    e && (n = e);
                                    break;
                                }
                                case "initialPlacement":
                                    n = y;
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
                    let i,
                        u,
                        { placement: s, rects: l, platform: c, elements: f } = t,
                        { apply: m = () => {}, ...y } = d(e, t),
                        v = await A(t, y),
                        b = h(s),
                        _ = p(s),
                        w = "y" === g(s),
                        { width: k, height: x } = l.floating;
                    "top" === b || "bottom" === b
                        ? ((i = b),
                          (u =
                              _ === ((await (null == c.isRTL ? void 0 : c.isRTL(f.floating))) ? "start" : "end")
                                  ? "left"
                                  : "right"))
                        : ((u = b), (i = "end" === _ ? "top" : "bottom"));
                    let S = x - v.top - v.bottom,
                        O = k - v.left - v.right,
                        E = a(x - v[i], S),
                        T = a(k - v[u], O),
                        P = !t.middlewareData.shift,
                        C = E,
                        R = T;
                    if (
                        (null != (n = t.middlewareData.shift) && n.enabled.x && (R = O),
                        null != (r = t.middlewareData.shift) && r.enabled.y && (C = S),
                        P && !_)
                    ) {
                        let e = o(v.left, 0),
                            t = o(v.right, 0),
                            n = o(v.top, 0),
                            r = o(v.bottom, 0);
                        w
                            ? (R = k - 2 * (0 !== e || 0 !== t ? e + t : o(v.left, v.right)))
                            : (C = x - 2 * (0 !== n || 0 !== r ? n + r : o(v.top, v.bottom)));
                    }
                    await m({ ...t, availableWidth: R, availableHeight: C });
                    let j = await c.getDimensions(f.floating);
                    return k !== j.width || x !== j.height ? { reset: { rects: !0 } } : {};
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
                        { strategy: r = "referenceHidden", ...i } = d(e, t);
                    switch (r) {
                        case "referenceHidden": {
                            let e = P(await A(t, { ...i, elementContext: "reference" }), n.reference);
                            return { data: { referenceHiddenOffsets: e, referenceHidden: C(e) } };
                        }
                        case "escaped": {
                            let e = P(await A(t, { ...i, altBoundary: !0 }), n.floating);
                            return { data: { escapedOffsets: e, escaped: C(e) } };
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
                    let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t,
                        { offset: u = 0, mainAxis: s = !0, crossAxis: l = !0 } = d(e, t),
                        c = { x: n, y: r },
                        f = g(i),
                        p = m(f),
                        y = c[p],
                        v = c[f],
                        b = d(u, t),
                        _ = "number" == typeof b ? { mainAxis: b, crossAxis: 0 } : { mainAxis: 0, crossAxis: 0, ...b };
                    if (s) {
                        let e = "y" === p ? "height" : "width",
                            t = a.reference[p] - a.floating[e] + _.mainAxis,
                            n = a.reference[p] + a.reference[e] - _.mainAxis;
                        y < t ? (y = t) : y > n && (y = n);
                    }
                    if (l) {
                        var w, k;
                        let e = "y" === p ? "width" : "height",
                            t = R.has(h(i)),
                            n =
                                a.reference[f] -
                                a.floating[e] +
                                ((t && (null == (w = o.offset) ? void 0 : w[f])) || 0) +
                                (t ? 0 : _.crossAxis),
                            r =
                                a.reference[f] +
                                a.reference[e] +
                                (t ? 0 : (null == (k = o.offset) ? void 0 : k[f]) || 0) -
                                (t ? _.crossAxis : 0);
                        v < n ? (v = n) : v > r && (v = r);
                    }
                    return { [p]: y, [f]: v };
                },
            }
        );
    },
    en = (e, t, n) => {
        let r = new Map(),
            i = { platform: H, ...n },
            a = { ...i.platform, _c: r };
        return (async (e, t, n) => {
            let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n,
                u = a.filter(Boolean),
                s = await (null == o.isRTL ? void 0 : o.isRTL(t)),
                l = await o.getElementRects({ reference: e, floating: t, strategy: i }),
                { x: c, y: f } = T(l, r, s),
                d = r,
                h = {},
                p = 0;
            for (let n = 0; n < u.length; n++) {
                let { name: a, fn: m } = u[n],
                    {
                        x: y,
                        y: v,
                        data: g,
                        reset: b,
                    } = await m({
                        x: c,
                        y: f,
                        initialPlacement: r,
                        placement: d,
                        strategy: i,
                        middlewareData: h,
                        rects: l,
                        platform: o,
                        elements: { reference: e, floating: t },
                    });
                ((c = null != y ? y : c),
                    (f = null != v ? v : f),
                    (h = { ...h, [a]: { ...h[a], ...g } }),
                    b &&
                        p <= 50 &&
                        (p++,
                        "object" == typeof b &&
                            (b.placement && (d = b.placement),
                            b.rects &&
                                (l =
                                    !0 === b.rects
                                        ? await o.getElementRects({ reference: e, floating: t, strategy: i })
                                        : b.rects),
                            ({ x: c, y: f } = T(l, d, s))),
                        (n = -1)));
            }
            return { x: c, y: f, placement: d, strategy: i, middlewareData: h };
        })(e, t, { ...i, platform: a });
    };
