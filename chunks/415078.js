var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(834730),
    a = n(676279),
    c = n(546117),
    u = n(259594);
let d = "data-expression-collapsed-preview",
    m = { x: -100, y: -100, width: 300, height: 300 };
function f(e) {
    let t = getComputedStyle(e),
        [n, i] = t.transformOrigin.split(" ").map(parseFloat),
        l = "none" === t.transform ? new DOMMatrix() : new DOMMatrix(t.transform);
    return new DOMMatrix()
        .translate(e.offsetLeft + n, e.offsetTop + i)
        .multiply(l)
        .translate(-n, -i);
}
function h(e) {
    let { a: t, b: n, c: i, d: l, e: s, f: r } = e;
    return `matrix(${[t, n, i, l, s, r].map((e) => e.toFixed(3)).join(", ")})`;
}
function g(e) {
    let { idPrefix: t, notches: n } = e;
    return (0, i.jsx)("svg", {
        className: u.oK,
        "aria-hidden": !0,
        children: (0, i.jsx)("defs", {
            children: n.map((e, n) =>
                null == e
                    ? null
                    : (0, i.jsxs)(
                          "mask",
                          {
                              id: `${t}-${n}`,
                              maskUnits: "userSpaceOnUse",
                              ...m,
                              children: [
                                  (0, i.jsx)("rect", { ...m, fill: "white" }),
                                  "rect" === e.shape
                                      ? (0, i.jsx)("rect", {
                                            x: -2,
                                            y: -2,
                                            fill: "black",
                                            className: u.Tq,
                                            style: {
                                                "--custom-notch-size": `${e.size}px`,
                                                "--custom-notch-radius": `${e.radius}px`,
                                                "--custom-notch-transform": e.transform,
                                            },
                                        })
                                      : (0, i.jsx)("circle", {
                                            fill: "black",
                                            className: u.Tq,
                                            style: {
                                                "--custom-notch-cx": `${e.cx}px`,
                                                "--custom-notch-cy": `${e.cy}px`,
                                                "--custom-notch-r": `${e.r}px`,
                                                "--custom-notch-transform": e.transform,
                                            },
                                        }),
                              ],
                          },
                          n,
                      ),
            ),
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { items: t, totalCount: n, framed: s, className: m } = e,
                [E, p] = l.useState(null),
                I = l.useRef([]),
                A = l.useRef(null),
                x = (function (e, t, n) {
                    let [i, s] = l.useState(null);
                    return (
                        l.useEffect(() => {
                            let i = e?.closest(`[${c.y}]`) ?? e?.parentElement;
                            if (null == e || null == i || (0, a.nr)()) return;
                            let l = "rtl" === getComputedStyle(e).direction,
                                r = null,
                                o = 0,
                                u = () => {
                                    (s(
                                        (function (e, t, n) {
                                            if (e.every((e) => "none" === getComputedStyle(e).transform)) return null;
                                            let i = e.map(f);
                                            return e.map((l, s) => {
                                                let r = i[s].inverse(),
                                                    o = e[s + 1];
                                                if (null != o) {
                                                    let e = o.offsetWidth + 4;
                                                    return {
                                                        shape: "rect",
                                                        size: e,
                                                        radius: (6 * e) / 28,
                                                        transform: h(r.multiply(i[s + 1])),
                                                    };
                                                }
                                                if (null == t) return null;
                                                let a = t.offsetHeight / 2;
                                                return {
                                                    shape: "circle",
                                                    cx: n ? t.offsetLeft + t.offsetWidth - a : t.offsetLeft + a,
                                                    cy: t.offsetTop + a,
                                                    r: a + 2,
                                                    transform: h(r),
                                                };
                                            });
                                        })(
                                            t.current.filter((e) => null != e),
                                            n.current,
                                            l,
                                        ),
                                    ),
                                        (r = performance.now() < o ? requestAnimationFrame(u) : null));
                                },
                                d = () => {
                                    ((o = performance.now() + 320), (r ??= requestAnimationFrame(u)));
                                },
                                m = ["mouseenter", "mouseleave", "focusin", "focusout"];
                            return (
                                m.forEach((e) => i.addEventListener(e, d)),
                                d(),
                                () => {
                                    (m.forEach((e) => i.removeEventListener(e, d)),
                                        null != r && cancelAnimationFrame(r));
                                }
                            );
                        }, [e, t, n]),
                        i
                    );
                })(E, I, A),
                y = `expression-stack-notch${l.useId().replace(/[^\w-]/g, "")}`,
                _ = t.slice(0, 3);
            return 0 === _.length
                ? null
                : (0, i.jsxs)("div", {
                      ref: p,
                      className: r()(u.t$, { [u.g$]: s }, m),
                      "aria-hidden": !0,
                      [d]: !0,
                      children: [
                          _.map((e, t) => {
                              let n = x?.[t] != null;
                              return (0, i.jsx)(
                                  "div",
                                  {
                                      ref: (e) => {
                                          I.current[t] = e;
                                      },
                                      className: r()(u.AS, { [u.ly]: s, [u.FR]: t === _.length - 1, [u.CT]: n }),
                                      style: n ? { "--custom-stack-notch-mask": `url(#${y}-${t})` } : void 0,
                                      children: e,
                                  },
                                  t,
                              );
                          }),
                          (0, i.jsx)(o.E, {
                              ref: A,
                              variant: "body-xs/semibold",
                              color: "none",
                              className: u.ju,
                              children: n.toLocaleString(),
                          }),
                          null != x ? (0, i.jsx)(g, { idPrefix: y, notches: x }) : null,
                      ],
                  });
        },
        Q: d,
    },
);
