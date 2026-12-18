var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(855986),
    a = n(834730),
    c = n(775602),
    u = n(546117),
    d = n(259594);
let m = "data-expression-collapsed-preview",
    f = { min: -100, max: 200 },
    g = { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    h = { opacity: 0, scale: "0.5" },
    E = { opacity: 1, scale: "1" };
function p(e, t) {
    return l.isValidElement(e) && null != e.key ? e.key : t;
}
function I(e) {
    let t = getComputedStyle(e),
        [n, i] = t.transformOrigin.split(" ").map(parseFloat),
        l = "none" === t.transform ? new DOMMatrix() : new DOMMatrix(t.transform);
    return new DOMMatrix()
        .translate(e.offsetLeft + n, e.offsetTop + i)
        .multiply(l)
        .translate(-n, -i);
}
function A(e, t, n) {
    let i = e.transformPoint(new DOMPoint(t, n));
    return `${i.x.toFixed(2)} ${i.y.toFixed(2)}`;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { items: t, totalCount: n, framed: s, className: y } = e,
                [x, S] = l.useState(null),
                j = l.useRef([]),
                C = l.useRef(null),
                _ = l.useRef(null),
                N = (function (e, t, n) {
                    let [i, s] = l.useState(null);
                    return (
                        l.useEffect(() => {
                            let i = e?.closest(`[${u.y3}]`) ?? e?.parentElement;
                            if (null == e || null == i) return;
                            let l = "rtl" === getComputedStyle(e).direction,
                                r = null,
                                o = 0,
                                a = () => {
                                    (s(
                                        (function (e, t, n) {
                                            if (e.every((e) => "none" === getComputedStyle(e).transform)) return null;
                                            let i = e.map(I),
                                                { min: l, max: s } = f,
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
                                                            return `A ${i} ${i} 0 0 1 ${A(e, t, n)}`;
                                                        }
                                                        return [
                                                            `M ${A(e, -2 + n, -2)}`,
                                                            `L ${A(e, l - n, -2)}`,
                                                            s(l, -2 + n),
                                                            `L ${A(e, l, l - n)}`,
                                                            s(l - n, l),
                                                            `L ${A(e, -2 + n, l)}`,
                                                            s(-2, l - n),
                                                            `L ${A(e, -2, -2 + n)}`,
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
                                                        (c = `M ${A(o, l - d, u)} A ${e} ${e} 0 1 1 ${A(o, l + d, u)} A ${e} ${e} 0 1 1 ${A(o, l - d, u)} Z`));
                                                }
                                                return null == c ? null : `path(evenodd, '${r} ${c}')`;
                                            });
                                        })(
                                            t.current.filter((e) => null != e),
                                            n.current,
                                            l,
                                        ),
                                    ),
                                        (r = performance.now() < o ? requestAnimationFrame(a) : null));
                                },
                                c = () => {
                                    ((o = performance.now() + 320), (r ??= requestAnimationFrame(a)));
                                },
                                d = ["mouseenter", "mouseleave", "focusin", "focusout"];
                            return (
                                d.forEach((e) => i.addEventListener(e, c)),
                                c(),
                                () => {
                                    (d.forEach((e) => i.removeEventListener(e, c)),
                                        null != r && cancelAnimationFrame(r));
                                }
                            );
                        }, [e, t, n]),
                        i
                    );
                })(x, j, C),
                v = (0, o.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
                b = t.slice(0, 3),
                R = b.map(p),
                [O, T] = l.useState(() => ({ keys: R, nodes: b, shift: null }));
            if (O.keys.length !== R.length || O.keys.some((e, t) => e !== R[t])) {
                let e = (function (e, t) {
                        let n = t.findIndex((t) => !e.includes(t));
                        if (-1 !== n && t.filter((e, t) => t !== n).every((t, n) => e[n] === t))
                            return { kind: "insert", index: n };
                        let i = e.findIndex((e) => !t.includes(e));
                        return -1 !== i && e.filter((e, t) => t !== i).every((e, n) => t[n] === e)
                            ? { kind: "remove", index: i }
                            : null;
                    })(O.keys, R),
                    t = null;
                if (e?.kind === "insert" && 3 === O.keys.length) {
                    let e = O.keys.length - 1;
                    t = { key: O.keys[e], node: O.nodes[e], slot: e };
                } else e?.kind === "remove" && (t = { key: O.keys[e.index], node: O.nodes[e.index], slot: e.index });
                T({ keys: R, nodes: b, shift: null == e ? null : { ...e, leaving: t, previousKeys: O.keys } });
            }
            let { shift: k } = O;
            return (l.useLayoutEffect(() => {
                if (null == k) return;
                let e = j.current.slice(0, R.length).filter((e) => null != e),
                    t = () => T((e) => (e.shift === k ? { ...e, shift: null } : e));
                if (
                    v ||
                    null == x ||
                    0 === e.length ||
                    !(function (e) {
                        let t = e.getBoundingClientRect();
                        if (0 === t.width) return !1;
                        for (let n = e.parentElement; null != n; n = n.parentElement)
                            if (/auto|scroll/.test(getComputedStyle(n).overflowY)) {
                                let e = n.getBoundingClientRect();
                                return t.bottom > e.top && t.top < e.bottom;
                            }
                        return t.bottom > 0 && t.top < window.innerHeight;
                    })(x)
                )
                    return void t();
                let n = e.length > 1 ? e[1].offsetLeft - e[0].offsetLeft : e[0].offsetWidth,
                    i = "insert" === k.kind ? -n : n,
                    l = new Set(k.previousKeys.filter((e) => e !== k.leaving?.key));
                e.forEach((e, t) => {
                    l.has(R[t])
                        ? t >= k.index && e.animate([{ translate: `${i}px 0` }, { translate: "0 0" }], g)
                        : e.animate([h, E], g);
                });
                let s = _.current;
                if (null != s && null != k.leaving) {
                    let { slot: t } = k.leaving,
                        i = e[t]?.offsetLeft ?? e[e.length - 1].offsetLeft + n;
                    ((s.style.left = `${i}px`), (s.style.top = `${e[0].offsetTop}px`));
                    let l = "remove" === k.kind ? -n / 2 : 0;
                    s.animate(
                        [
                            { ...E, translate: "0 0" },
                            { ...h, translate: `${l}px 0` },
                        ],
                        { ...g, fill: "forwards" },
                    );
                }
                let r = setTimeout(t, Number(g.duration));
                return () => clearTimeout(r);
            }, [k]),
            0 === b.length)
                ? null
                : (0, i.jsxs)("div", {
                      ref: S,
                      className: r()(d.t$, { [d.g$]: s }, y),
                      "aria-hidden": !0,
                      [m]: !0,
                      children: [
                          b.map((e, t) => {
                              let n = N?.[t];
                              return (0, i.jsx)(
                                  "div",
                                  {
                                      ref: (e) => {
                                          j.current[t] = e;
                                      },
                                      className: r()(d.AS, {
                                          [d.ly]: s,
                                          [d.FR]: t === b.length - 1,
                                          [d.CT]: null != n,
                                      }),
                                      style: null != n ? { "--custom-stack-notch-clip": n } : void 0,
                                      children: e,
                                  },
                                  R[t],
                              );
                          }),
                          (0, i.jsx)(a.E, {
                              ref: C,
                              variant: "body-xs/semibold",
                              color: "none",
                              className: d.ju,
                              children: n.toLocaleString(),
                          }),
                          k?.leaving != null
                              ? (0, i.jsx)(
                                    "div",
                                    {
                                        ref: _,
                                        className: r()(d.AS, d.QG, { [d.ly]: s, [d.FR]: 2 === k.leaving.slot }),
                                        children: k.leaving.node,
                                    },
                                    `leaving-${k.leaving.key}`,
                                )
                              : null,
                      ],
                  });
        },
        Q: m,
    },
);
