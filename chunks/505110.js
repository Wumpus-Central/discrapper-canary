(l.d(t, { openCaptureModal: () => w }), l(323874), l(14289), l(35956));
var n = l(477900),
    r = l(582128),
    a = l(621466),
    o = l(404938),
    i = l(192308),
    s = l(834730),
    u = l(331322),
    c = l(534514),
    d = l(707554),
    p = l(763235),
    f = l(274652),
    g = l(31717),
    m = l(596344),
    h = l(522602),
    b = l(928152),
    $ = l(188538),
    j = l(863629),
    x = l(492428),
    v = l(160676),
    y = l(146587),
    k = l(567138);
function w(e, t, l, r) {
    let o = `cap-capture-${e.id}`;
    if (!(0, x.R)() || (0, i.kB)(o)) return;
    let s = (function (e, t, l) {
            if (null == t) return;
            let n = (0, b.MZ)(e.number),
                r = null != l ? m.A.getMessage(t, l) : void 0,
                a = r?.content ?? g.A.getDraft(t, g.C.ChannelMessage);
            if (!a.includes(e.raw.trim()) || 1 !== (0, $.$B)(a).get(e.number)) return;
            if (null != r) {
                let e = r.attachments.filter((e) => e.filename === n);
                return 1 === e.length ? (e[0].proxy_url ?? e[0].url) : void 0;
            }
            if (null != l) return;
            let o = h.A.getUploads(t, g.C.ChannelMessage).filter((e) => e.filename === n);
            if (1 !== o.length) return;
            let i = o[0].item;
            return i.platform === f.x.WEB ? i.file : void 0;
        })(e, t, l),
        u = s instanceof Blob ? URL.createObjectURL(s) : void 0,
        c = "string" == typeof s ? s : u,
        d = { current: r ?? ((0, a.vq)(document.activeElement, HTMLElement) ? document.activeElement : null) };
    (j.M.setState({ detailsModalOpen: !0 }),
        (0, i.qf)(
            (t) =>
                (0, n.jsx)("div", {
                    "data-cap-capture-ui": !0,
                    "data-cap-capture-modal": !0,
                    className: k.zr,
                    children: (0, n.jsx)(N, { ...t, returnRef: d, capture: e, imageUrl: c }),
                }),
            {
                modalKey: o,
                onCloseCallback: () => {
                    (j.M.setState({ detailsModalOpen: !1 }), null != u && URL.revokeObjectURL(u));
                },
            },
        ));
}
function C(e) {
    let { rows: t } = e;
    return (0, n.jsx)("dl", {
        className: k.p_,
        children: t.map((e) => {
            let { label: t, value: l, swatch: r, code: a } = e;
            return (0, n.jsxs)(
                "div",
                {
                    className: k.nM,
                    children: [
                        (0, n.jsx)("dt", {
                            className: k.jk,
                            children: (0, n.jsx)(s.E, { variant: "body-sm/medium", color: "text-subtle", children: t }),
                        }),
                        (0, n.jsxs)(u.B, {
                            as: "dd",
                            direction: "horizontal",
                            align: "center",
                            gap: 8,
                            className: k.h_,
                            children: [
                                null != r && (0, n.jsx)(p.$F, { color: r }),
                                !0 === a && null != l
                                    ? (0, n.jsx)(s.E, { variant: "mono-md/normal", className: k.aY, children: l })
                                    : (0, n.jsx)(s.E, { variant: "body-sm/normal", children: l ?? "\u2014" }),
                            ],
                        }),
                    ],
                },
                t,
            );
        }),
    });
}
function E(e) {
    let { title: t, rows: l } = e;
    return (0, n.jsxs)(u.B, {
        as: "section",
        gap: 12,
        children: [(0, n.jsx)(c.D, { variant: "heading-sm/semibold", children: t }), (0, n.jsx)(C, { rows: l })],
    });
}
function N(e) {
    let { capture: t, imageUrl: l, ...a } = e,
        [i, s] = r.useState(!1),
        { reference: c } = t,
        f = c.components[0],
        g = [`<${c.tag}>`, f !== c.name ? f : null].filter(Boolean).join(" \xb7 ");
    return (0, n.jsx)(o.a, {
        ...a,
        title: c.name,
        subtitle: g,
        size: "md",
        actions: [],
        children: (0, n.jsxs)(u.B, {
            gap: 24,
            padding: { bottom: 16 },
            className: k.rf,
            children: [
                null != l &&
                    !i &&
                    (0, n.jsx)("div", {
                        className: k.ks,
                        children: (0, n.jsx)("img", {
                            className: k.Tj,
                            src: l,
                            alt: y.intl.string(v.default.HtX8BE),
                            onError: () => s(!0),
                        }),
                    }),
                (0, n.jsxs)(d.F, {
                    children: [
                        (0, n.jsx)(E, { title: y.intl.string(v.default.dwuCwn), rows: (0, p.l$)(c) }),
                        (0, n.jsx)(E, {
                            title: y.intl.string(v.default.OcFaEw),
                            rows: [
                                c.components.length > 0
                                    ? {
                                          label: y.intl.string(v.default["And6/+"]),
                                          value: c.components.join(" \u203A "),
                                          code: !0,
                                      }
                                    : null,
                                null != c.source
                                    ? { label: y.intl.string(v.default["H/Pxsz"]), value: c.source, code: !0 }
                                    : null,
                                {
                                    label: y.intl.string(v.default.oWB3OQ),
                                    value: "" !== c.signals ? c.signals : void 0,
                                },
                                { label: y.intl.string(v.default["5faAgw"]), value: c.classes, code: !0 },
                                "" !== c.tokens
                                    ? {
                                          label: y.intl.string(v.default.h3oYQm),
                                          value: c.tokens.split(" \xb7 ").join("\n"),
                                          code: !0,
                                      }
                                    : null,
                                { label: y.intl.string(v.default.cJKwYv), value: c.path, code: !0 },
                                { label: y.intl.string(v.default.UGurRh), value: c.route, code: !0 },
                            ].filter((e) => null != e),
                        }),
                    ],
                }),
            ],
        }),
    });
}
