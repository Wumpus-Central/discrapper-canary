var i = n(192308),
    r = n(367513),
    a = n(465532),
    s = n(138399),
    l = n(334738),
    o = n(628983),
    d = n(202863),
    c = n(267102),
    u = n(118517),
    _ = n(853145),
    E = n(138298),
    A = n(940382),
    f = n(931664),
    h = n(631576),
    I = n(799704),
    p = n(734057),
    m = n(72314),
    g = n(31717),
    T = n(580745),
    S = n(596344),
    N = n(217366),
    C = n(309010),
    O = n(967198),
    R = n(712687),
    L = n(531685),
    y = n(188567),
    b = n(652215);
function D(e) {
    return {
        binds: ["esc", "shift+pagedown"],
        comboKeysBindGlobal: !0,
        action(t) {
            if (L.A.isElementFullScreen()) return !1;
            if (y._.hasSubscribers(b.jej.CALL_DECLINE)) return (y._.dispatch(b.jej.CALL_DECLINE), !1);
            if (R.A.close()) return !1;
            if (y._.hasSubscribers(b.jej.MEDIA_MODAL_CLOSE)) return (y._.dispatch(b.jej.MEDIA_MODAL_CLOSE), !1);
            if (y._.hasSubscribers(b.jej.CLOSE_GIF_PICKER) && (0, i.ue)() && (0, d.q)("GIFPicker"))
                return (y._.dispatch(b.jej.MODAL_CLOSE), !1);
            let n = (0, c.wp)(t);
            if (n?.hasSubscribers(b.jej.POPOUT_CLOSE)) return (n.dispatch(b.jej.POPOUT_CLOSE), !1);
            if (y._.hasSubscribers(b.jej.CLOSE_GIF_PICKER)) return (y._.dispatch(b.jej.CLOSE_GIF_PICKER), !1);
            if (y._.hasSubscribers(b.jej.MODAL_CLOSE)) return (y._.dispatch(b.jej.MODAL_CLOSE), !1);
            if (y._.hasSubscribers(b.jej.CONVERSATIONS_FOCUS_MODE_CLOSE))
                return (y._.dispatch(b.jej.CONVERSATIONS_FOCUS_MODE_CLOSE), !1);
            if (y._.hasSubscribers(b.jej.SEARCH_RESULTS_CLOSE)) return (y._.dispatch(b.jej.SEARCH_RESULTS_CLOSE), !1);
            if (n?.hasSubscribers(b.jej.POPOUT_CLOSE_AFTER_MODALS))
                return (n.dispatch(b.jej.POPOUT_CLOSE_AFTER_MODALS), !1);
            let a = O.A.getGuildId(),
                s = e ?? C.Ay.getChannelId(a),
                l = p.A.getChannel(s),
                u = I.Ay.getSection(s, l?.isDM()) === b.YvQ.SIDEBAR_CHAT ? I.Ay.getSidebarState(s) : null,
                _ = u?.type === A.PE.VIEW_CHANNEL ? u.channelId : null;
            if (!1 === v(s) || !1 === v(_)) return !1;
            if (y._.hasSubscribers(b.jej.GUILD_ROOM_NOTE_PLACEMENT_CANCEL))
                return (y._.dispatch(b.jej.GUILD_ROOM_NOTE_PLACEMENT_CANCEL), !1);
            if (y._.hasSubscribers(b.jej.GUILD_ROOM_VIDEO_OVERLAY_CLOSE))
                return (y._.dispatch(b.jej.GUILD_ROOM_VIDEO_OVERLAY_CLOSE), !1);
            if (null != s && u?.type === A.PE.CREATE_THREAD) return (E.A.closeChannelSidebar(s), !1);
            let f = P(s),
                h = P(_);
            return (
                null == s || f || h || null == u
                    ? null != s && !f && !1 !== m.A.isAtBottom(s) && o.A.getChatOpen(s)
                        ? r.A.updateChatOpen(s, !1)
                        : y._.dispatch(b.jej.SCROLLTO_PRESENT)
                    : E.A.closeChannelSidebar(s),
                !1
            );
        },
    };
}
function v(e) {
    if (null != e) {
        if (T.A.isEditingAny(e)) return (s.A.endEditMessage(e), !1);
        if (null != _.A.getPendingReply(e)) return ((0, u.Jx)(e), !1);
        if (null != g.A.getScheduledMessage(e)) return (a.A.clearDraft(e, g.C.ScheduledMessage), !1);
        if (null != f.A.getStickerPreview(e, g.C.ChannelMessage)) return ((0, h.x5)(e, g.C.ChannelMessage), !1);
    }
}
function P(e) {
    if (null == e) return !1;
    let t = !1;
    return (
        S.A.getMessages(e).hasMoreAfter && (s.A.jumpToPresent(e, 30), (t = !0)),
        N.Ay.hasUnread(e) &&
            ((0, l.I_)(e, { object: b.ZSU.MARK_CHANNEL_AS_READ_KEYBIND, objectType: b.btD.ACK_MANUAL }), (t = !0)),
        (0, l.fb)(e),
        t
    );
}
let M = D();
n.d(t, {}, { Df: M, LB: D });
