var a,
    n = l(477900);
l(582128);
var i = l(503698),
    r = l.n(i),
    s = l(939249),
    o = l(866665),
    c = l(573435),
    u = l(263577),
    g = l(662010),
    m = l(146587),
    d = l(978253);
let f = { none: void 0, default: d.cH, crunchyroll: r()(d.cH, d.sl) };
var A = (((a = {}).SIZE_60 = "size-60"), (a.SIZE_72 = "size-72"), (a.SIZE_100 = "size-100"), a);
let I = {
    "size-60": { imageSize: 60, smallImageSize: 24, mask: c.hW.CONTENT_IMAGE_60 },
    "size-72": { imageSize: 72, smallImageSize: 32, mask: c.hW.CONTENT_IMAGE_72 },
    "size-100": { imageSize: 100, smallImageSize: 32, mask: c.hW.CONTENT_IMAGE_100 },
};
function x(t) {
    let { children: e, onClick: l } = t;
    return null == l ? e : (0, n.jsx)(s.D, { onClick: l, className: d.vk, children: e });
}
l.d(
    e,
    {},
    {
        d: function (t) {
            let { image: e, smallImage: l, aspectRatio: a, onClick: i, size: s, className: A } = t,
                { imageSize: p, smallImageSize: h, mask: N } = I[s];
            if (null == e)
                return (0, n.jsx)(u.V, {
                    src: void 0,
                    alt: m.intl.string(m.t["2B/phM"]),
                    size: p,
                    className: r()(d.fO, f[a ?? "default"], A),
                    constrain: "width",
                });
            let v = (0, n.jsx)(u.V, {
                src: e.src,
                alt: e.alt ?? e.text ?? m.intl.string(m.t["2B/phM"]),
                size: p,
                className: r()(d.fO, f[a ?? "default"]),
                constrain: "width",
            });
            return (0, n.jsxs)("div", {
                className: r()(d.B_, A),
                children: [
                    (0, n.jsx)(x, {
                        onClick: i,
                        children: (0, n.jsx)(g.O, {
                            href: e.url,
                            children:
                                null != l
                                    ? (0, n.jsx)(o.m, {
                                          text: e.text,
                                          children: (0, n.jsx)(c.Ay, {
                                              className: d.ZS,
                                              mask: N,
                                              width: p,
                                              height: p,
                                              children: v,
                                          }),
                                      })
                                    : (0, n.jsx)(o.m, {
                                          text: e.text,
                                          children: (0, n.jsx)("div", { className: d.ZS, children: v }),
                                      }),
                        }),
                    }),
                    null != l &&
                        (0, n.jsx)("div", {
                            className: d.Mw,
                            children: (0, n.jsx)(g.O, {
                                href: l.url,
                                children: (0, n.jsx)(o.m, {
                                    text: l.text,
                                    children: (0, n.jsx)("div", {
                                        className: d.gn,
                                        children: (0, n.jsx)(u.V, {
                                            src: l.src,
                                            alt: l.alt ?? l.text,
                                            size: h,
                                            className: d.fO,
                                            constrain: "width",
                                        }),
                                    }),
                                }),
                            }),
                        }),
                ],
            });
        },
        w: A,
    },
);
