var t = c(73153),
    u = c(951178);
c.d(
    p,
    {},
    {
        D: function (s, p) {
            t.h.dispatch({ type: "CONJURE_COPY_WIDGET_OFFER_SET", applicationId: s, offered: p });
        },
        k: function (s) {
            return s?.supported_surfaces?.includes(u.q7.PROFILE_WIDGET) ?? !1;
        },
    },
);
