r.d(t, { z: () => f, K: () => d });
var n = r(980807),
    i = r(24322),
    a = r(892730),
    o = r(652664),
    s = r(514912),
    l = r(703443),
    u = r(594946),
    c = r(582128);
let d = (0, c.createContext)(null),
    f = (0, c.forwardRef)(function (e, t) {
        let r;
        [e, t] = (0, n.JT)(e, t, d);
        let { value: f = 0, minValue: h = 0, maxValue: p = 100, isIndeterminate: m = !1 } = e;
        f = (0, u.qE)(f, h, p);
        let [g, y] = (0, n._E)(!e["aria-label"] && !e["aria-labelledby"]),
            { progressBarProps: v, labelProps: b } = (function (e) {
                let {
                        value: t = 0,
                        minValue: r = 0,
                        maxValue: n = 100,
                        valueLabel: i,
                        isIndeterminate: c,
                        formatOptions: d = { style: "percent" },
                    } = e,
                    f = (0, a.$)(e, { labelable: !0 }),
                    { labelProps: h, fieldProps: p } = (0, s.M)({ ...e, labelElementType: "span" });
                t = (0, u.qE)(t, r, n);
                let m = n - r,
                    g = 0 === m ? 0 : (t - r) / m,
                    y = (0, l.J)(d);
                if (!c && !i) {
                    let e = "percent" === d.style ? g : t;
                    i = y.format(e);
                }
                return {
                    progressBarProps: (0, o.v)(f, {
                        ...p,
                        "aria-valuenow": c ? void 0 : t,
                        "aria-valuemin": r,
                        "aria-valuemax": n,
                        "aria-valuetext": c ? void 0 : i,
                        role: "progressbar",
                    }),
                    labelProps: h,
                };
            })({ ...e, label: y }),
            _ = p - h;
        m || (r = 0 === _ ? 0 : ((f - h) / _) * 100);
        let w = (0, n.Sl)({
                ...e,
                defaultClassName: "react-aria-ProgressBar",
                values: { percentage: r, valueText: v["aria-valuetext"], isIndeterminate: m },
            }),
            E = (0, a.$)(e, { global: !0 });
        return c.createElement(
            n.tT.div,
            { ...(0, o.v)(E, w, v), ref: t, slot: e.slot || void 0 },
            c.createElement(i.I.Provider, { value: { ...b, ref: g, elementType: "span" } }, w.children),
        );
    });
