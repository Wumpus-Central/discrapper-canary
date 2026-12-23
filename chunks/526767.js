var o = i(855986),
    r = i(945810),
    d = i(71393),
    h = i(120234),
    u = i(246338);
i.d(
    t,
    {},
    {
        aq: function (e) {
            return [
                "Build a profile widget for my Discord profile.",
                ...((0, h.VO)(e).length > 0
                    ? ["Read the data from the public source below \u2014 it must be reachable without a login."]
                    : []),
                "Recommend which fields the widget should show and ask me to confirm or edit them before you build.",
                "",
                e,
            ].join("\n");
        },
        rH: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            return (0, o.bG)([d.A, r.Bt], () => t && (0, u.XF)(d.A.getGuildsArray(), e), [e, t]);
        },
    },
);
