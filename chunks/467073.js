var i = n(855986),
    l = n(229527),
    a = n(870136),
    s = n(857071),
    r = n(406704),
    u = n(696451),
    d = n(834942),
    o = n(576705),
    c = n(707985),
    m = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = e?.guild_id,
                n = (0, i.bG)([d.A], () => null == t || d.A.canChatInGuild(t), [t]),
                g = (0, i.bG)([s.A], () => null != t && s.A.isLurking(t), [t]),
                I = (0, i.bG)([u.Ay], () => null != t && u.Ay.isCurrentUserGuest(t), [t]),
                f = (0, i.bG)([o.A], () => n && o.A.can(m.xBc.ADD_REACTIONS, e), [n, e]),
                p = (0, l.ix)(t),
                [, A] = (0, a.c)(t),
                h = (0, r.Id)(e);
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
                          communicationDisabled: A,
                          isActiveChannelOrUnarchivableThread: h,
                          isAutomodQuarantined: p,
                      }),
                      isLurking: g,
                      isGuest: I,
                      isPendingMember: !1,
                  };
        },
    },
);
