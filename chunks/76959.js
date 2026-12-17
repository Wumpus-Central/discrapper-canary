var t = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    i = n(855986),
    r = n(534890),
    c = n(834730),
    d = n(104171),
    o = n(114166),
    u = n(505527),
    m = n(467073),
    h = n(30492),
    x = n(734057),
    g = n(435470),
    j = n(146587),
    v = n(223139);
n.d(
    s,
    {},
    {
        $k: function (e) {
            let { channel: s, iconSize: n, showReadState: l = !1 } = e,
                { messageCountText: i, unreadCount: d } = (0, g.k6)(s);
            return (0, t.jsxs)("div", {
                className: a()(v.Mv, { [v.hT]: l && null == d }),
                children: [
                    (0, t.jsx)("span", {
                        className: v.SZ,
                        children: (0, t.jsx)(r.ChatIcon, {
                            size: "custom",
                            color: "currentColor",
                            width: n,
                            height: n,
                        }),
                    }),
                    "number" == typeof i
                        ? (0, t.jsx)(o.A, { value: i, digitWidth: 9, className: v.gv })
                        : (0, t.jsx)("div", { className: v.gv, children: i }),
                    null == d
                        ? null
                        : (0, t.jsxs)(c.E, {
                              className: v.bU,
                              variant: "body-sm/semibold",
                              color: "text-brand",
                              children: ["(", j.intl.format(j.t.z3PEth, { count: d }), ")"],
                          }),
                ],
            });
        },
        NA: function (e) {
            let { firstMessage: s, channel: n } = e,
                l = (0, i.bG)([x.A], () => x.A.getChannel(n.parent_id)),
                a = (0, g.Ck)(l),
                { disableReactionCreates: r, isLurking: c, isPendingMember: d } = (0, m.A)(n);
            return null == a || r
                ? null
                : (0, t.jsx)(h.q, {
                      className: v.vC,
                      message: s,
                      readOnly: n.isArchivedLockedThread(),
                      useChatFontScaling: !1,
                      isLurking: c,
                      isPendingMember: d,
                      emoji: a,
                      hideCount: !0,
                      count: 0,
                      burst_count: 0,
                      me: !1,
                      me_burst: !1,
                      type: u.v6.NORMAL,
                      emojiSize: "reaction",
                      emojiSizeTooltip: "reaction",
                  });
        },
        cn: function (e) {
            let { firstMessage: s, channel: n } = e,
                l = (0, g.lQ)(s),
                { disableReactionUpdates: a, isLurking: i, isPendingMember: r } = (0, m.A)(n);
            return null == l
                ? null
                : (0, t.jsx)(
                      h.q,
                      {
                          className: v.vC,
                          message: s,
                          readOnly: a || n.isArchivedLockedThread(),
                          isLurking: i,
                          isPendingMember: r,
                          useChatFontScaling: !1,
                          type: l.burst_count > 0 ? u.v6.BURST : u.v6.NORMAL,
                          emojiSize: "reaction",
                          emojiSizeTooltip: "reaction",
                          ...l,
                      },
                      `${l.emoji.id ?? 0}:${l.emoji.name}`,
                  );
        },
        gL: function (e) {
            let { channel: s, userIds: n, facepileRef: l } = e,
                a = (0, g.$I)(s, n);
            return (0, t.jsx)("div", {
                ref: l,
                children: (0, t.jsx)(d.Ay, {
                    className: v.__invalid_facepile,
                    showDefaultAvatarsForNullUsers: !0,
                    guildId: s.guild_id,
                    users: a,
                    max: 5,
                    size: 16,
                    hideMoreUsers: !0,
                    showUserPopout: !0,
                }),
            });
        },
    },
);
