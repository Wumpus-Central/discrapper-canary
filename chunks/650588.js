var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(646514),
    o = n(834730),
    u = n(265872),
    c = n(305866),
    d = n(939249),
    m = n(7807),
    p = n(807348),
    h = n(549695),
    f = n(146587),
    C = n(649028);
let E = [54, 8, 8, 8];
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onSelect: t, sound: n } = e,
                [r, g] = i.useState(!1),
                S = i.useRef(null),
                I = a()(C.Qq, C.Ow);
            function y(e) {
                (g(!1), t?.(e));
            }
            function A(e) {
                return (0, l.jsxs)("div", {
                    className: C.Ry,
                    children: [
                        (0, l.jsxs)("div", {
                            className: C.__invalid_customGiftHeaderText,
                            children: [
                                (0, l.jsx)(o.E, { variant: "body-md/semibold", children: f.intl.string(f.t.aThJz8) }),
                                (0, l.jsx)(o.E, { variant: "body-sm/normal", children: f.intl.string(f.t.stGFA3) }),
                            ],
                        }),
                        (0, l.jsx)("div", { className: C.$H, children: e }),
                    ],
                });
            }
            return (0, l.jsx)(u.Y, {
                targetElementRef: S,
                shouldShow: r,
                position: "bottom",
                align: "left",
                onRequestClose: () => g(!1),
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(c.l, {
                        children: (0, l.jsx)(h.A, {
                            suppressPlaySound: !0,
                            shouldShowLockedSounds: !1,
                            guildId: null,
                            channel: null,
                            onClose: t,
                            onSelect: y,
                            analyticsSource: "gift soundboard",
                            soundButtonOverlay: p.If.ADD,
                            listPadding: E,
                            renderHeader: A,
                            defaultSoundsOnly: !0,
                        }),
                    });
                },
                children: () =>
                    (0, l.jsx)(d.D, {
                        className: a()(C.kL, C.Ow),
                        onClick: () => g(!0),
                        innerRef: S,
                        children:
                            null == n
                                ? (0, l.jsxs)("div", {
                                      className: C.hQ,
                                      children: [
                                          (0, l.jsx)(m.SoundboardIcon, {
                                              size: "custom",
                                              color: s.A.colors.ICON_STRONG,
                                              className: C.tc,
                                              width: 14,
                                              height: 14,
                                          }),
                                          (0, l.jsx)(o.E, {
                                              className: I,
                                              variant: "body-sm/semibold",
                                              lineClamp: 1,
                                              children: f.intl.string(f.t.aThJz8),
                                          }),
                                      ],
                                  })
                                : (0, l.jsxs)("div", {
                                      className: C.hQ,
                                      children: [
                                          (0, l.jsx)(o.E, {
                                              className: I,
                                              variant: "body-sm/semibold",
                                              lineClamp: 1,
                                              children: n.emojiName,
                                          }),
                                          (0, l.jsx)(o.E, {
                                              className: I,
                                              variant: "body-sm/semibold",
                                              lineClamp: 1,
                                              children: n.name,
                                          }),
                                      ],
                                  }),
                    }),
            });
        },
    },
);
