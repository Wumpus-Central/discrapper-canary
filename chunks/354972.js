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
    f = n(780970),
    C = n(652215),
    E = n(307731),
    g = n(146587),
    S = n(290484);
let I = { section: C.JJy.VOICE_CHANNEL_EFFECTS_EMOJI_PICKER, openPopoutType: "gift_effect_emoji_picker" },
    y = E.EmojiIntention.GIFT;
function A(e) {
    return (0, l.jsxs)("div", {
        className: S.ZC,
        children: [
            (0, l.jsxs)("div", {
                className: S.Ry,
                children: [
                    (0, l.jsx)(o.E, { variant: "body-md/semibold", children: g.intl.string(g.t.Hl2Ige) }),
                    (0, l.jsx)(o.E, { variant: "body-sm/normal", children: g.intl.string(g.t.stGFA3) }),
                ],
            }),
            e,
        ],
    });
}
function v(e) {
    let { closePopout: t, onSelectEmoji: n } = e;
    return (0, h.G)("gift_emoji")
        ? (0, l.jsx)(f.A, {
              analyticsOverride: I,
              closePopout: t,
              onSelectEmoji: n,
              pickerIntention: y,
              showAddEmojiButton: !1,
              headerLead: { title: g.intl.string(g.t.Hl2Ige), subtitle: g.intl.string(g.t.stGFA3) },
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
                  headerClassName: S.a8,
                  className: S.vX,
                  listHeaderClassName: S.vX,
                  categoryListClassName: S.jv,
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
                h = a()(S.Qq, S.Ow);
            function f(e) {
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
                    return (0, l.jsx)(v, { closePopout: t, onSelectEmoji: f });
                },
                children: () =>
                    (0, l.jsx)(d.D, {
                        className: a()(S.kL, S.Ow),
                        onClick: () => u(!0),
                        innerRef: p,
                        children:
                            n?.name == null
                                ? (0, l.jsxs)("div", {
                                      className: S.hQ,
                                      children: [
                                          (0, l.jsx)(m.ReactionIcon, {
                                              size: "custom",
                                              color: s.A.colors.ICON_STRONG,
                                              className: S.mI,
                                              width: 14,
                                              height: 14,
                                          }),
                                          (0, l.jsx)(o.E, {
                                              className: h,
                                              variant: "body-sm/semibold",
                                              lineClamp: 1,
                                              children: g.intl.string(g.t.Hl2Ige),
                                          }),
                                      ],
                                  })
                                : (0, l.jsxs)("div", {
                                      className: S.hQ,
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
