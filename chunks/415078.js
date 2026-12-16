var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(834730),
    a = n(546117),
    c = n(259594);
let u = "data-expression-collapsed-preview",
    d = { min: -100, max: 200 };
function m(e) {
    let t = getComputedStyle(e),
        [n, i] = t.transformOrigin.split(" ").map(parseFloat),
        l = "none" === t.transform ? new DOMMatrix() : new DOMMatrix(t.transform);
    return new DOMMatrix()
        .translate(e.offsetLeft + n, e.offsetTop + i)
        .multiply(l)
        .translate(-n, -i);
}
function f(e, t, n) {
    let i = e.transformPoint(new DOMPoint(t, n));
    return `${i.x.toFixed(2)} ${i.y.toFixed(2)}`;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { items: t, totalCount: n, framed: s, className: h } = e,
                [g, E] = l.useState(null),
                p = l.useRef([]),
                I = l.useRef(null),
                A = (function (e, t, n) {
                    let [i, s] = l.useState(null);
                    return (
                        l.useEffect(() => {
                            let i = e?.closest(`[${a.y3}]`) ?? e?.parentElement;
                            if (null == e || null == i) return;
                            let l = "rtl" === getComputedStyle(e).direction,
                                r = null,
                                o = 0,
                                c = () => {
                                    (s(
                                        (function (e, t, n) {
                                            if (e.every((e) => "none" === getComputedStyle(e).transform)) return null;
                                            let i = e.map(m),
                                                { min: l, max: s } = d,
                                                r = `M ${l} ${l} H ${s} V ${s} H ${l} Z`;
                                            return e.map((l, s) => {
                                                let o = i[s].inverse(),
                                                    a = e[s + 1],
                                                    c = null;
                                                if (null != a) {
                                                    let e = a.offsetWidth + 4;
                                                    c = (function (e, t, n) {
                                                        let i = (n * Math.hypot(e.a, e.b)).toFixed(2),
                                                            l = -2 + t;
                                                        function s(t, n) {
                                                            return `A ${i} ${i} 0 0 1 ${f(e, t, n)}`;
                                                        }
                                                        return [
                                                            `M ${f(e, -2 + n, -2)}`,
                                                            `L ${f(e, l - n, -2)}`,
                                                            s(l, -2 + n),
                                                            `L ${f(e, l, l - n)}`,
                                                            s(l - n, l),
                                                            `L ${f(e, -2 + n, l)}`,
                                                            s(-2, l - n),
                                                            `L ${f(e, -2, -2 + n)}`,
                                                            s(-2 + n, -2),
                                                            "Z",
                                                        ].join(" ");
                                                    })(o.multiply(i[s + 1]), e, (6 * e) / 28);
                                                } else if (null != t) {
                                                    var u, d;
                                                    let e,
                                                        i = t.offsetHeight / 2,
                                                        l = n ? t.offsetLeft + t.offsetWidth - i : t.offsetLeft + i;
                                                    ((u = t.offsetTop + i),
                                                        (e = ((d = i + 2) * Math.hypot(o.a, o.b)).toFixed(2)),
                                                        (c = `M ${f(o, l - d, u)} A ${e} ${e} 0 1 1 ${f(o, l + d, u)} A ${e} ${e} 0 1 1 ${f(o, l - d, u)} Z`));
                                                }
                                                return null == c ? null : `path(evenodd, '${r} ${c}')`;
                                            });
                                        })(
                                            t.current.filter((e) => null != e),
                                            n.current,
                                            l,
                                        ),
                                    ),
                                        (r = performance.now() < o ? requestAnimationFrame(c) : null));
                                },
                                u = () => {
                                    ((o = performance.now() + 320), (r ??= requestAnimationFrame(c)));
                                },
                                h = ["mouseenter", "mouseleave", "focusin", "focusout"];
                            return (
                                h.forEach((e) => i.addEventListener(e, u)),
                                u(),
                                () => {
                                    (h.forEach((e) => i.removeEventListener(e, u)),
                                        null != r && cancelAnimationFrame(r));
                                }
                            );
                        }, [e, t, n]),
                        i
                    );
                })(g, p, I),
                y = t.slice(0, 3);
            return 0 === y.length
                ? null
                : (0, i.jsxs)("div", {
                      ref: E,
                      className: r()(c.t$, { [c.g$]: s }, h),
                      "aria-hidden": !0,
                      [u]: !0,
                      children: [
                          y.map((e, t) => {
                              let n = A?.[t];
                              return (0, i.jsx)(
                                  "div",
                                  {
                                      ref: (e) => {
                                          p.current[t] = e;
                                      },
                                      className: r()(c.AS, {
                                          [c.ly]: s,
                                          [c.FR]: t === y.length - 1,
                                          [c.CT]: null != n,
                                      }),
                                      style: null != n ? { "--custom-stack-notch-clip": n } : void 0,
                                      children: e,
                                  },
                                  t,
                              );
                          }),
                          (0, i.jsx)(o.E, {
                              ref: I,
                              variant: "body-xs/semibold",
                              color: "none",
                              className: c.ju,
                              children: n.toLocaleString(),
                          }),
                      ],
                  });
        },
        Q: u,
    },
);
