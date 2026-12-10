var i = n(855986),
    l = n(229527),
    a = n(870136),
    s = n(857071),
    r = n(406704),
    d = n(696451),
    u = n(834942),
    o = n(576705),
    c = n(707985),
    m = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = e?.guild_id,
                n = (0, i.bG)([u.A], () => null == t || u.A.canChatInGuild(t), [t]),
                g = (0, i.bG)([s.A], () => null != t && s.A.isLurking(t), [t]),
                I = (0, i.bG)([d.Ay], () => null != t && d.Ay.isCurrentUserGuest(t), [t]),
                f = (0, i.bG)([o.A], () => n && o.A.can(m.xBc.ADD_REACTIONS, e), [n, e]),
                A = (0, l.ix)(t),
                [, h] = (0, a.c)(t),
                E = (0, r.Id)(e);
            return null == e
                ? {
                      disableReactionReads: !0,
                      disableReactionCreates: !0,
                      disableReactionUpdates: !0,
                      isLurking: !1,
                      isGuest: !1,
                      isPendingMember: !1,
                  }
                : {
                      ...(0, c.A)({
                          channel: e,
                          canChat: n,
                          renderReactions: !0,
                          canAddNewReactions: f,
                          isLurking: g,
                          communicationDisabled: h,
                          isActiveChannelOrUnarchivableThread: E,
                          isAutomodQuarantined: A,
                      }),
                      isLurking: g,
                      isGuest: I,
                      isPendingMember: !1,
                  };
        },
    },
);
