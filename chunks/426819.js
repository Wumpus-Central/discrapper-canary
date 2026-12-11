(n.d(t, { zR: () => eS, Q_: () => ep, Ay: () => eC, Bx: () => eN, zF: () => eg, Gm: () => em }), n(321073));
var i,
    r = n(143133),
    a = n(719641),
    s = n(858760),
    l = n(323073),
    o = n(288254),
    d = n(734057),
    c = n(309010),
    u = n(406704),
    _ = n(747926),
    E = n(774603),
    A = n(980372),
    f = n(435558),
    h = n.n(f),
    I = n(858899),
    p = n(147036),
    m = n(957565),
    g = n(146587);
let T = (0, f.throttle)(() => (0, I.P0)({ text: g.intl.string(g.t["+5kSoW"]), variant: "success" }), 3e3, {
    leading: !0,
    trailing: !1,
});
var S = n(265422),
    N = n(967198),
    C = n(203982),
    O = n(652215),
    R = n(192308),
    y = n(630685),
    L = n(272613),
    b = n(398884),
    D = n(819638),
    v = n(723702),
    P = n(186111),
    M = n(495867),
    U = n(64460),
    w = n(92960),
    G = n(795737),
    x = n(314519),
    k = n(837057),
    F = n(310419),
    B = n(488995),
    V = n(675704),
    H = n(74477),
    j = n(198620);
let W = (0, v.cX)() || (0, v.Sn)();
function Y() {
    return (0, j.t)() && H.A.getConfig({ location: H.R }).enabled;
}
var K = n(806964),
    $ = n(552049),
    z = n(877991),
    X = n(332779),
    q = n(274794),
    Q = n(194482),
    Z = n(251494),
    J = n(82038),
    ee = n(14214),
    et = n(151199),
    en = n(975571),
    ei = n(552992),
    er = n(851109);
let ea = {
    binds: ["mod+shift+e"],
    comboKeysBindGlobal: !0,
    action: h().debounce(
        () => {
            if (C._.hasSubscribers(O.jej.MARK_TOP_INBOX_CHANNEL_READ))
                return (C._.dispatch(O.jej.MARK_TOP_INBOX_CHANNEL_READ), !1);
        },
        100,
        { leading: !0 },
    ),
};
var es = n(478437),
    el = n(367513),
    eo = n(604681),
    ed = n(628983),
    ec = n(741534),
    eu = n(527212),
    e_ = n(799704),
    eE = n(513291),
    eA = n(674272),
    ef = n(431804),
    eh = n(406975),
    eI = n(290782),
    ep =
        (((i = {}).NAVIGATION = "NAVIGATION"),
        (i.TABS = "TABS"),
        (i.CHAT = "CHAT"),
        (i.VOICE_AND_VIDEO = "VOICE_AND_VIDEO"),
        (i.MISCELLANEOUS = "MISCELLANEOUS"),
        (i.MESSAGE = "MESSAGE"),
        (i.DND = "DND"),
        i);
