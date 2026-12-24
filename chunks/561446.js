var l = n(477900);
n(582128);
var i = n(855986),
    s = n(866665),
    a = n(43990),
    r = n(58736),
    o = n(100663),
    c = n(498642),
    d = n(71393),
    u = n(576705),
    h = n(661191),
    m = n(844944),
    g = n(513461),
    p = n(123393),
    A = n(652215),
    f = n(146587),
    C = n(243226);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, showProfile: n = !1, showTrailingDivider: E = !1 } = e,
                x = h.default.cast(t),
                {
                    joinRequest: S,
                    isModmin: I,
                    guildId: b,
                    maxMembers: y,
                } = (0, i.cf)([m.A, d.A, u.A], () => {
                    let e = m.A.getRequest(x),
                        t = d.A.getGuild(e?.guildId);
                    return {
                        joinRequest: e,
                        isModmin: null != t && u.A.can(A.xBc.KICK_MEMBERS, t),
                        guildId: t?.id,
                        maxMembers: t?.maxMembers,
                    };
                }),
                _ = (0, i.bG)([c.A], () => (null != b ? c.A.getMemberCount(b) : 0)),
                T = null != y && (_ ?? 0) >= y,
                {
                    approveRequest: j,
                    rejectRequest: v,
                    submitting: N,
                } = (0, p.W)(S?.guildId, S?.userId, S?.joinRequestId);
            return null != S && S.applicationStatus === g.B5.SUBMITTED && I
                ? (0, l.jsxs)("div", {
                      className: C.U,
                      children: [
                          (0, l.jsx)(s.m, {
                              text: f.intl.string(f.t.cdPGbE),
                              shouldShow: T,
                              children: (0, l.jsx)(a.$, {
                                  variant: "active",
                                  size: "sm",
                                  text: f.intl.string(f.t.BzjDQJ),
                                  loading: N,
                                  onClick: j,
                                  disabled: T,
                              }),
                          }),
                          (0, l.jsx)(a.$, {
                              variant: "critical-primary",
                              size: "sm",
                              text: f.intl.string(f.t.hDtbsz),
                              onClick: v,
                              disabled: N,
                          }),
                          n &&
                              (0, l.jsx)(a.$, {
                                  onClick: function () {
                                      null != S &&
                                          (0, o.openUserProfileModal)({ userId: S.userId, guildId: S.guildId });
                                  },
                                  variant: "secondary",
                                  size: "sm",
                                  text: f.intl.string(f.t.iXAna6),
                              }),
                          E && (0, l.jsx)(r.Ay.Divider, {}),
                      ],
                  })
                : null;
        },
    },
);
