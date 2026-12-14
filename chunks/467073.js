var i = n(855986),
    l = n(229527),
    s = n(870136),
    a = n(857071),
    r = n(406704),
    o = n(696451),
    d = n(834942),
    u = n(576705),
    c = n(707985),
    m = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = e?.guild_id,
                n = (0, i.bG)([d.A], () => null == t || d.A.canChatInGuild(t), [t]),
                p = (0, i.bG)([a.A], () => null != t && a.A.isLurking(t), [t]),
                g = (0, i.bG)([o.Ay], () => null != t && o.Ay.isCurrentUserGuest(t), [t]),
                h = (0, i.bG)([u.A], () => n && u.A.can(m.xBc.ADD_REACTIONS, e), [n, e]),
                A = (0, l.ix)(t),
                [, f] = (0, s.c)(t),
                I = (0, r.Id)(e);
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
                          canAddNewReactions: h,
                          isLurking: p,
                          communicationDisabled: f,
                          isActiveChannelOrUnarchivableThread: I,
                          isAutomodQuarantined: A,
                      }),
                      isLurking: p,
                      isGuest: g,
                      isPendingMember: !1,
                  };
        },
    },
);
