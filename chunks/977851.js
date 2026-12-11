t(321073);
var i = t(477900),
    l = t(582128),
    s = t(503698),
    r = t.n(s),
    a = t(435558),
    o = t(855986),
    c = t(367513),
    u = t(688810),
    d = t(628983),
    A = t(384059),
    h = t(217366),
    m = t(309010),
    g = t(741961),
    C = t(234320),
    x = t(20465),
    f = t(108460),
    p = t(693409),
    E = t(652215),
    I = t(146587);
function j(e) {
    let n = (0, o.bG)([g.A], () => !(0, a.isEmpty)(g.A.getTypingUsers(e)), [e]),
        t = (0, o.bG)([m.Ay], () => m.Ay.getVoiceChannelId() === e, [e]),
        { unreadCount: i, mentionCount: l } = (0, o.cf)(
            [h.Ay],
            () => ({ unreadCount: h.Ay.getUnreadCount(e), mentionCount: h.Ay.getMentionCount(e) }),
            [e],
        );
    return { unreadCount: i, mentionCount: l, voiceChannelIsSelected: t, isTyping: n };
}
function v(e) {
    let { className: n, channelId: t } = e,
        { unreadCount: l, mentionCount: s, isTyping: r, voiceChannelIsSelected: a } = j(t);
    return (0, i.jsx)(f.A, { className: n, unreadCount: l, mentionCount: s, isTyping: r, canBadge: a });
}
t.d(
    n,
    {},
    {
        V: function (e) {
            let n,
                {
                    channelId: t,
                    className: s,
                    showingClassName: a,
                    onClick: h,
                    inPopout: m,
                    showRequestToSpeakSidebar: g,
                    toggleRequestToSpeakSidebar: f,
                    ...N
                } = e,
                { parentAnalyticsLocation: _ } = (0, u.Ay)(),
                { disabled: T } = N,
                S = l.useRef(null),
                b = (0, o.bG)([d.A], () => d.A.getChatOpen(t), [t]),
                {
                    isShowing: y,
                    unreadCount: O,
                    mentionCount: R,
                } = (function (e) {
                    let { unreadCount: n, mentionCount: t, isTyping: i } = j(e),
                        [s, r] = l.useState(!1);
                    return (
                        l.useEffect(() => {
                            r(n > 0);
                            let e = setTimeout(() => {
                                r(!1);
                            }, x.R);
                            return () => {
                                (clearTimeout(e), r(!1));
                            };
                        }, [n]),
                        { isShowing: s || t > 0 || i, unreadCount: n, mentionCount: t }
                    );
                })(t),
                D = l.useCallback(() => {
                    ((0, A.XJ)(_, A.OP.CHAT, !b), h?.(), !b && g && f?.(), c.A.updateChatOpen(t, !b));
                }, [t, b, h, g, f, _]),
                M = l.useCallback(
                    (e) => {
                        let { className: n } = e;
                        return (0, i.jsx)(v, { className: n, channelId: t });
                    },
                    [t],
                ),
                P = l.useCallback(() => {
                    S.current?.focus();
                }, []);
            (0, C.Vo)({ event: E.jej.FOCUS_CHAT_BUTTON, handler: T ? null : P });
            let [L, G] = l.useState(!1),
                k = l.useCallback(() => {
                    m && G(!0);
                }, [m]);
            ((0, C.Vo)({ event: E.jej.SHOW_TEXT_IN_VOICE_POPOUT_COMING_SOON_TIP, handler: k }),
                l.useEffect(() => {
                    let e;
                    return (
                        L &&
                            (e = setTimeout(() => {
                                G(!1);
                            }, 3e3)),
                        () => {
                            clearTimeout(e);
                        }
                    );
                }, [L]));
            let U = [
                (n = m && T ? I.intl.string(I.t.DPgc5h) : b ? I.intl.string(I.t.nthdxB) : I.intl.string(I.t["5KxXrK"])),
            ];
            return (
                R > 0 && U.push(I.intl.formatToPlainString(I.t["3l1GOx"], { mentionCount: R })),
                O > 0 && U.push(I.intl.string(I.t.x5zAGZ)),
                (0, i.jsx)(p.A, {
                    buttonRef: S,
                    onClick: D,
                    label: n,
                    "aria-label": U.join(", "),
                    iconComponent: M,
                    tooltipPosition: "bottom",
                    wrapperClassName: r()(s, null != a && { [a]: y }),
                    forceTooltipOpen: L,
                    ...N,
                })
            );
        },
    },
);
