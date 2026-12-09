(n.d(t, { zR: () => eg, Q_: () => eh, Ay: () => eS, Bx: () => eT, zF: () => ep, Gm: () => eI }), n(321073));
var i,
    r = n(719641),
    a = n(858760),
    s = n(323073),
    l = n(288254),
    o = n(734057),
    d = n(309010),
    c = n(406704),
    u = n(747926),
    _ = n(774603),
    E = n(980372),
    A = n(435558),
    f = n.n(A),
    h = n(858899),
    I = n(147036),
    p = n(957565),
    m = n(792996);
let g = (0, A.throttle)(() => (0, h.P0)({ text: m.intl.string(m.t["+5kSoW"]), variant: "success" }), 3e3, {
    leading: !0,
    trailing: !1,
});
var T = n(265422),
    S = n(967198),
    N = n(203982),
    C = n(652215),
    O = n(192308),
    R = n(630685),
    y = n(272613),
    L = n(398884),
    b = n(819638),
    D = n(723702),
    v = n(186111),
    P = n(495867),
    M = n(64460),
    U = n(92960),
    w = n(795737),
    G = n(314519),
    x = n(837057),
    k = n(310419),
    F = n(488995),
    B = n(675704),
    V = n(74477),
    H = n(198620);
let j = (0, D.cX)() || (0, D.Sn)();
function W() {
    return (0, H.t)() && V.A.getConfig({ location: V.R }).enabled;
}
var Y = n(806964),
    K = n(552049),
    $ = n(877991),
    z = n(332779),
    X = n(274794),
    q = n(194482),
    Q = n(251494),
    J = n(82038),
    Z = n(14214),
    ee = n(151199),
    et = n(975571),
    en = n(552992),
    ei = n(851109);
let er = {
    binds: ["mod+shift+e"],
    comboKeysBindGlobal: !0,
    action: f().debounce(
        () => {
            if (N._.hasSubscribers(C.jej.MARK_TOP_INBOX_CHANNEL_READ))
                return (N._.dispatch(C.jej.MARK_TOP_INBOX_CHANNEL_READ), !1);
        },
        100,
        { leading: !0 },
    ),
};
var ea = n(478437),
    es = n(367513),
    el = n(604681),
    eo = n(628983),
    ed = n(741534),
    ec = n(527212),
    eu = n(799704),
    e_ = n(513291),
    eE = n(674272),
    eA = n(431804),
    ef = n(406975),
    eh =
        (((i = {}).NAVIGATION = "NAVIGATION"),
        (i.TABS = "TABS"),
        (i.CHAT = "CHAT"),
        (i.VOICE_AND_VIDEO = "VOICE_AND_VIDEO"),
        (i.MISCELLANEOUS = "MISCELLANEOUS"),
        (i.MESSAGE = "MESSAGE"),
        (i.DND = "DND"),
        i);
