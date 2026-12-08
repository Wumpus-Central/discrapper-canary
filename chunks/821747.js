var i = t(477900);
t(582128);
var l = t(503698),
    s = t.n(l),
    a = t(855986),
    r = t(827343),
    o = t(384059),
    c = t(20504),
    u = t(24898),
    d = t(824744),
    A = t(723702),
    h = t(447404),
    m = t(609142);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    className: n,
                    iconClassName: t,
                    sliderClassName: l,
                    userId: g,
                    context: C,
                    currentWindow: x = window,
                    location: f,
                } = e,
                { currentVolume: p, muted: E } = (0, a.cf)([u.Ay], () => ({
                    currentVolume: u.Ay.getLocalVolume(g, C),
                    muted: u.Ay.isLocalMute(g, C),
                }));
            return (0, i.jsx)(h.A, {
                children: (0, i.jsx)(c.A, {
                    currentWindow: x,
                    iconClassName: s()(t, m.pd),
                    sliderClassName: l,
                    className: n,
                    value: (0, d.M)(p),
                    muted: E,
                    maxValue: A.isPlatformEmbedded ? 200 : 100,
                    onValueChange: (e) => {
                        (e > 0 && E && r.default.toggleLocalMute(g, C), r.default.setLocalVolume(g, (0, d.w)(e), C));
                    },
                    onToggleMute: () => {
                        (null != f && (0, o.XJ)(f, o.OP.VOLUME, E), r.default.toggleLocalMute(g, C));
                    },
                }),
            });
        },
    },
);
