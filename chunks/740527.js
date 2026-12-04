var i = n(477900);
n(582128);
var s = n(803805),
    l = n(646514),
    r = n(442433),
    a = n(607470),
    o = n(202863),
    c = n(439401),
    u = n(957565),
    d = n(240248),
    m = n(415078),
    f = n(632941),
    g = n(801601);
let h = (0, d.xI)(l.A.space.PX_8);
function E(e) {
    return e.id ?? e.url;
}
function I(e) {
    let { item: t } = e;
    return t.format === s.TL.VIDEO && null == t.gifSrc
        ? (0, i.jsx)(a.A, { className: f.k, src: t.src, muted: !0, playsInline: !0, preload: "metadata" })
        : (0, i.jsx)("img", { className: f.k, src: t.gifSrc ?? t.src, alt: "" });
}
n.d(
    t,
    {},
    {
        JB: function (e) {
            let { items: t } = e;
            return (0, i.jsx)(m.A, {
                items: t.slice(0, 3).map((e) => (0, i.jsx)(I, { item: e }, E(e))),
                totalCount: t.length,
                framed: !0,
            });
        },
        Sb: function (e) {
            return (0, i.jsx)(c.A, { className: g.uJ, ...e });
        },
        TB: function (e, t) {
            (u.p5 || (0, o.q)("GIFPickerContextMenu")) &&
                (0, r.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(687142), n.e(973819), n.e(22282)]).then(
                        n.bind(n, 400017),
                    );
                    return (n) => (0, i.jsx)(e, { ...n, gif: t });
                });
        },
        WZ: [133, 100, 56, 100, 120, 80, 100, 60, 133, 100, 90, 110],
        j$: h,
        ow: function (e) {
            let { style: t } = e;
            return (0, i.jsx)("div", { className: f.T, style: t });
        },
        se: E,
    },
);
