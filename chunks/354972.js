var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(646514),
    o = n(834730),
    u = n(305866),
    c = n(265872),
    d = n(939249),
    m = n(460905),
    p = n(577383),
    h = n(830314),
    C = n(888955),
    f = n(652215),
    E = n(307731),
    S = n(792996),
    g = n(290484);
let I = { section: f.JJy.VOICE_CHANNEL_EFFECTS_EMOJI_PICKER, openPopoutType: "gift_effect_emoji_picker" },
    y = E.EmojiIntention.GIFT;
function A(e) {
    return (0, l.jsxs)("div", {
        className: g.ZC,
        children: [
            (0, l.jsxs)("div", {
                className: g.Ry,
                children: [
                    (0, l.jsx)(o.E, { variant: "body-md/semibold", children: S.intl.string(S.t.Hl2Ige) }),
                    (0, l.jsx)(o.E, { variant: "body-sm/normal", children: S.intl.string(S.t.stGFA3) }),
                ],
            }),
            e,
        ],
    });
}
function P(e) {
    let { closePopout: t, onSelectEmoji: n } = e;
    return (0, h.G)("gift_emoji")
        ? (0, l.jsx)(C.A, {
              analyticsOverride: I,
              closePopout: t,
              onSelectEmoji: n,
              pickerIntention: y,
              showAddEmojiButton: !1,
              headerLead: { title: S.intl.string(S.t.Hl2Ige), subtitle: S.intl.string(S.t.stGFA3) },
          })
        : (0, l.jsx)(u.l, {
              children: (0, l.jsx)(p.default, {
                  analyticsOverride: I,
                  closePopout: t,
                  onSelectEmoji: n,
                  wrapper: "div",
                  pickerIntention: y,
                  showAddEmojiButton: !1,
                  renderHeader: A,
                  headerClassName: g.a8,
                  className: g.vX,
                  listHeaderClassName: g.vX,
                  categoryListClassName: g.jv,
                  searchProps: { accessory: (0, l.jsx)(l.Fragment, {}) },
              }),
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { setEmojiConfetti: t, emojiConfetti: n } = e,
                [r, u] = i.useState(!1),
                p = i.useRef(null),
                h = a()(g.Qq, g.Ow);
            function C(e) {
                let { emoji: n } = e;
                null != t && (t(n), u(!1));
            }
            return (0, l.jsx)(c.Y, {
                targetElementRef: p,
                shouldShow: r,
                position: "bottom",
                align: "left",
                onRequestClose: () => u(!1),
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(P, { closePopout: t, onSelectEmoji: C });
                },
                children: () =>
                    (0, l.jsx)(d.D, {
                        className: a()(g.kL, g.Ow),
                        onClick: () => u(!0),
                        innerRef: p,
                        children:
                            n?.name == null
                                ? (0, l.jsxs)("div", {
                                      className: g.hQ,
                                      children: [
                                          (0, l.jsx)(m.ReactionIcon, {
                                              size: "custom",
                                              color: s.A.colors.ICON_STRONG,
                                              className: g.mI,
                                              width: 14,
                                              height: 14,
                                          }),
                                          (0, l.jsx)(o.E, {
                                              className: h,
                                              variant: "body-sm/semibold",
                                              lineClamp: 1,
                                              children: S.intl.string(S.t.Hl2Ige),
                                          }),
                                      ],
                                  })
                                : (0, l.jsxs)("div", {
                                      className: g.hQ,
                                      children: [
                                          (0, l.jsx)(o.E, {
                                              className: h,
                                              variant: "body-sm/semibold",
                                              children: null == n.guildId ? n.optionallyDiverseSequence : null,
                                          }),
                                          (0, l.jsx)(o.E, {
                                              className: h,
                                              variant: "body-sm/semibold",
                                              lineClamp: 1,
                                              children: n.name.replace(/_/g, " "),
                                          }),
                                      ],
                                  }),
                    }),
            });
        },
    },
);
