var i = t(477900),
    l = t(582128),
    o = t(855986),
    a = t(452027),
    s = t(954040),
    r = t(862301),
    u = t(834730),
    d = t(565645),
    m = t(414079),
    c = t(713517),
    j = t(375499),
    p = t(298737),
    h = t(808728),
    x = t(730906),
    A = t(307731),
    N = t(146587),
    E = t(411559);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    className: n,
                    guildId: t,
                    error: v,
                    emojiId: C,
                    emojiName: f,
                    isRequiredField: g = !0,
                    shouldUpdateBothEmojiFields: D = !1,
                    setEmojiId: b,
                    setEmojiName: I,
                } = e,
                k = (0, x.A)({ emojiId: C, emojiName: f }),
                y = (0, o.bG)([h.A], () => (null != t ? h.A.getDefaultChannel(t) : null)),
                _ = l.useRef(null),
                { isHoveringOrFocusing: w } = (0, c.A)(_);
            function B() {
                (I(void 0), b(void 0));
            }
            function M(e) {
                (e.stopPropagation(), B());
            }
            let O = l.useMemo(() => {
                    let e = null != C && "" !== C,
                        n = null != f && "" !== f,
                        t = null != k && "" !== k,
                        i = n && !Number.isNaN(parseInt(f)) && !t && !e;
                    return { hasEmojiId: e, hasEmojiName: n, hasEmojiDisplayName: t, isDeletedCustomEmoji: i };
                }, [C, f, k]),
                P = !O.isDeletedCustomEmoji && O.hasEmojiDisplayName;
            return (0, i.jsx)("div", {
                className: n,
                children: (0, i.jsx)(a.D, {
                    required: g,
                    label: N.intl.string(N.t["3BQmiC"]),
                    errorMessage: v ?? void 0,
                    children: (0, i.jsx)(s.Y, {
                        targetElementRef: _,
                        animation: s.Y.Animation.NONE,
                        position: "top",
                        renderPopout: (e) => {
                            let { closePopout: n } = e;
                            return (0, i.jsx)(p.A, {
                                location: "related_emoji_input",
                                closePopout: n,
                                pickerIntention: A.EmojiIntention.SOUNDBOARD,
                                onNavigateAway: n,
                                onSelectEmoji: (e) => {
                                    let { emoji: t, willClose: i } = e,
                                        l = t?.id == null;
                                    (B(), l ? I(t?.optionallyDiverseSequence) : (D && I(t?.name), b(t?.id)), i && n());
                                },
                                guildId: t,
                                channel: y,
                            });
                        },
                        children: (e, n) => {
                            let { isShown: t } = n;
                            return (0, i.jsxs)(r.F, {
                                ...e,
                                className: E.LM,
                                ref: _,
                                children: [
                                    (0, i.jsx)(j.A, {
                                        active: t,
                                        tabIndex: 0,
                                        renderButtonContents:
                                            !O.isDeletedCustomEmoji && (O.hasEmojiId || O.hasEmojiName)
                                                ? () => (0, i.jsx)(d.A, { emojiName: f, emojiId: C })
                                                : null,
                                    }),
                                    (0, i.jsx)(u.E, {
                                        variant: "body-md/normal",
                                        lineClamp: 1,
                                        color: P ? "text-default" : "text-muted",
                                        children: P ? `:${k}:` : N.intl.string(N.t.QTK0TJ),
                                    }),
                                    P && w && (0, i.jsx)(m.A, { ...e, onClick: M }),
                                ],
                            });
                        },
                    }),
                }),
            });
        },
    },
);
