var e = r(477900);
r(582128);
var l = r(503698),
    n = r.n(l),
    c = r(38021),
    i = r(583114);
function o(t) {
    let { style: s, withGuildIcon: r, inverted: l } = t,
        o = { className: n()(i.GI, { [i.a7]: r }, { [i.BJ]: l }), style: s, "aria-hidden": !0, focusable: !1 },
        { density: h } = (0, c.wR)();
    switch (h) {
        case "cozy":
            return (0, e.jsxs)("svg", {
                ...o,
                width: "10",
                height: "20",
                viewBox: "0 0 10 20",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [
                    (0, e.jsx)("path", {
                        d: "M0 15H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 4H2V15H0V4ZM2 4H0C0 3.4477.4477 3 1 3c.5523 0 1 .4477 1 1Z",
                        fill: "currentColor",
                    }),
                    (0, e.jsx)("path", {
                        d: "M6 20V18H9v2H6Zm3 0V18s1 0 1 1-1 1-.989 1.004ZM6 18v2H5V18H6Z",
                        fill: "currentColor",
                    }),
                ],
            });
        case "compact":
            return (0, e.jsxs)("svg", {
                ...o,
                width: "10",
                height: "19",
                viewBox: "0 0 10 19",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [
                    (0, e.jsx)("path", {
                        d: "M0 11H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 0H2V11H0V0ZM2 0H0C0-.5523.4477-1 1-1c.5523 0 1 .4477 1 1Z",
                        fill: "currentColor",
                    }),
                    (0, e.jsx)("path", {
                        d: "M6 16V14H9v2H6Zm3 0V14s1 0 1 1-1 1-.989 1.004ZM6 14v2H5V14H6Z",
                        fill: "currentColor",
                    }),
                ],
            });
        default:
            return (0, e.jsxs)("svg", {
                ...o,
                width: "10",
                height: "19",
                viewBox: "0 0 10 19",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [
                    (0, e.jsx)("path", {
                        d: "M0 13H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 2H2V13H0V2ZM2 2H0C0 1.4477.4477 1 1 1c.5523 0 1 .4477 1 1Z",
                        fill: "currentColor",
                    }),
                    (0, e.jsx)("path", {
                        d: "M6 18V16H9v2H6Zm3 0V16s1 0 1 1-1 1-.989 1.004ZM6 16v2H5V16H6Z",
                        fill: "currentColor",
                    }),
                ],
            });
    }
}
r.d(
    s,
    {},
    {
        Ss: o,
        bl: function (t) {
            let { isLast: s, withGuildIcon: r } = t;
            return (0, e.jsxs)(e.Fragment, {
                children: [
                    (0, e.jsx)(o, { withGuildIcon: r }),
                    s
                        ? null
                        : (0, e.jsx)(o, {
                              withGuildIcon: r,
                              inverted: !0,
                              style: { transform: "rotateX(180deg) translateY(-9px)" },
                          }),
                ],
            });
        },
        qG: function (t) {
            let { withGuildIcon: s, lastRowExtraHeight: r = 0 } = t,
                { density: l } = (0, c.wR)();
            return (0, e.jsx)("div", {
                className: n()(i.eh, { [i.ET]: s }),
                style: { bottom: ("cozy" === l ? 28 : 24) + r },
            });
        },
    },
);
