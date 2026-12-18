var l = n(477900);
n(582128);
var i = n(803805),
    s = n(646514),
    r = n(442433),
    o = n(607470),
    a = n(439401),
    c = n(957565),
    u = n(240248),
    d = n(415078),
    m = n(632941),
    f = n(801601);
let g = (0, u.xI)(s.A.space.PX_8);
function h(e) {
    return e.id ?? e.url;
}
function E(e) {
    let { item: t } = e;
    return t.format === i.TL.VIDEO && null == t.gifSrc
        ? (0, l.jsx)(o.A, { className: m.k, src: t.src, muted: !0, playsInline: !0, preload: "metadata" })
        : (0, l.jsx)("img", { className: m.k, src: t.gifSrc ?? t.src, alt: "" });
}
n.d(
    t,
    {},
    {
        JB: function (e) {
            let { items: t, className: n } = e;
            return (0, l.jsx)(d.A, {
                items: t.slice(0, 3).map((e) => (0, l.jsx)(E, { item: e }, h(e))),
                totalCount: t.length,
                framed: !0,
                className: n,
            });
        },
        Sb: function (e) {
            return (0, l.jsx)(a.A, { className: f.uJ, ...e });
        },
        TB: function (e, t) {
            c.p5 &&
                (0, r.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(687142), n.e(973819), n.e(22282)]).then(
                        n.bind(n, 400017),
                    );
                    return (n) => (0, l.jsx)(e, { ...n, gif: t, showFavoriteGIFCategories: !1 });
                });
        },
        WZ: [133, 100, 56, 100, 120, 80, 100, 60, 133, 100, 90, 110],
        j$: g,
        ow: function (e) {
            let { style: t } = e;
            return (0, l.jsx)("div", { className: m.T, style: t });
        },
        se: h,
    },
);
