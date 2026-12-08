var s = e(477900),
    a = e(582128),
    r = e(503698),
    i = e.n(r),
    o = e(331322),
    c = e(147890),
    t = e(41799);
e.d(
    n,
    {},
    {
        A: function (l) {
            let {
                    projectId: n,
                    coverURL: e,
                    renderCover: r,
                    previewTags: u = !1,
                    icon: d,
                    name: m,
                    description: x,
                    actions: h,
                    footer: v,
                    inModal: p = !1,
                    cardRef: j,
                    onMouseEnter: N,
                    onMouseLeave: A,
                    onClick: C,
                    onMouseDown: f,
                    onContextMenu: g,
                } = l,
                [k, w] = a.useState(null),
                I = null != e && e !== k ? e : null,
                b = null != r || null != I;
            return (0, s.jsxs)("div", {
                ref: j,
                className: i()(t.Nr, { [t.nR]: p }),
                onMouseEnter: N,
                onMouseLeave: A,
                onClick: C,
                onMouseDown: f,
                onContextMenu: g,
                children: [
                    null != r
                        ? r(t.Iv)
                        : null != I
                          ? (0, s.jsx)("img", { alt: "", src: I, className: t.Iv, onError: () => w(I) })
                          : null,
                    (0, s.jsx)(c.A, {
                        projectId: n,
                        size: "md",
                        onCover: b,
                        preview: u,
                        className: i()(t._A, { [t.AZ]: b }),
                    }),
                    (0, s.jsxs)("div", {
                        className: i()(t.Qs, { [t.DU]: b }),
                        children: [
                            (0, s.jsx)("div", { className: t.Kk, children: d }),
                            (0, s.jsxs)(o.B, { gap: 8, children: [m, x] }),
                            h,
                        ],
                    }),
                    v,
                ],
            });
        },
    },
);
