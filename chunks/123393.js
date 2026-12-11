var n = l(477900),
    a = l(582128),
    u = l(855986),
    i = l(858899),
    r = l(192308),
    c = l(597798),
    s = l(143133),
    d = l(734057),
    o = l(624458),
    p = l(513461),
    f = l(146587),
    h = l(290782);
l.d(
    e,
    {},
    {
        W: function (t, e, R, b) {
            let [w, y] = a.useState(!1),
                k = (0, u.bG)([d.A], () => d.A.getChannel(b)),
                v = a.useCallback(() => {
                    (0, i.P0)({ text: f.intl.string((0, s.dU)(f.t.R0RpRX, h.default.cS8bw3)), variant: "critical" });
                }, []),
                C = a.useCallback(async () => {
                    if (!w && null != t && null != e && null != R) {
                        if (null != k) return void c.default.selectPrivateChannel(k.id);
                        y(!0);
                        try {
                            await o.A.createOrEnterJoinRequestInterview(R);
                        } catch {
                            v();
                        } finally {
                            y(!1);
                        }
                    }
                }, [t, R, k, v, w, e]);
            return {
                approveRequest: async function () {
                    if (!w && null != t && null != e && null != R) {
                        y(!0);
                        try {
                            await o.A.updateGuildJoinRequest(t, e, R, p.B5.APPROVED);
                        } catch {
                            v();
                        } finally {
                            y(!1);
                        }
                    }
                },
                rejectRequest: function () {
                    null != t &&
                        null != e &&
                        null != R &&
                        (0, r.mM)(async () => {
                            let { default: a } = await l.e(970685).then(l.bind(l, 867276));
                            return (l) =>
                                (0, n.jsx)(a, {
                                    modalProps: l,
                                    guildId: t,
                                    userId: e,
                                    guildJoinRequestId: R,
                                    onError: v,
                                });
                        });
                },
                submitting: w,
                handleOpenInterview: C,
            };
        },
    },
);
