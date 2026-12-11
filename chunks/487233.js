var t = l(477900),
    i = l(582128),
    r = l(855986),
    a = l(919395),
    s = l(468450),
    u = l(696451),
    o = l(841183),
    d = l(84540),
    c = l(836602),
    g = l(342866),
    v = l(569059),
    f = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { user: n, guildId: l, disabled: p, errorMessageId: h } = e,
                b = i.useRef(null),
                {
                    pendingAvatar: m,
                    currentValueA11yLabel: A,
                    a11yHint: I,
                    currentProfileAvatarHash: y,
                    hasMainProfileFallback: C,
                    imageDescription: k,
                } = (function (e, n) {
                    let { pendingAvatar: l, currentProfileAvatarHash: t } = (0, r.cf)(
                            [c.A, u.Ay],
                            () => ({
                                pendingAvatar: c.A.getPendingChanges(n ?? void 0).pendingAvatar,
                                currentProfileAvatarHash: null != n ? u.Ay.getMember(n, e.id)?.avatar : e.avatar,
                            }),
                            [n, e],
                        ),
                        i = null != n,
                        a = null != e.avatar,
                        s = i && a,
                        d = (null === l || (void 0 === l && null == t)) && s;
                    return {
                        pendingAvatar: l,
                        currentValueA11yLabel: (0, o.Fk)(l, t),
                        a11yHint: d ? (0, o.aD)(f.intl.string(f.t["16GpW/"])) : void 0,
                        currentProfileAvatarHash: t,
                        hasMainProfileFallback: s,
                        imageDescription: (0, g.$)(l, t, s),
                    };
                })(n, l),
                x = (0, a.z5)(m, y)
                    ? {
                          onClick: () => {
                              ((0, s.rM)(null, y, (e) => (0, d.p)({ guildId: l ?? void 0, avatar: e })),
                                  (0, a.WU)(C ? "reset" : "remove"));
                          },
                          type: C ? "reset" : "remove",
                          accessibleLabel: f.intl.string(C ? f.t.Y0mxy1 : f.t.twB3fz),
                      }
                    : void 0,
                j = (0, v._)({ guildId: l, returnRef: b });
            return (0, t.jsx)(g.A, {
                buttonRef: b,
                userId: n.id,
                guildId: l,
                avatarChange: m,
                currentValueA11yLabel: A,
                a11yHint: I,
                imageDescription: k,
                variant: "square",
                affordance: x,
                onClick: j,
                "aria-haspopup": "dialog",
                disabled: p,
                errorMessageId: h,
            });
        },
    },
);
