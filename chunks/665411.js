var i = a(477900);
a(582128);
var s = a(503698),
    t = a.n(s),
    n = a(754474),
    l = a(744808),
    c = a(875741),
    d = a(146587),
    u = a(70040),
    o = a(423393);
function v(e) {
    let { responsive: r } = e;
    return !0 !== r;
}
function f(e) {
    return e.order === n.u.BACK && !0 !== e.responsive;
}
function h(e) {
    return e.order === n.u.FRONT && !0 !== e.responsive;
}
a.d(
    r,
    {},
    {
        A: function (e) {
            let { frame: r, transparentBackground: a = !1, ...s } = e,
                { profileFrameStyle: n, profileFrameClassName: m } = (0, c.A)(r);
            return (0, i.jsxs)("div", {
                className: t()(u.i1, m),
                style: n,
                role: "img",
                "aria-label": d.intl.formatToPlainString(d.t["DT/PwH"], { a11y_text: r.label }),
                children: [
                    a &&
                        (0, i.jsx)("div", {
                            className: u.tL,
                            children: (0, i.jsx)("div", {
                                className: u.HX,
                                children: (0, i.jsx)(l.A, { frame: r, filterLayer: f, ...s, isPreview: !0 }),
                            }),
                        }),
                    (0, i.jsxs)("div", {
                        className: u.HX,
                        children: [
                            (0, i.jsx)("img", {
                                src: o.A,
                                alt: "",
                                className: t()(u.wt, u.EX, { [u.GA]: a }),
                                "aria-hidden": !0,
                                draggable: !1,
                            }),
                            (0, i.jsx)(l.A, { frame: r, filterLayer: a ? h : v, ...s, isPreview: !0 }),
                        ],
                    }),
                ],
            });
        },
    },
);