function em(e) {
    switch (e) {
        case "NAVIGATION":
            return g.intl.string(g.t["yGE+jg"]);
        case "TABS":
            return g.intl.string(g.t["4nzdSy"]);
        case "VOICE_AND_VIDEO":
            return g.intl.string(g.t.bI8F5u);
        case "CHAT":
            return g.intl.string(g.t.hDhbb3);
        case "MISCELLANEOUS":
            return g.intl.string(g.t.cBdwqs);
        case "MESSAGE":
            return g.intl.string(g.t["5fpmX9"]);
        case "DND":
            return g.intl.string(g.t["69j6+4"]);
    }
}
function eg(e) {
    switch (e) {
        case "MESSAGE":
            return g.intl.string(g.t.iepGDn);
        case "DND":
            return g.intl.string(g.t.LBsB0a);
        default:
            return;
    }
}
function eT() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t.map((e) => {
        let t = eS[e];
        if (null == t) throw Error(`getBindsFor(...): No bind for ${t}`);
        return t.binds[0];
    });
}
let eS = {
    [O.IWg.SERVER_NEXT]: Q.yx,
    [O.IWg.SERVER_PREV]: Q.yv,
    [O.IWg.CHANNEL_NEXT]: A.kF,
    [O.IWg.CHANNEL_PREV]: A.Oc,
    [O.IWg.NAVIGATE_BACK]: A.GY,
    [O.IWg.NAVIGATE_FORWARD]: A.M$,
    [O.IWg.UNREAD_NEXT]: eE.mH,
    [O.IWg.UNREAD_PREV]: eE.US,
    [O.IWg.MENTION_CHANNEL_NEXT]: eE.BD,
    [O.IWg.MENTION_CHANNEL_PREV]: eE.X8,
    [O.IWg.TOGGLE_PREVIOUS_GUILD]: A.Fv,
    [O.IWg.JUMP_TO_GUILD]: U.J,
    [O.IWg.SUBMIT]: Z.X,
    [O.IWg.TEXTAREA_FOCUS]: J.c,
    [O.IWg.MARK_CHANNEL_READ]: w.Df,
    [O.IWg.MARK_SERVER_READ]: G.P,
    [O.IWg.TOGGLE_CHANNEL_PINS]: {
        binds: ["mod+p"],
        comboKeysBindGlobal: !0,
        action: () => !(P.A.hasLayers() || (0, R.ue)()) && (C._.dispatch(O.jej.TOGGLE_CHANNEL_PINS), !1),
    },
    [O.IWg.TOGGLE_INBOX]: {
        binds: ["mod+i"],
        comboKeysBindGlobal: !0,
        action: () =>
            !(P.A.getLayers().length > 0 || (0, R.ue)()) &&
            (!(function () {
                let { notificationCenterVariant: e } = (0, er.GE)({ location: "TOGGLE_INBOX" });
                if ("sidebar" !== e) return;
                let t = c.Ay.getChannelId(),
                    n = d.A.getChannel(t);
                window.location.pathname.startsWith(O.BVt.CHANNEL(O.gNP)) && null != n
                    ? (0, S.i)(n.guild_id, t)
                    : (0, S.a)(O.BVt.CHANNEL(O.gNP, t ?? void 0));
            })(),
            C._.dispatch(O.jej.TOGGLE_INBOX),
            !1),
    },
    [O.IWg.MARK_TOP_INBOX_CHANNEL_READ]: ea,
    [O.IWg.TOGGLE_USERS]: {
        binds: ["mod+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = N.A.getGuildId(),
                t = c.Ay.getChannelId(e),
                n = d.A.getChannel(t),
                i = null != t && n?.isVocalThread() === !0 && ed.A.getUserParticipantCount(t) > 0;
            if (null != t && null != n && (n.type === es.r.GUILD_VOICE || i))
                return (el.A.updateChatOpen(t, !ed.A.getChatOpen(t)), !1);
            if (null != t && null != n && n.type === es.r.DM) {
                let e = e_.Ay.getSection(t, n?.isDM()),
                    i = (0, eu.AP)(n.getRecipientId()),
                    r = e === O.YvQ.PROFILE;
                return (
                    (0, ec.am)({ displayProfile: i, isProfileOpen: !r }), eo.A.toggleUserProfileSidebarSection(), !1
                );
            }
            return (eo.A.toggleMembersSection(), !1);
        },
    },
    [O.IWg.TOGGLE_HELP]: {
        binds: ["mod+shift+h", "f1"],
        comboKeysBindGlobal: !0,
        action: () => (window.open(en.C), !1),
    },
    [O.IWg.VIBE_WITH_WUMPUS]: {
        binds: ["mod+alt+shift+w"],
        comboKeysBindGlobal: !0,
        action: () => ((0, eA.A)({ source: ef.y.KEYBIND }), !1),
    },
    [O.IWg.TOGGLE_MUTE]: ee.VT,
    [O.IWg.TOGGLE_DEAFEN]: ee.rR,
    [O.IWg.TOGGLE_CATEGORY_COLLAPSED]: et.y,
    [O.IWg.SEARCH_SOUNDBOARD]: {
        binds: ["mod+shift+b"],
        comboKeysBindGlobal: !0,
        action: () => (C._.dispatch(O.jej.TOGGLE_SOUNDBOARD), !1),
    },
    [O.IWg.SCROLL_UP]: $.U5,
    [O.IWg.SCROLL_DOWN]: $.fz,
    [O.IWg.QUICKSWITCHER_SHOW]: V.R,
    [O.IWg.CREATE_DM_GROUP]: {
        binds: ["mod+shift+t"],
        comboKeysBindGlobal: !0,
        action: () => (null != N.A.getGuildId() && (0, S.i)(O.ME), C._.safeDispatch(O.jej.TOGGLE_DM_CREATE), !1),
    },
    [O.IWg.CREATE_THREAD]: {
        binds: ["mod+shift+alt+n"],
        comboKeysBindGlobal: !0,
        action() {
            let e,
                t = ((e = d.A.getChannel(c.Ay.getChannelId())), e?.isThread() === !0 ? d.A.getChannel(e.parent_id) : e);
            return (
                !(null == t || t.isForumLikeChannel() || (0, l.qR)(t) || (0, o.BV)(t)) &&
                (!!(0, u.D1)(t) || !!(0, u.vy)(t)) &&
                ((0, _.Tv)(t, void 0, "Keyboard Shortcut"), !1)
            );
        },
    },
    [O.IWg.OPEN_CHANNEL_TAB]: a.T3,
    [O.IWg.CLOSE_CHANNEL_TAB]: a.nK,
    [O.IWg.TOGGLE_CHANNEL_TAB_PIN]: a.P$,
    [O.IWg.MOVE_CHANNEL_TAB_EARLIER]: a.VT,
    [O.IWg.MOVE_CHANNEL_TAB_LATER]: a.$J,
    [O.IWg.JUMP_TO_CHANNEL_TAB]: a.hH,
    [O.IWg.SEARCH_EMOJIS]: z.L,
    [O.IWg.SEARCH_GIFS]: X.T,
    [O.IWg.SEARCH_STICKERS]: q.w,
    [O.IWg.TOGGLE_HOTKEYS]: ei.z,
    [O.IWg.JUMP_TO_FIRST_UNREAD]: x.s,
    [O.IWg.CREATE_GUILD]: {
        binds: ["mod+shift+n"],
        comboKeysBindGlobal: !0,
        action() {
            if ((0, R.kB)(D.fc)) L.A.updateCreateGuildModal({ slide: D.oS.JOIN_GUILD, location: "Keyboard Shortcut" });
            else {
                let e = !(0, b.Sn)() && (0, y.i)("guild_list_add_server");
                L.A.openCreateGuildModal({ location: "Keyboard Shortcut", joinFirst: e });
            }
        },
    },
    [O.IWg.UPLOAD_FILE]: {
        binds: ["mod+shift+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = d.A.getChannel(c.Ay.getChannelId());
            return (null == e || e.isManaged() || C._.dispatch(O.jej.UPLOAD_FILE, { channelId: e.id }), !1);
        },
    },
    [O.IWg.RECORD_VOICE_MESSAGE]: {
        binds: W ? ["ctrl+shift+d"] : ["alt+r"],
        comboKeysBindGlobal: !0,
        action(e) {
            if (!(e.repeat || P.A.hasLayers() || (0, R.ue)()) && C._.hasSubscribers(O.jej.RECORD_VOICE_MESSAGE))
                return (C._.dispatchToLastSubscribed(O.jej.RECORD_VOICE_MESSAGE), !1);
        },
    },
    [O.IWg.RETURN_TO_AUDIO_CHANNEL]: K.u,
    [O.IWg.CALL_ACCEPT]: E.Yo,
    [O.IWg.CALL_START]: E.OX,
    [O.IWg.FOCUS_SEARCH]: {
        binds: ["mod+f", "mod+shift+f"],
        comboKeysBindGlobal: !0,
        action(e, t) {
            if (P.A.hasLayers() || (0, R.ue)()) return;
            let n = !t.includes("shift");
            return (C._.dispatch(O.jej.FOCUS_SEARCH, { prefillCurrentChannel: n }), !1);
        },
    },
    [O.IWg.JUMP_TO_CURRENT_CALL]: {
        binds: ["mod+shift+alt+v"],
        comboKeysBindGlobal: !0,
        action(e) {
            (e.preventDefault(), e.stopPropagation());
            let t = M.A.getGuildId(),
                n = M.A.getChannelId();
            return (null != n && (0, S.i)(t ?? O.ME, n), !1);
        },
    },
    [O.IWg.ZOOM_IN]: eh.Ur,
    [O.IWg.ZOOM_OUT]: eh.hU,
    [O.IWg.ZOOM_RESET]: eh.O$,
    [O.IWg.OPEN_APP_DIRECTORY]: {
        binds: ["mod+ctrl+a"],
        comboKeysBindGlobal: !0,
        action() {
            let e = N.A.getGuildId() ?? void 0;
            (0, k.transitionToGlobalDiscovery)({
                tab: B.GlobalDiscoveryTab.APPS,
                newSessionState: { guildId: e ?? null, entrypoint: { name: F.sW.KEYBOARD_SHORTCUT } },
            });
        },
    },
    [O.IWg.BROWSER_DEVTOOLS]: {
        binds: ["mod+alt+i"],
        comboKeysBindGlobal: !0,
        action(e) {
            if ((0, v.HZ)() && "discord.com" === location.host) return (e.preventDefault(), e.stopPropagation(), !1);
        },
    },
    [O.IWg.OPEN_CONTEXT_MENU]: {
        binds: ["shift+f10"],
        comboKeysBindGlobal: !0,
        action() {
            let e = document.activeElement;
            return (
                null != e &&
                e !== document.body &&
                (e.dispatchEvent(
                    new MouseEvent("contextmenu", {
                        bubbles: !0,
                        cancelable: !0,
                        view: window,
                        clientX: 0,
                        clientY: 0,
                    }),
                ),
                !1)
            );
        },
    },
    [O.IWg.COPY_CHANNEL_LINK]: {
        binds: ["mod+shift+l"],
        comboKeysBindGlobal: !0,
        action() {
            let e = c.Ay.getChannelId();
            if (null == e) return !1;
            let t = d.A.getChannel(e);
            if (null == t) return !1;
            let n = d.A.getChannel(t.parent_id),
                i = (0, p.af)(t, n);
            return ((0, m.C)(i, T), !1);
        },
    },
};
function eN() {
    let e = [
        {
            description: g.intl.string(g.t.bx4Uyz),
            binds: eT(O.IWg.SERVER_PREV, O.IWg.SERVER_NEXT),
            group: "NAVIGATION",
        },
        {
            description: g.intl.string(g.t["+Wem6h"]),
            binds: eT(O.IWg.CHANNEL_PREV, O.IWg.CHANNEL_NEXT),
            group: "NAVIGATION",
        },
        {
            description: g.intl.string(g.t["+2fcdz"]),
            binds: eT(O.IWg.NAVIGATE_BACK, O.IWg.NAVIGATE_FORWARD),
            group: "NAVIGATION",
        },
        {
            description: g.intl.string(g.t.eVmj1H),
            binds: eT(O.IWg.UNREAD_PREV, O.IWg.UNREAD_NEXT),
            group: "NAVIGATION",
        },
        {
            description: g.intl.string(g.t.EcqS7Y),
            binds: eT(O.IWg.MENTION_CHANNEL_PREV, O.IWg.MENTION_CHANNEL_NEXT),
            group: "NAVIGATION",
        },
        { description: g.intl.string(g.t["4I3pwW"]), binds: eT(O.IWg.JUMP_TO_CURRENT_CALL), group: "NAVIGATION" },
        { description: g.intl.string(g.t.Bqss72), binds: eT(O.IWg.TOGGLE_PREVIOUS_GUILD), group: "NAVIGATION" },
        { description: g.intl.string(g.t.yYsRlD), binds: eT(O.IWg.QUICKSWITCHER_SHOW), group: "NAVIGATION" },
        { description: g.intl.string(g.t.O7ouXO), binds: eT(O.IWg.CREATE_GUILD), group: "NAVIGATION", groupEnd: !0 },
        { description: g.intl.string(g.t.Lns0Fc), binds: ["mod+d"], group: "DND" },
        { description: g.intl.string(g.t.dmMqay), binds: ["up", "down"], group: "DND" },
        { description: g.intl.string(g.t["cs/HVH"]), binds: ["spacebar", "enter"], group: "DND" },
        { description: g.intl.string(g.t["1ioMJQ"]), binds: ["esc"], group: "DND", groupEnd: !0 },
        { description: g.intl.string(g.t.UaXAPx), binds: eT(O.IWg.MARK_SERVER_READ), group: "CHAT" },
        { description: g.intl.string(g.t["5X9vFj"]), binds: eT(O.IWg.MARK_CHANNEL_READ), group: "CHAT" },
        { description: g.intl.string(g.t.wxQFsl), binds: eT(O.IWg.CREATE_DM_GROUP), group: "CHAT" },
        { description: g.intl.string(g.t["ZxGD+G"]), binds: eT(O.IWg.CREATE_THREAD), group: "CHAT" },
        { description: g.intl.string(g.t["C+XV7f"]), binds: eT(O.IWg.TOGGLE_CHANNEL_PINS), group: "CHAT" },
        { description: g.intl.string(g.t["Q+YV/T"]), binds: eT(O.IWg.TOGGLE_INBOX), group: "CHAT" },
        { description: g.intl.string(g.t["YEjV+W"]), binds: eT(O.IWg.MARK_TOP_INBOX_CHANNEL_READ), group: "CHAT" },
        { description: g.intl.string(g.t.AcBI9S), binds: eT(O.IWg.TOGGLE_USERS), group: "CHAT" },
        { description: g.intl.string(g.t.JoxNnl), binds: eT(O.IWg.SEARCH_EMOJIS), group: "CHAT" },
        { description: g.intl.string(g.t["3PHxo8"]), binds: eT(O.IWg.SEARCH_GIFS), group: "CHAT" },
        { description: g.intl.string(g.t.YFl7eb), binds: eT(O.IWg.SEARCH_STICKERS), group: "CHAT" },
        { description: g.intl.string(g.t.L3RYYJ), binds: eT(O.IWg.SCROLL_UP, O.IWg.SCROLL_DOWN), group: "CHAT" },
        { description: g.intl.string(g.t["3HAurM"]), binds: eT(O.IWg.JUMP_TO_FIRST_UNREAD), group: "CHAT" },
        { description: g.intl.string(g.t.rrYBEu), binds: eT(O.IWg.TEXTAREA_FOCUS), group: "CHAT" },
        { description: g.intl.string(g.t.Wknt9M), binds: eT(O.IWg.RECORD_VOICE_MESSAGE), group: "CHAT", predicate: Y },
        { description: g.intl.string(g.t.sUJlPL), binds: eT(O.IWg.UPLOAD_FILE), group: "CHAT" },
        { description: g.intl.string(g.t["A+Fv0R"]), binds: eT(O.IWg.COPY_CHANNEL_LINK), group: "CHAT", groupEnd: !0 },
        { description: g.intl.string(g.t.tL6eVW), binds: eT(O.IWg.TOGGLE_MUTE), group: "VOICE_AND_VIDEO" },
        { description: g.intl.string(g.t["QXe/7T"]), binds: eT(O.IWg.TOGGLE_DEAFEN), group: "VOICE_AND_VIDEO" },
        { description: g.intl.string(g.t.d6UIii), binds: eT(O.IWg.CALL_ACCEPT), group: "VOICE_AND_VIDEO" },
        { description: g.intl.string(g.t.IcEW06), binds: eT(O.IWg.MARK_CHANNEL_READ), group: "VOICE_AND_VIDEO" },
        { description: g.intl.string(g.t.WN2dsS), binds: eT(O.IWg.CALL_START), group: "VOICE_AND_VIDEO", groupEnd: !0 },
        { description: g.intl.string(g.t.rUK0kk), binds: eT(O.IWg.SEARCH_SOUNDBOARD), group: "VOICE_AND_VIDEO" },
        { description: g.intl.string(g.t.vkGkSn), binds: eT(O.IWg.TOGGLE_HELP), group: "MISCELLANEOUS" },
        { description: g.intl.string(g.t.FJvZ87), binds: eT(O.IWg.FOCUS_SEARCH), group: "MISCELLANEOUS" },
        { description: g.intl.string(g.t["FiWl/T"]), binds: eT(O.IWg.OPEN_CONTEXT_MENU), group: "MISCELLANEOUS" },
        { description: g.intl.string(g.t.HnNtEI), binds: ["h+h+right+n+k"], group: "MISCELLANEOUS", groupEnd: !0 },
        { description: g.intl.string((0, r.dU)(g.t.fsBWmS, eI.default["1oZAMF"])), binds: ["e"], group: "MESSAGE" },
        {
            description: g.intl.string((0, r.dU)(g.t.xwMqD7, eI.default["p4zl+q"])),
            binds: ["backspace"],
            group: "MESSAGE",
        },
        { description: g.intl.string((0, r.dU)(g.t.CvQ18w, eI.default.wDVhGx)), binds: ["p"], group: "MESSAGE" },
        { description: g.intl.string((0, r.dU)(g.t.lfIHs4, eI.default.FVI1xH)), binds: ["plus"], group: "MESSAGE" },
        { description: g.intl.string(g.t["5IEsGx"]), binds: ["r"], group: "MESSAGE" },
        { description: g.intl.string(g.t.zSyDdA), binds: ["f"], group: "MESSAGE" },
        { description: g.intl.string((0, r.dU)(g.t.yGLjXF, eI.default.nb0XvB)), binds: ["s"], group: "MESSAGE" },
        { description: g.intl.string((0, r.dU)(g.t.JrGD7E, eI.default.AJDWNe)), binds: ["mod+c"], group: "MESSAGE" },
        {
            description: g.intl.string((0, r.dU)(g.t.RpE9k7, eI.default.DFqV7a)),
            binds: ["alt+enter"],
            group: "MESSAGE",
        },
        { description: g.intl.string(g.t.rrYBEu), binds: ["escape"], group: "MESSAGE", groupEnd: !0 },
        { description: g.intl.string(g.t.z9c6mt), binds: eT(O.IWg.VIBE_WITH_WUMPUS), group: "MISCELLANEOUS" },
    ];
    return (
        (0, s.Z6)("getDefaultLayoutContent") &&
            e.push(
                { description: g.intl.string(g.t.yAZgxF), binds: eT(O.IWg.OPEN_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.Zv4BCi), binds: eT(O.IWg.CLOSE_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.S59LxB), binds: eT(O.IWg.TOGGLE_CHANNEL_TAB_PIN), group: "TABS" },
                { description: g.intl.string(g.t.vyFDEI), binds: ["ctrl+shift+tab", "ctrl+tab"], group: "TABS" },
                {
                    description: g.intl.string(g.t.K8p7An),
                    binds: [a.hH.binds["0"], a.hH.binds["8"]],
                    group: "TABS",
                    groupEnd: !0,
                },
            ),
        e
    );
}
let eC = eS;
