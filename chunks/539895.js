let i;
n(938796);
var l = n(855986),
    u = n(73153),
    d = n(574332),
    r = n(21599),
    o = n(346542),
    s = n(976860),
    c = n(95701),
    a = n(46653),
    A = n(734057),
    v = n(696451),
    f = n(71393),
    _ = n(299091),
    g = n(576705),
    I = n(994500),
    h = n(287809),
    S = n(537975),
    E = n(253400),
    m = n(652215),
    N = n(746080);
let C = m.BRT.APP,
    w = !1,
    O = !1,
    R = null,
    T = null,
    y = null;
function L() {
    w = !0;
}
class V extends l.Ay.Store {
    static displayName = "InviteModalStore";
    initialize() {
        this.waitFor(a.default, A.A, v.Ay, f.A, _.A, g.A, I.A, h.default);
    }
    isOpen() {
        let e = __OVERLAY__ ? m.BRT.OVERLAY : m.BRT.APP;
        return !!(w && null != y && C === e);
    }
    getProps() {
        return {
            invite: y?.invite ?? null,
            transientResolveFailure: y?.transientResolveFailure ?? !1,
            error: null != i && "" !== i ? i : null,
            submitting: O,
            invite_instance_id: R,
        };
    }
    getInviteKey() {
        return T;
    }
}
let k = new V(u.h, {
    OVERLAY_INITIALIZE: L,
    CONNECTION_OPEN: L,
    CONNECTION_CLOSED: function () {
        w = !1;
    },
    INVITE_MODAL_OPEN: function (e) {
        let t = e.invite;
        if (null == t) return !1;
        if (t.state !== m.elq.EXPIRED && t.state !== m.elq.BANNED && t.state !== m.elq.ERROR) {
            let { channel: n, guild: i } = t;
            if (null == n) return !1;
            if ((0, c.MK)(n.type)) {
                if (null != A.A.getChannel(n.id)) return ((0, s.uh)(m.ME, n.id), E.Ay.focus(), !1);
            } else {
                if (null == i) return !1;
                if (null != f.A.getGuild(i.id) && !(0, o.G4)(t)) {
                    let n = !1;
                    if (null != t.roles && t.roles.length > 0) {
                        let e = a.default.getId(),
                            l = v.Ay.getMember(i.id, e),
                            u = new Set(l?.roles ?? []);
                        n = t.roles.some((e) => !u.has(e.id));
                    }
                    if (!n) {
                        if (
                            (function (e, t) {
                                let { target_channel_id: n, target_message_id: i } = e.invite;
                                if (null == n) return !1;
                                let l = A.A.getChannel(n);
                                return (
                                    !!g.A.can(m.xBc.VIEW_CHANNEL, l) &&
                                    ((0, s.pX)(m.BVt.CHANNEL(t, n, i ?? void 0)), E.Ay.focus(), !0)
                                );
                            })(e, i.id)
                        )
                            return !1;
                        let n = (function (e) {
                            if ((0, o.d4)(e)) return N.VV.ROLE_SUBSCRIPTIONS;
                            let { channel: t } = e;
                            if (null != t) {
                                let e = A.A.getChannel(t.id);
                                if (g.A.can(m.xBc.VIEW_CHANNEL, e)) return t.id;
                            }
                            return null;
                        })(t);
                        return ((0, s.uh)(i.id, n), E.Ay.focus(), !1);
                    }
                }
            }
        }
        if (null != y && y.invite.code === t.code) return !1;
        if (
            (null != y && null != y.resolve && y.resolve(),
            (C = e.context),
            (i = null),
            (O = !1),
            (R = e.invite_instance_id ?? null),
            (T = e.code),
            (y = {
                invite: (function (e) {
                    let {
                            approximate_member_count: t,
                            approximate_presence_count: n,
                            code: i,
                            state: l,
                            target_type: u,
                            target_user: d,
                            target_application: r,
                            type: o,
                            channel: s,
                            guild: c,
                            is_nickname_changeable: a,
                            flags: A,
                            expires_at: v,
                        } = e,
                        f = {
                            code: i,
                            state: l,
                            approximate_member_count: t,
                            approximate_presence_count: n,
                            target_type: u,
                            target_user: d,
                            target_application: r,
                            type: o,
                            is_nickname_changeable: a,
                            flags: A,
                            expires_at: v,
                        };
                    return (
                        null != s && (f.channel = { ...s }),
                        null != c && (f.guild = (0, S.DY)(c)),
                        null != e.inviter && (f.inviter = { ...e.inviter }),
                        null != e.roles && (f.roles = e.roles),
                        f
                    );
                })(t),
                transientResolveFailure: _.A.isTransientResolveFailure(e.code),
                resolve: e.resolve,
            }),
            null != e.received_installation_id)
        ) {
            let t = (0, r.m0)(e.code);
            d.Ay.setReceivedInstallationIdForInviteCode(t, e.received_installation_id);
        }
    },
    INVITE_MODAL_CLOSE: function () {
        ((i = null), (O = !1), (R = null), (T = null), null != y && (y.resolve?.(), (y = null)));
    },
    INVITE_ACCEPT: function () {
        O = !0;
    },
    INVITE_MODAL_ERROR: function (e) {
        let { message: t } = e;
        ((i = t), (O = !1));
    },
});
n.d(t, {}, { A: k });
