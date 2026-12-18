var i = n(477900);
n(582128);
var l = n(646514),
    s = n(812993),
    r = n(941329),
    a = n(146630);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { mentionsCount: t, isMentionLowImportance: n, channelId: o } = e,
                d = (0, r.A)({ channelId: o }, t, n);
            return (0, i.jsx)("div", {
                className: a.R,
                "aria-hidden": !0,
                children: (0, i.jsx)(s.hV, {
                    count: t,
                    style: d?.textStyle,
                    color:
                        d?.background ??
                        (n ? l.A.colors.BACKGROUND_MOD_STRONG.css : l.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
                }),
            });
        },
    },
);
