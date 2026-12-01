var t = a(477900);
a(582128);
var n = a(113494),
    r = a(782134),
    s = a(116711),
    i = a(657718);
a.d(
    l,
    {},
    {
        D: function (e) {
            let { "aria-label": l, playing: a, ...c } = e,
                { i18n: o } = (0, s.G9)();
            return (0, t.jsx)(i.S, {
                ...c,
                "aria-label": l ?? (a ? o.PAUSE_BUTTON_LABEL : o.PLAY_BUTTON_LABEL),
                icon: a ? n.PauseIcon : r.PlayIcon,
                variant: "overlay-secondary",
                fullWidth: !1,
                rounded: !0,
            });
        },
    },
);
