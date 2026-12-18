var i = n(620632),
    r = n(73153),
    a = n(325909),
    s = n(734057),
    l = n(994500),
    o = n(287809),
    d = n(129230),
    c = n(157559),
    u = n(492366),
    _ = n(597798),
    E = n(652215),
    f = n(146587);
n.d(
    t,
    {},
    {
        A: {
            call(e, t, n, r, a) {
                let s = (n) => {
                    (_.default.selectVoiceChannel(e, t), n && this.ring(e), a?.(e));
                };
                if (null != r) {
                    if (l.A.isBlocked(r)) return;
                    let t = o.default.getUser(r);
                    i.Bo.get({ url: E.Rsh.CALL(e), oldFormErrors: !0, rejectWithError: !0 }).then(
                        (e) => {
                            s(n && e.body.ringable);
                        },
                        () => {
                            (d.default.track(E.HAw.OPEN_POPOUT, { type: "Not Friend", source: "Call" }),
                                c.A.show({
                                    title: f.intl.string(f.t.My50nf),
                                    body: f.intl.format(f.t.IdKo2z, { username: null != t ? t.username : "" }),
                                    confirmText: f.intl.string(f.t["PMsq/b"]),
                                    cancelText: f.intl.string(f.t.BddRzS),
                                    onConfirm() {
                                        u.A.addRelationship({ userId: r, context: { location: "Call" } });
                                    },
                                }));
                        },
                    );
                } else s(n);
            },
            ring(e, t, n) {
                let l = s.A.getChannel(e);
                if (null == l) return;
                let o = (0, a.p)(l),
                    d = E.kvI.CALLABLE.has(l.type);
                o
                    ? i.Bo.post({
                          url: E.Rsh.CALL_RING(e),
                          body: { recipients: t, analytics_location: n },
                          oldFormErrors: !0,
                          rejectWithError: !0,
                      })
                    : d && r.h.dispatch({ type: "CALL_ENQUEUE_RING", channelId: e, recipients: t });
            },
            stopRinging: (e, t) => (
                null == t && r.h.dispatch({ type: "CALL_STOP_RINGING_SELF", channelId: e }),
                i.Bo.post({
                    url: E.Rsh.CALL_STOP_RINGING(e),
                    body: { recipients: t },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                })
            ),
        },
    },
);
