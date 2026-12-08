var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(834730),
    o = n(676279),
    c = n(546117),
    u = n(259594);
let d = { x: -100, y: -100, width: 300, height: 300 };
function m(e) {
    let t = getComputedStyle(e),
        [n, i] = t.transformOrigin.split(" ").map(parseFloat),
        l = "none" === t.transform ? new DOMMatrix() : new DOMMatrix(t.transform);
    return new DOMMatrix()
        .translate(e.offsetLeft + n, e.offsetTop + i)
        .multiply(l)
        .translate(-n, -i);
}
function f(e) {
    let { a: t, b: n, c: i, d: l, e: s, f: r } = e;
    return `matrix(${[t, n, i, l, s, r].map((e) => e.toFixed(3)).join(", ")})`;
}
function h(e) {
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
                              ...d,
                              children: [
                                  (0, i.jsx)("rect", { ...d, fill: "white" }),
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
            let { items: t, totalCount: n, framed: s, className: d } = e,
                [g, E] = l.useState(null),
                p = l.useRef([]),
                I = l.useRef(null),
                A = (function (e, t, n) {
                    let [i, s] = l.useState(null);
                    return (
                        l.useEffect(() => {
                            let i = e?.closest(`[${c.y}]`) ?? e?.parentElement;
                            if (null == e || null == i || (0, o.nr)()) return;
                            let l = "rtl" === getComputedStyle(e).direction,
                                r = null,
                                a = 0,
                                u = () => {
                                    (s(
                                        (function (e, t, n) {
                                            if (e.every((e) => "none" === getComputedStyle(e).transform)) return null;
                                            let i = e.map(m);
                                            return e.map((l, s) => {
                                                let r = i[s].inverse(),
                                                    a = e[s + 1];
                                                if (null != a) {
                                                    let e = a.offsetWidth + 4;
                                                    return {
                                                        shape: "rect",
                                                        size: e,
                                                        radius: (6 * e) / 28,
                                                        transform: f(r.multiply(i[s + 1])),
                                                    };
                                                }
                                                if (null == t) return null;
                                                let o = t.offsetHeight / 2;
                                                return {
                                                    shape: "circle",
                                                    cx: n ? t.offsetLeft + t.offsetWidth - o : t.offsetLeft + o,
                                                    cy: t.offsetTop + o,
                                                    r: o + 2,
                                                    transform: f(r),
                                                };
                                            });
                                        })(
                                            t.current.filter((e) => null != e),
                                            n.current,
                                            l,
                                        ),
                                    ),
                                        (r = performance.now() < a ? requestAnimationFrame(u) : null));
                                },
                                d = () => {
                                    ((a = performance.now() + 320), (r ??= requestAnimationFrame(u)));
                                },
                                h = ["mouseenter", "mouseleave", "focusin", "focusout"];
                            return (
                                h.forEach((e) => i.addEventListener(e, d)),
                                d(),
                                () => {
                                    (h.forEach((e) => i.removeEventListener(e, d)),
                                        null != r && cancelAnimationFrame(r));
                                }
                            );
                        }, [e, t, n]),
                        i
                    );
                })(g, p, I),
                y = `expression-stack-notch${l.useId().replace(/[^\w-]/g, "")}`,
                x = t.slice(0, 3);
            return 0 === x.length
                ? null
                : (0, i.jsxs)("div", {
                      ref: E,
                      className: r()(u.t$, { [u.g$]: s }, d),
                      "aria-hidden": !0,
                      children: [
                          x.map((e, t) => {
                              let n = A?.[t] != null;
                              return (0, i.jsx)(
                                  "div",
                                  {
                                      ref: (e) => {
                                          p.current[t] = e;
                                      },
                                      className: r()(u.AS, { [u.ly]: s, [u.FR]: t === x.length - 1, [u.CT]: n }),
                                      style: n ? { "--custom-stack-notch-mask": `url(#${y}-${t})` } : void 0,
                                      children: e,
                                  },
                                  t,
                              );
                          }),
                          (0, i.jsx)(a.E, {
                              ref: I,
                              variant: "body-xs/semibold",
                              color: "none",
                              className: u.ju,
                              children: n.toLocaleString(),
                          }),
                          null != A ? (0, i.jsx)(h, { idPrefix: y, notches: A }) : null,
                      ],
                  });
        },
    },
);
