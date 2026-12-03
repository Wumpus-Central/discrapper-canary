var l = t(477900);
t(582128);
var a = t(503698),
    r = t.n(a),
    i = t(693875),
    s = t(478717);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    bannerSrc: n,
                    backgroundColor: t,
                    showGifTag: a = !1,
                    height: o,
                    width: d,
                    cutout: u,
                    onInteractionStart: c,
                    onInteractionEnd: m,
                    className: g,
                    fillClassName: f,
                    overlay: x,
                } = e,
                h = {
                    "--custom-cutout-radius": `${u.radius}px`,
                    "--custom-cutout-x": "center" === u.align ? "50%" : `${u.insetStart + u.radius}px`,
                    "--custom-cutout-y": `calc(100% - ${u.insetBottom}px)`,
                };
            return (0, l.jsx)("div", {
                className: r()(s.vK, g),
                style: { height: o, width: d ?? "100%" },
                children: (0, l.jsxs)("div", {
                    className: r()(s.GS, f),
                    style: { ...h, backgroundImage: null != n && "" !== n ? `url(${n})` : void 0, backgroundColor: t },
                    onMouseMove: c,
                    onMouseLeave: m,
                    children: [a && (0, l.jsx)(i.A, { className: s.pH }), x],
                }),
            });
        },
    },
);
