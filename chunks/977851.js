t(321073);
var i = t(477900),
    l = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(435558),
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
    p = t(108460),
    f = t(693409),
    E = t(652215),
    I = t(146587);
function N(e) {
    let n = (0, o.bG)([g.A], () => !(0, r.isEmpty)(g.A.getTypingUsers(e)), [e]),
        t = (0, o.bG)([m.Ay], () => m.Ay.getVoiceChannelId() === e, [e]),
        { unreadCount: i, mentionCount: l } = (0, o.cf)(
            [h.Ay],
            () => ({ unreadCount: h.Ay.getUnreadCount(e), mentionCount: h.Ay.getMentionCount(e) }),
            [e],
        );
    return { unreadCount: i, mentionCount: l, voiceChannelIsSelected: t, isTyping: n };
}
function j(e) {
    let { className: n, channelId: t } = e,
        { unreadCount: l, mentionCount: s, isTyping: a, voiceChannelIsSelected: r } = N(t);
    return (0, i.jsx)(p.A, { className: n, unreadCount: l, mentionCount: s, isTyping: a, canBadge: r });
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
                    showingClassName: r,
                    onClick: h,
                    inPopout: m,
                    showRequestToSpeakSidebar: g,
                    toggleRequestToSpeakSidebar: p,
                    ...v
                } = e,
                { parentAnalyticsLocation: _ } = (0, u.Ay)(),
                { disabled: S } = v,
                T = l.useRef(null),
                O = (0, o.bG)([d.A], () => d.A.getChatOpen(t), [t]),
                {
                    isShowing: b,
                    unreadCount: y,
                    mentionCount: R,
                } = (function (e) {
                    let { unreadCount: n, mentionCount: t, isTyping: i } = N(e),
                        [s, a] = l.useState(!1);
                    return (
                        l.useEffect(() => {
                            a(n > 0);
                            let e = setTimeout(() => {
                                a(!1);
                            }, x.R);
                            return () => {
                                (clearTimeout(e), a(!1));
                            };
                        }, [n]),
                        { isShowing: s || t > 0 || i, unreadCount: n, mentionCount: t }
                    );
                })(t),
                D = l.useCallback(() => {
                    ((0, A.XJ)(_, A.OP.CHAT, !O), h?.(), !O && g && p?.(), c.A.updateChatOpen(t, !O));
                }, [t, O, h, g, p, _]),
                M = l.useCallback(
                    (e) => {
                        let { className: n } = e;
                        return (0, i.jsx)(j, { className: n, channelId: t });
                    },
                    [t],
                ),
                P = l.useCallback(() => {
                    T.current?.focus();
                }, []);
            (0, C.Vo)({ event: E.jej.FOCUS_CHAT_BUTTON, handler: S ? null : P });
            let [L, U] = l.useState(!1),
                G = l.useCallback(() => {
                    m && U(!0);
                }, [m]);
            ((0, C.Vo)({ event: E.jej.SHOW_TEXT_IN_VOICE_POPOUT_COMING_SOON_TIP, handler: G }),
                l.useEffect(() => {
                    let e;
                    return (
                        L &&
                            (e = setTimeout(() => {
                                U(!1);
                            }, 3e3)),
                        () => {
                            clearTimeout(e);
                        }
                    );
                }, [L]));
            let k = [
                (n = m && S ? I.intl.string(I.t.DPgc5h) : O ? I.intl.string(I.t.nthdxB) : I.intl.string(I.t["5KxXrK"])),
            ];
            return (
                R > 0 && k.push(I.intl.formatToPlainString(I.t["3l1GOx"], { mentionCount: R })),
                y > 0 && k.push(I.intl.string(I.t.x5zAGZ)),
                (0, i.jsx)(f.A, {
                    buttonRef: T,
                    onClick: D,
                    label: n,
                    "aria-label": k.join(", "),
                    iconComponent: M,
                    tooltipPosition: "bottom",
                    wrapperClassName: a()(s, null != r && { [r]: b }),
                    forceTooltipOpen: L,
                    ...v,
                })
            );
        },
    },
);
