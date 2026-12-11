var i = n(477900);
n(582128);
var r = n(866665),
    a = n(43990),
    s = n(513772);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    activity: t,
                    embeddedActivity: n,
                    user: l,
                    onAction: o,
                    location: d,
                    variant: c = "secondary",
                    size: u = "sm",
                    ..._
                } = e,
                E = (0, s.l)({ activity: t ?? void 0, embeddedActivity: n, user: l, onGameJoin: o, location: d });
            if (null == E) return null;
            let { isJoining: A, handleJoinRequest: f, buttonCTA: h, tooltip: I, isEnabled: p } = E;
            return (0, i.jsx)(
                r.m,
                {
                    text: I,
                    asContainer: !p,
                    children: (0, i.jsx)(a.$, {
                        variant: c,
                        size: u,
                        text: h,
                        onClick: f,
                        disabled: !p,
                        loading: A,
                        fullWidth: !0,
                        ..._,
                    }),
                },
                "join",
            );
        },
    },
);
