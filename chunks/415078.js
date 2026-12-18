var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(834730),
    a = n(546117),
    c = n(259594);
let u = "data-expression-collapsed-preview",
    d = { min: -100, max: 200 };
function m(e) {
    let t = getComputedStyle(e),
        [n, l] = t.transformOrigin.split(" ").map(parseFloat),
        i = "none" === t.transform ? new DOMMatrix() : new DOMMatrix(t.transform);
    return new DOMMatrix()
        .translate(e.offsetLeft + n, e.offsetTop + l)
        .multiply(i)
        .translate(-n, -l);
}
function f(e, t, n) {
    let l = e.transformPoint(new DOMPoint(t, n));
    return `${l.x.toFixed(2)} ${l.y.toFixed(2)}`;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { items: t, totalCount: n, framed: s, className: g } = e,
                [h, E] = i.useState(null),
                p = i.useRef([]),
                I = i.useRef(null),
                A = (function (e, t, n) {
                    let [l, s] = i.useState(null);
                    return (
                        i.useEffect(() => {
                            let l = e?.closest(`[${a.y3}]`) ?? e?.parentElement;
                            if (null == e || null == l) return;
                            let i = "rtl" === getComputedStyle(e).direction,
                                r = null,
                                o = 0,
                                c = () => {
                                    (s(
                                        (function (e, t, n) {
                                            if (e.every((e) => "none" === getComputedStyle(e).transform)) return null;
                                            let l = e.map(m),
                                                { min: i, max: s } = d,
                                                r = `M ${i} ${i} H ${s} V ${s} H ${i} Z`;
                                            return e.map((i, s) => {
                                                let o = l[s].inverse(),
                                                    a = e[s + 1],
                                                    c = null;
                                                if (null != a) {
                                                    let e = a.offsetWidth + 4;
                                                    c = (function (e, t, n) {
                                                        let l = (n * Math.hypot(e.a, e.b)).toFixed(2),
                                                            i = -2 + t;
                                                        function s(t, n) {
                                                            return `A ${l} ${l} 0 0 1 ${f(e, t, n)}`;
                                                        }
                                                        return [
                                                            `M ${f(e, -2 + n, -2)}`,
                                                            `L ${f(e, i - n, -2)}`,
                                                            s(i, -2 + n),
                                                            `L ${f(e, i, i - n)}`,
                                                            s(i - n, i),
                                                            `L ${f(e, -2 + n, i)}`,
                                                            s(-2, i - n),
                                                            `L ${f(e, -2, -2 + n)}`,
                                                            s(-2 + n, -2),
                                                            "Z",
                                                        ].join(" ");
                                                    })(o.multiply(l[s + 1]), e, (6 * e) / 28);
                                                } else if (null != t) {
                                                    var u, d;
                                                    let e,
                                                        l = t.offsetHeight / 2,
                                                        i = n ? t.offsetLeft + t.offsetWidth - l : t.offsetLeft + l;
                                                    ((u = t.offsetTop + l),
                                                        (e = ((d = l + 2) * Math.hypot(o.a, o.b)).toFixed(2)),
                                                        (c = `M ${f(o, i - d, u)} A ${e} ${e} 0 1 1 ${f(o, i + d, u)} A ${e} ${e} 0 1 1 ${f(o, i - d, u)} Z`));
                                                }
                                                return null == c ? null : `path(evenodd, '${r} ${c}')`;
                                            });
                                        })(
                                            t.current.filter((e) => null != e),
                                            n.current,
                                            i,
                                        ),
                                    ),
                                        (r = performance.now() < o ? requestAnimationFrame(c) : null));
                                },
                                u = () => {
                                    ((o = performance.now() + 320), (r ??= requestAnimationFrame(c)));
                                },
                                g = ["mouseenter", "mouseleave", "focusin", "focusout"];
                            return (
                                g.forEach((e) => l.addEventListener(e, u)),
                                u(),
                                () => {
                                    (g.forEach((e) => l.removeEventListener(e, u)),
                                        null != r && cancelAnimationFrame(r));
                                }
                            );
                        }, [e, t, n]),
                        l
                    );
                })(h, p, I),
                y = t.slice(0, 3);
            return 0 === y.length
                ? null
                : (0, l.jsxs)("div", {
                      ref: E,
                      className: r()(c.t$, { [c.g$]: s }, g),
                      "aria-hidden": !0,
                      [u]: !0,
                      children: [
                          y.map((e, t) => {
                              let n = A?.[t];
                              return (0, l.jsx)(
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
                          (0, l.jsx)(o.E, {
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
