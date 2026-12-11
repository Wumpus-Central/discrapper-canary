var i = t(477900);
t(582128);
var l = t(503698),
    s = t.n(l),
    r = t(613412),
    a = t(862482),
    o = t(789645),
    c = t(834730),
    u = t(403581),
    d = t(139286),
    A = t(129230),
    h = t(222643),
    m = t(652215),
    g = t(146587),
    C = t(693517);
function x(e) {
    let { hidden: n, onDismiss: t } = e;
    return (
        (0, d.A)({ type: r.ImpressionTypes.VIEW, name: r.ImpressionNames.HD_STREAMING_POPOUT }, { disableTrack: n }, [
            n,
        ]),
        (0, i.jsxs)("div", {
            className: s()(C.jC, { [C.R]: n }),
            children: [
                (0, i.jsx)("img", {
                    className: C.Sl,
                    src: "https://cdn.discordapp.com/assets/premium/roadblocks/hd_streaming.png",
                    alt: "HD Streaming Nitro Perk",
                }),
                (0, i.jsx)(a.$n, {
                    "data-migration-pending": !0,
                    className: C.b,
                    "aria-label": g.intl.string(g.t.cpT0Cq),
                    look: a.$n.Looks.BLANK,
                    size: a.$n.Sizes.NONE,
                    onClick: () => {
                        (t(), A.default.track(m.HAw.HD_STREAMING_POPOUT_DISMISSED));
                    },
                    children: (0, i.jsx)(o.XSmallIcon, { size: "xs", className: C.ut, color: "white" }),
                }),
                (0, i.jsx)("div", {
                    className: C.Gm,
                    children: (0, i.jsxs)("div", {
                        className: C.op,
                        children: [
                            (0, i.jsx)(c.E, {
                                className: C.aV,
                                variant: "body-sm/medium",
                                children: g.intl.format(g.t.ruvD7i, {}),
                            }),
                            (0, i.jsxs)("div", {
                                className: C.vX,
                                children: [
                                    (0, i.jsx)(u.NitroWheelIcon, { size: "xs" }),
                                    (0, i.jsx)(c.E, {
                                        className: C.aV,
                                        variant: "body-sm/medium",
                                        children: g.intl.string(g.t["BMw+7I"]),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            ],
        })
    );
}
t.d(
    n,
    {},
    {
        b: function (e) {
            let { ...n } = e;
            return (0, i.jsx)(h.x, { ...n, renderComponent: (e) => (0, i.jsx)(x, { ...e }) });
        },
    },
);