function eI(e) {
    switch (e) {
        case "NAVIGATION":
            return m.intl.string(m.t["yGE+jg"]);
        case "TABS":
            return m.intl.string(m.t["4nzdSy"]);
        case "VOICE_AND_VIDEO":
            return m.intl.string(m.t.bI8F5u);
        case "CHAT":
            return m.intl.string(m.t.hDhbb3);
        case "MISCELLANEOUS":
            return m.intl.string(m.t.cBdwqs);
        case "MESSAGE":
            return m.intl.string(m.t["5fpmX9"]);
        case "DND":
            return m.intl.string(m.t["69j6+4"]);
    }
}
function ep(e) {
    switch (e) {
        case "MESSAGE":
            return m.intl.string(m.t.iepGDn);
        case "DND":
            return m.intl.string(m.t.LBsB0a);
        default:
            return;
    }
}
function em() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t.map((e) => {
        let t = eg[e];
        if (null == t) throw Error(`getBindsFor(...): No bind for ${t}`);
        return t.binds[0];
    });
}
let eg = {
    [C.IWg.SERVER_NEXT]: q.yx,
    [C.IWg.SERVER_PREV]: q.yv,
    [C.IWg.CHANNEL_NEXT]: E.kF,
    [C.IWg.CHANNEL_PREV]: E.Oc,
    [C.IWg.NAVIGATE_BACK]: E.GY,
    [C.IWg.NAVIGATE_FORWARD]: E.M$,
    [C.IWg.UNREAD_NEXT]: e_.mH,
    [C.IWg.UNREAD_PREV]: e_.US,
    [C.IWg.MENTION_CHANNEL_NEXT]: e_.BD,
    [C.IWg.MENTION_CHANNEL_PREV]: e_.X8,
    [C.IWg.TOGGLE_PREVIOUS_GUILD]: E.Fv,
    [C.IWg.JUMP_TO_GUILD]: M.J,
    [C.IWg.SUBMIT]: Q.X,
    [C.IWg.TEXTAREA_FOCUS]: J.c,
    [C.IWg.MARK_CHANNEL_READ]: U.Df,
    [C.IWg.MARK_SERVER_READ]: w.P,
    [C.IWg.TOGGLE_CHANNEL_PINS]: {
        binds: ["mod+p"],
        comboKeysBindGlobal: !0,
        action: () => !(v.A.hasLayers() || (0, O.ue)()) && (N._.dispatch(C.jej.TOGGLE_CHANNEL_PINS), !1),
    },
    [C.IWg.TOGGLE_INBOX]: {
        binds: ["mod+i"],
        comboKeysBindGlobal: !0,
        action: () =>
            !(v.A.getLayers().length > 0 || (0, O.ue)()) &&
            (!(function () {
                let { notificationCenterVariant: e } = (0, ei.GE)({ location: "TOGGLE_INBOX" });
                if ("sidebar" !== e) return;
                let t = d.Ay.getChannelId(),
                    n = o.A.getChannel(t);
                window.location.pathname.startsWith(C.BVt.CHANNEL(C.gNP)) && null != n
                    ? (0, T.i)(n.guild_id, t)
                    : (0, T.a)(C.BVt.CHANNEL(C.gNP, t ?? void 0));
            })(),
            N._.dispatch(C.jej.TOGGLE_INBOX),
            !1),
    },
    [C.IWg.MARK_TOP_INBOX_CHANNEL_READ]: er,
    [C.IWg.TOGGLE_USERS]: {
        binds: ["mod+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = S.A.getGuildId(),
                t = d.Ay.getChannelId(e),
                n = o.A.getChannel(t),
                i = null != t && n?.isVocalThread() === !0 && eo.A.getUserParticipantCount(t) > 0;
            if (null != t && null != n && (n.type === ea.r.GUILD_VOICE || i))
                return (es.A.updateChatOpen(t, !eo.A.getChatOpen(t)), !1);
            if (null != t && null != n && n.type === ea.r.DM) {
                let e = eu.Ay.getSection(t, n?.isDM()),
                    i = (0, ec.AP)(n.getRecipientId()),
                    r = e === C.YvQ.PROFILE;
                return (
                    (0, ed.am)({ displayProfile: i, isProfileOpen: !r }), el.A.toggleUserProfileSidebarSection(), !1
                );
            }
            return (el.A.toggleMembersSection(), !1);
        },
    },
    [C.IWg.TOGGLE_HELP]: {
        binds: ["mod+shift+h", "f1"],
        comboKeysBindGlobal: !0,
        action: () => (window.open(et.C), !1),
    },
    [C.IWg.VIBE_WITH_WUMPUS]: {
        binds: ["mod+alt+shift+w"],
        comboKeysBindGlobal: !0,
        action: () => ((0, eE.A)({ source: eA.y.KEYBIND }), !1),
    },
    [C.IWg.TOGGLE_MUTE]: Z.VT,
    [C.IWg.TOGGLE_DEAFEN]: Z.rR,
    [C.IWg.TOGGLE_CATEGORY_COLLAPSED]: ee.y,
    [C.IWg.SEARCH_SOUNDBOARD]: {
        binds: ["mod+shift+b"],
        comboKeysBindGlobal: !0,
        action: () => (N._.dispatch(C.jej.TOGGLE_SOUNDBOARD), !1),
    },
    [C.IWg.SCROLL_UP]: K.U5,
    [C.IWg.SCROLL_DOWN]: K.fz,
    [C.IWg.QUICKSWITCHER_SHOW]: B.R,
    [C.IWg.CREATE_DM_GROUP]: {
        binds: ["mod+shift+t"],
        comboKeysBindGlobal: !0,
        action: () => (null != S.A.getGuildId() && (0, T.i)(C.ME), N._.safeDispatch(C.jej.TOGGLE_DM_CREATE), !1),
    },
    [C.IWg.CREATE_THREAD]: {
        binds: ["mod+shift+alt+n"],
        comboKeysBindGlobal: !0,
        action() {
            let e,
                t = ((e = o.A.getChannel(d.Ay.getChannelId())), e?.isThread() === !0 ? o.A.getChannel(e.parent_id) : e);
            return (
                !(null == t || t.isForumLikeChannel() || (0, s.qR)(t) || (0, l.BV)(t)) &&
                (!!(0, c.D1)(t) || !!(0, c.vy)(t)) &&
                ((0, u.Tv)(t, void 0, "Keyboard Shortcut"), !1)
            );
        },
    },
    [C.IWg.OPEN_CHANNEL_TAB]: r.T3,
    [C.IWg.CLOSE_CHANNEL_TAB]: r.nK,
    [C.IWg.TOGGLE_CHANNEL_TAB_PIN]: r.P$,
    [C.IWg.MOVE_CHANNEL_TAB_EARLIER]: r.VT,
    [C.IWg.MOVE_CHANNEL_TAB_LATER]: r.$J,
    [C.IWg.JUMP_TO_CHANNEL_TAB]: r.hH,
    [C.IWg.SEARCH_EMOJIS]: $.L,
    [C.IWg.SEARCH_GIFS]: z.T,
    [C.IWg.SEARCH_STICKERS]: X.w,
    [C.IWg.TOGGLE_HOTKEYS]: en.z,
    [C.IWg.JUMP_TO_FIRST_UNREAD]: G.s,
    [C.IWg.CREATE_GUILD]: {
        binds: ["mod+shift+n"],
        comboKeysBindGlobal: !0,
        action() {
            if ((0, O.kB)(b.fc)) y.A.updateCreateGuildModal({ slide: b.oS.JOIN_GUILD, location: "Keyboard Shortcut" });
            else {
                let e = !(0, L.Sn)() && (0, R.i)("guild_list_add_server");
                y.A.openCreateGuildModal({ location: "Keyboard Shortcut", joinFirst: e });
            }
        },
    },
    [C.IWg.UPLOAD_FILE]: {
        binds: ["mod+shift+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = o.A.getChannel(d.Ay.getChannelId());
            return (null == e || e.isManaged() || N._.dispatch(C.jej.UPLOAD_FILE, { channelId: e.id }), !1);
        },
    },
    [C.IWg.RECORD_VOICE_MESSAGE]: {
        binds: j ? ["ctrl+shift+d"] : ["alt+r"],
        comboKeysBindGlobal: !0,
        action(e) {
            if (!(e.repeat || v.A.hasLayers() || (0, O.ue)()) && N._.hasSubscribers(C.jej.RECORD_VOICE_MESSAGE))
                return (N._.dispatchToLastSubscribed(C.jej.RECORD_VOICE_MESSAGE), !1);
        },
    },
    [C.IWg.RETURN_TO_AUDIO_CHANNEL]: Y.u,
    [C.IWg.CALL_ACCEPT]: _.Yo,
    [C.IWg.CALL_START]: _.OX,
    [C.IWg.FOCUS_SEARCH]: {
        binds: ["mod+f", "mod+shift+f"],
        comboKeysBindGlobal: !0,
        action(e, t) {
            if (v.A.hasLayers() || (0, O.ue)()) return;
            let n = !t.includes("shift");
            return (N._.dispatch(C.jej.FOCUS_SEARCH, { prefillCurrentChannel: n }), !1);
        },
    },
    [C.IWg.JUMP_TO_CURRENT_CALL]: {
        binds: ["mod+shift+alt+v"],
        comboKeysBindGlobal: !0,
        action(e) {
            (e.preventDefault(), e.stopPropagation());
            let t = P.A.getGuildId(),
                n = P.A.getChannelId();
            return (null != n && (0, T.i)(t ?? C.ME, n), !1);
        },
    },
    [C.IWg.ZOOM_IN]: ef.Ur,
    [C.IWg.ZOOM_OUT]: ef.hU,
    [C.IWg.ZOOM_RESET]: ef.O$,
    [C.IWg.OPEN_APP_DIRECTORY]: {
        binds: ["mod+ctrl+a"],
        comboKeysBindGlobal: !0,
        action() {
            let e = S.A.getGuildId() ?? void 0;
            (0, x.transitionToGlobalDiscovery)({
                tab: F.GlobalDiscoveryTab.APPS,
                newSessionState: { guildId: e ?? null, entrypoint: { name: k.sW.KEYBOARD_SHORTCUT } },
            });
        },
    },
    [C.IWg.BROWSER_DEVTOOLS]: {
        binds: ["mod+alt+i"],
        comboKeysBindGlobal: !0,
        action(e) {
            if ((0, D.HZ)() && "discord.com" === location.host) return (e.preventDefault(), e.stopPropagation(), !1);
        },
    },
    [C.IWg.OPEN_CONTEXT_MENU]: {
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
    [C.IWg.COPY_CHANNEL_LINK]: {
        binds: ["mod+shift+l"],
        comboKeysBindGlobal: !0,
        action() {
            let e = d.Ay.getChannelId();
            if (null == e) return !1;
            let t = o.A.getChannel(e);
            if (null == t) return !1;
            let n = o.A.getChannel(t.parent_id),
                i = (0, I.af)(t, n);
            return ((0, p.C)(i, g), !1);
        },
    },
};
function eT() {
    let e = [
        {
            description: m.intl.string(m.t.bx4Uyz),
            binds: em(C.IWg.SERVER_PREV, C.IWg.SERVER_NEXT),
            group: "NAVIGATION",
        },
        {
            description: m.intl.string(m.t["+Wem6h"]),
            binds: em(C.IWg.CHANNEL_PREV, C.IWg.CHANNEL_NEXT),
            group: "NAVIGATION",
        },
        {
            description: m.intl.string(m.t["+2fcdz"]),
            binds: em(C.IWg.NAVIGATE_BACK, C.IWg.NAVIGATE_FORWARD),
            group: "NAVIGATION",
        },
        {
            description: m.intl.string(m.t.eVmj1H),
            binds: em(C.IWg.UNREAD_PREV, C.IWg.UNREAD_NEXT),
            group: "NAVIGATION",
        },
        {
            description: m.intl.string(m.t.EcqS7Y),
            binds: em(C.IWg.MENTION_CHANNEL_PREV, C.IWg.MENTION_CHANNEL_NEXT),
            group: "NAVIGATION",
        },
        { description: m.intl.string(m.t["4I3pwW"]), binds: em(C.IWg.JUMP_TO_CURRENT_CALL), group: "NAVIGATION" },
        { description: m.intl.string(m.t.Bqss72), binds: em(C.IWg.TOGGLE_PREVIOUS_GUILD), group: "NAVIGATION" },
        { description: m.intl.string(m.t.yYsRlD), binds: em(C.IWg.QUICKSWITCHER_SHOW), group: "NAVIGATION" },
        { description: m.intl.string(m.t.O7ouXO), binds: em(C.IWg.CREATE_GUILD), group: "NAVIGATION", groupEnd: !0 },
        { description: m.intl.string(m.t.Lns0Fc), binds: ["mod+d"], group: "DND" },
        { description: m.intl.string(m.t.dmMqay), binds: ["up", "down"], group: "DND" },
        { description: m.intl.string(m.t["cs/HVH"]), binds: ["spacebar", "enter"], group: "DND" },
        { description: m.intl.string(m.t["1ioMJQ"]), binds: ["esc"], group: "DND", groupEnd: !0 },
        { description: m.intl.string(m.t.UaXAPx), binds: em(C.IWg.MARK_SERVER_READ), group: "CHAT" },
        { description: m.intl.string(m.t["5X9vFj"]), binds: em(C.IWg.MARK_CHANNEL_READ), group: "CHAT" },
        { description: m.intl.string(m.t.wxQFsl), binds: em(C.IWg.CREATE_DM_GROUP), group: "CHAT" },
        { description: m.intl.string(m.t["ZxGD+G"]), binds: em(C.IWg.CREATE_THREAD), group: "CHAT" },
        { description: m.intl.string(m.t["C+XV7f"]), binds: em(C.IWg.TOGGLE_CHANNEL_PINS), group: "CHAT" },
        { description: m.intl.string(m.t["Q+YV/T"]), binds: em(C.IWg.TOGGLE_INBOX), group: "CHAT" },
        { description: m.intl.string(m.t["YEjV+W"]), binds: em(C.IWg.MARK_TOP_INBOX_CHANNEL_READ), group: "CHAT" },
        { description: m.intl.string(m.t.AcBI9S), binds: em(C.IWg.TOGGLE_USERS), group: "CHAT" },
        { description: m.intl.string(m.t.JoxNnl), binds: em(C.IWg.SEARCH_EMOJIS), group: "CHAT" },
        { description: m.intl.string(m.t["3PHxo8"]), binds: em(C.IWg.SEARCH_GIFS), group: "CHAT" },
        { description: m.intl.string(m.t.YFl7eb), binds: em(C.IWg.SEARCH_STICKERS), group: "CHAT" },
        { description: m.intl.string(m.t.L3RYYJ), binds: em(C.IWg.SCROLL_UP, C.IWg.SCROLL_DOWN), group: "CHAT" },
        { description: m.intl.string(m.t["3HAurM"]), binds: em(C.IWg.JUMP_TO_FIRST_UNREAD), group: "CHAT" },
        { description: m.intl.string(m.t.rrYBEu), binds: em(C.IWg.TEXTAREA_FOCUS), group: "CHAT" },
        { description: m.intl.string(m.t.Wknt9M), binds: em(C.IWg.RECORD_VOICE_MESSAGE), group: "CHAT", predicate: W },
        { description: m.intl.string(m.t.sUJlPL), binds: em(C.IWg.UPLOAD_FILE), group: "CHAT" },
        { description: m.intl.string(m.t["A+Fv0R"]), binds: em(C.IWg.COPY_CHANNEL_LINK), group: "CHAT", groupEnd: !0 },
        { description: m.intl.string(m.t.tL6eVW), binds: em(C.IWg.TOGGLE_MUTE), group: "VOICE_AND_VIDEO" },
        { description: m.intl.string(m.t["QXe/7T"]), binds: em(C.IWg.TOGGLE_DEAFEN), group: "VOICE_AND_VIDEO" },
        { description: m.intl.string(m.t.d6UIii), binds: em(C.IWg.CALL_ACCEPT), group: "VOICE_AND_VIDEO" },
        { description: m.intl.string(m.t.IcEW06), binds: em(C.IWg.MARK_CHANNEL_READ), group: "VOICE_AND_VIDEO" },
        { description: m.intl.string(m.t.WN2dsS), binds: em(C.IWg.CALL_START), group: "VOICE_AND_VIDEO", groupEnd: !0 },
        { description: m.intl.string(m.t.rUK0kk), binds: em(C.IWg.SEARCH_SOUNDBOARD), group: "VOICE_AND_VIDEO" },
        { description: m.intl.string(m.t.vkGkSn), binds: em(C.IWg.TOGGLE_HELP), group: "MISCELLANEOUS" },
        { description: m.intl.string(m.t.FJvZ87), binds: em(C.IWg.FOCUS_SEARCH), group: "MISCELLANEOUS" },
        { description: m.intl.string(m.t["FiWl/T"]), binds: em(C.IWg.OPEN_CONTEXT_MENU), group: "MISCELLANEOUS" },
        { description: m.intl.string(m.t.HnNtEI), binds: ["h+h+right+n+k"], group: "MISCELLANEOUS", groupEnd: !0 },
        { description: m.intl.string(m.t.fsBWmS), binds: ["e"], group: "MESSAGE" },
        { description: m.intl.string(m.t.xwMqD7), binds: ["backspace"], group: "MESSAGE" },
        { description: m.intl.string(m.t.CvQ18w), binds: ["p"], group: "MESSAGE" },
        { description: m.intl.string(m.t.lfIHs4), binds: ["plus"], group: "MESSAGE" },
        { description: m.intl.string(m.t["5IEsGx"]), binds: ["r"], group: "MESSAGE" },
        { description: m.intl.string(m.t.zSyDdA), binds: ["f"], group: "MESSAGE" },
        { description: m.intl.string(m.t.yGLjXF), binds: ["s"], group: "MESSAGE" },
        { description: m.intl.string(m.t.JrGD7E), binds: ["mod+c"], group: "MESSAGE" },
        { description: m.intl.string(m.t.RpE9k7), binds: ["alt+enter"], group: "MESSAGE" },
        { description: m.intl.string(m.t.rrYBEu), binds: ["escape"], group: "MESSAGE", groupEnd: !0 },
        { description: m.intl.string(m.t.z9c6mt), binds: em(C.IWg.VIBE_WITH_WUMPUS), group: "MISCELLANEOUS" },
    ];
    return (
        (0, a.Z6)("getDefaultLayoutContent") &&
            e.push(
                { description: m.intl.string(m.t.yAZgxF), binds: em(C.IWg.OPEN_CHANNEL_TAB), group: "TABS" },
                { description: m.intl.string(m.t.Zv4BCi), binds: em(C.IWg.CLOSE_CHANNEL_TAB), group: "TABS" },
                { description: m.intl.string(m.t.S59LxB), binds: em(C.IWg.TOGGLE_CHANNEL_TAB_PIN), group: "TABS" },
                { description: m.intl.string(m.t.vyFDEI), binds: ["ctrl+shift+tab", "ctrl+tab"], group: "TABS" },
                {
                    description: m.intl.string(m.t.K8p7An),
                    binds: [r.hH.binds["0"], r.hH.binds["8"]],
                    group: "TABS",
                    groupEnd: !0,
                },
            ),
        e
    );
}
let eS = eg;
