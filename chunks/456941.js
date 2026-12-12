(n.d(t, { zR: () => eS, Q_: () => ep, Ay: () => eC, Bx: () => eN, zF: () => eg, Gm: () => em }), n(321073));
var i,
    r = n(143133),
    a = n(170971),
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
var S = n(192308),
    N = n(630685),
    C = n(272613),
    O = n(398884),
    R = n(819638),
    y = n(723702),
    L = n(186111),
    b = n(203982),
    D = n(652215),
    v = n(265422),
    P = n(495867),
    M = n(64460),
    U = n(92960),
    w = n(795737),
    G = n(314519),
    x = n(837057),
    k = n(310419),
    F = n(967198),
    B = n(488995),
    V = n(675704),
    H = n(74477),
    j = n(198620);
let W = (0, y.cX)() || (0, y.Sn)();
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
            if (b._.hasSubscribers(D.jej.MARK_TOP_INBOX_CHANNEL_READ))
                return (b._.dispatch(D.jej.MARK_TOP_INBOX_CHANNEL_READ), !1);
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
    [D.IWg.SERVER_NEXT]: Q.yx,
    [D.IWg.SERVER_PREV]: Q.yv,
    [D.IWg.CHANNEL_NEXT]: A.kF,
    [D.IWg.CHANNEL_PREV]: A.Oc,
    [D.IWg.NAVIGATE_BACK]: A.GY,
    [D.IWg.NAVIGATE_FORWARD]: A.M$,
    [D.IWg.UNREAD_NEXT]: eE.mH,
    [D.IWg.UNREAD_PREV]: eE.US,
    [D.IWg.MENTION_CHANNEL_NEXT]: eE.BD,
    [D.IWg.MENTION_CHANNEL_PREV]: eE.X8,
    [D.IWg.TOGGLE_PREVIOUS_GUILD]: A.Fv,
    [D.IWg.JUMP_TO_GUILD]: M.J,
    [D.IWg.SUBMIT]: Z.X,
    [D.IWg.TEXTAREA_FOCUS]: J.c,
    [D.IWg.MARK_CHANNEL_READ]: U.Df,
    [D.IWg.MARK_SERVER_READ]: w.P,
    [D.IWg.TOGGLE_CHANNEL_PINS]: {
        binds: ["mod+p"],
        comboKeysBindGlobal: !0,
        action: () => !(L.A.hasLayers() || (0, S.ue)()) && (b._.dispatch(D.jej.TOGGLE_CHANNEL_PINS), !1),
    },
    [D.IWg.TOGGLE_INBOX]: {
        binds: ["mod+i"],
        comboKeysBindGlobal: !0,
        action: () =>
            !(L.A.getLayers().length > 0 || (0, S.ue)()) &&
            (!(function () {
                let { notificationCenterVariant: e } = (0, er.GE)({ location: "TOGGLE_INBOX" });
                if ("sidebar" !== e) return;
                let t = c.Ay.getChannelId(),
                    n = d.A.getChannel(t);
                window.location.pathname.startsWith(D.BVt.CHANNEL(D.gNP)) && null != n
                    ? (0, v.i)(n.guild_id, t)
                    : (0, v.a)(D.BVt.CHANNEL(D.gNP, t ?? void 0));
            })(),
            b._.dispatch(D.jej.TOGGLE_INBOX),
            !1),
    },
    [D.IWg.MARK_TOP_INBOX_CHANNEL_READ]: ea,
    [D.IWg.TOGGLE_USERS]: {
        binds: ["mod+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = F.A.getGuildId(),
                t = c.Ay.getChannelId(e),
                n = d.A.getChannel(t),
                i = null != t && n?.isVocalThread() === !0 && ed.A.getUserParticipantCount(t) > 0;
            if (null != t && null != n && (n.type === es.r.GUILD_VOICE || i))
                return (el.A.updateChatOpen(t, !ed.A.getChatOpen(t)), !1);
            if (null != t && null != n && n.type === es.r.DM) {
                let e = e_.Ay.getSection(t, n?.isDM()),
                    i = (0, eu.AP)(n.getRecipientId()),
                    r = e === D.YvQ.PROFILE;
                return (
                    (0, ec.am)({ displayProfile: i, isProfileOpen: !r }), eo.A.toggleUserProfileSidebarSection(), !1
                );
            }
            return (eo.A.toggleMembersSection(), !1);
        },
    },
    [D.IWg.TOGGLE_HELP]: {
        binds: ["mod+shift+h", "f1"],
        comboKeysBindGlobal: !0,
        action: () => (window.open(en.C), !1),
    },
    [D.IWg.VIBE_WITH_WUMPUS]: {
        binds: ["mod+alt+shift+w"],
        comboKeysBindGlobal: !0,
        action: () => ((0, eA.A)({ source: ef.y.KEYBIND }), !1),
    },
    [D.IWg.TOGGLE_MUTE]: ee.VT,
    [D.IWg.TOGGLE_DEAFEN]: ee.rR,
    [D.IWg.TOGGLE_CATEGORY_COLLAPSED]: et.y,
    [D.IWg.SEARCH_SOUNDBOARD]: {
        binds: ["mod+shift+b"],
        comboKeysBindGlobal: !0,
        action: () => (b._.dispatch(D.jej.TOGGLE_SOUNDBOARD), !1),
    },
    [D.IWg.SCROLL_UP]: $.U5,
    [D.IWg.SCROLL_DOWN]: $.fz,
    [D.IWg.QUICKSWITCHER_SHOW]: V.R,
    [D.IWg.CREATE_THREAD]: {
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
    [D.IWg.OPEN_CHANNEL_TAB]: a.T3,
    [D.IWg.CLOSE_CHANNEL_TAB]: a.nK,
    [D.IWg.REOPEN_CLOSED_CHANNEL_TAB]: a.Ji,
    [D.IWg.TOGGLE_CHANNEL_TAB_PIN]: a.P$,
    [D.IWg.MOVE_CHANNEL_TAB_EARLIER]: a.VT,
    [D.IWg.MOVE_CHANNEL_TAB_LATER]: a.$J,
    [D.IWg.JUMP_TO_CHANNEL_TAB]: a.hH,
    [D.IWg.SEARCH_EMOJIS]: z.L,
    [D.IWg.SEARCH_GIFS]: X.T,
    [D.IWg.SEARCH_STICKERS]: q.w,
    [D.IWg.TOGGLE_HOTKEYS]: ei.z,
    [D.IWg.JUMP_TO_FIRST_UNREAD]: G.s,
    [D.IWg.CREATE_GUILD]: {
        binds: ["mod+shift+n"],
        comboKeysBindGlobal: !0,
        action() {
            if ((0, S.kB)(R.fc)) C.A.updateCreateGuildModal({ slide: R.oS.JOIN_GUILD, location: "Keyboard Shortcut" });
            else {
                let e = !(0, O.Sn)() && (0, N.i)("guild_list_add_server");
                C.A.openCreateGuildModal({ location: "Keyboard Shortcut", joinFirst: e });
            }
        },
    },
    [D.IWg.UPLOAD_FILE]: {
        binds: ["mod+shift+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = d.A.getChannel(c.Ay.getChannelId());
            return (null == e || e.isManaged() || b._.dispatch(D.jej.UPLOAD_FILE, { channelId: e.id }), !1);
        },
    },
    [D.IWg.RECORD_VOICE_MESSAGE]: {
        binds: W ? ["ctrl+shift+d"] : ["alt+r"],
        comboKeysBindGlobal: !0,
        action(e) {
            if (!(e.repeat || L.A.hasLayers() || (0, S.ue)()) && b._.hasSubscribers(D.jej.RECORD_VOICE_MESSAGE))
                return (b._.dispatchToLastSubscribed(D.jej.RECORD_VOICE_MESSAGE), !1);
        },
    },
    [D.IWg.RETURN_TO_AUDIO_CHANNEL]: K.u,
    [D.IWg.CALL_ACCEPT]: E.Yo,
    [D.IWg.CALL_START]: E.OX,
    [D.IWg.FOCUS_SEARCH]: {
        binds: ["mod+f", "mod+shift+f"],
        comboKeysBindGlobal: !0,
        action(e, t) {
            if (L.A.hasLayers() || (0, S.ue)()) return;
            let n = !t.includes("shift");
            return (b._.dispatch(D.jej.FOCUS_SEARCH, { prefillCurrentChannel: n }), !1);
        },
    },
    [D.IWg.JUMP_TO_CURRENT_CALL]: {
        binds: ["mod+shift+alt+v"],
        comboKeysBindGlobal: !0,
        action(e) {
            (e.preventDefault(), e.stopPropagation());
            let t = P.A.getGuildId(),
                n = P.A.getChannelId();
            return (null != n && (0, v.i)(t ?? D.ME, n), !1);
        },
    },
    [D.IWg.ZOOM_IN]: eh.Ur,
    [D.IWg.ZOOM_OUT]: eh.hU,
    [D.IWg.ZOOM_RESET]: eh.O$,
    [D.IWg.OPEN_APP_DIRECTORY]: {
        binds: ["mod+ctrl+a"],
        comboKeysBindGlobal: !0,
        action() {
            let e = F.A.getGuildId() ?? void 0;
            (0, x.transitionToGlobalDiscovery)({
                tab: B.GlobalDiscoveryTab.APPS,
                newSessionState: { guildId: e ?? null, entrypoint: { name: k.sW.KEYBOARD_SHORTCUT } },
            });
        },
    },
    [D.IWg.BROWSER_DEVTOOLS]: {
        binds: ["mod+alt+i"],
        comboKeysBindGlobal: !0,
        action(e) {
            if ((0, y.HZ)() && "discord.com" === location.host) return (e.preventDefault(), e.stopPropagation(), !1);
        },
    },
    [D.IWg.OPEN_CONTEXT_MENU]: {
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
    [D.IWg.COPY_CHANNEL_LINK]: {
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
    let e = (0, s.Z6)("getDefaultLayoutContent"),
        t = [
            {
                description: g.intl.string(g.t.bx4Uyz),
                binds: eT(D.IWg.SERVER_PREV, D.IWg.SERVER_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t["+Wem6h"]),
                binds: eT(D.IWg.CHANNEL_PREV, D.IWg.CHANNEL_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t["+2fcdz"]),
                binds: eT(D.IWg.NAVIGATE_BACK, D.IWg.NAVIGATE_FORWARD),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t.eVmj1H),
                binds: eT(D.IWg.UNREAD_PREV, D.IWg.UNREAD_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t.EcqS7Y),
                binds: eT(D.IWg.MENTION_CHANNEL_PREV, D.IWg.MENTION_CHANNEL_NEXT),
                group: "NAVIGATION",
            },
            { description: g.intl.string(g.t["4I3pwW"]), binds: eT(D.IWg.JUMP_TO_CURRENT_CALL), group: "NAVIGATION" },
            { description: g.intl.string(g.t.Bqss72), binds: eT(D.IWg.TOGGLE_PREVIOUS_GUILD), group: "NAVIGATION" },
            { description: g.intl.string(g.t.yYsRlD), binds: eT(D.IWg.QUICKSWITCHER_SHOW), group: "NAVIGATION" },
            {
                description: g.intl.string(g.t.O7ouXO),
                binds: eT(D.IWg.CREATE_GUILD),
                group: "NAVIGATION",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.Lns0Fc), binds: ["mod+d"], group: "DND" },
            { description: g.intl.string(g.t.dmMqay), binds: ["up", "down"], group: "DND" },
            { description: g.intl.string(g.t["cs/HVH"]), binds: ["spacebar", "enter"], group: "DND" },
            { description: g.intl.string(g.t["1ioMJQ"]), binds: ["esc"], group: "DND", groupEnd: !0 },
            { description: g.intl.string(g.t.UaXAPx), binds: eT(D.IWg.MARK_SERVER_READ), group: "CHAT" },
            { description: g.intl.string(g.t["5X9vFj"]), binds: eT(D.IWg.MARK_CHANNEL_READ), group: "CHAT" },
            ...(e
                ? []
                : [
                      {
                          description: g.intl.string(g.t.wxQFsl),
                          binds: eT(D.IWg.REOPEN_CLOSED_CHANNEL_TAB),
                          group: "CHAT",
                      },
                  ]),
            { description: g.intl.string(g.t["ZxGD+G"]), binds: eT(D.IWg.CREATE_THREAD), group: "CHAT" },
            { description: g.intl.string(g.t["C+XV7f"]), binds: eT(D.IWg.TOGGLE_CHANNEL_PINS), group: "CHAT" },
            { description: g.intl.string(g.t["Q+YV/T"]), binds: eT(D.IWg.TOGGLE_INBOX), group: "CHAT" },
            { description: g.intl.string(g.t["YEjV+W"]), binds: eT(D.IWg.MARK_TOP_INBOX_CHANNEL_READ), group: "CHAT" },
            { description: g.intl.string(g.t.AcBI9S), binds: eT(D.IWg.TOGGLE_USERS), group: "CHAT" },
            { description: g.intl.string(g.t.JoxNnl), binds: eT(D.IWg.SEARCH_EMOJIS), group: "CHAT" },
            { description: g.intl.string(g.t["3PHxo8"]), binds: eT(D.IWg.SEARCH_GIFS), group: "CHAT" },
            { description: g.intl.string(g.t.YFl7eb), binds: eT(D.IWg.SEARCH_STICKERS), group: "CHAT" },
            { description: g.intl.string(g.t.L3RYYJ), binds: eT(D.IWg.SCROLL_UP, D.IWg.SCROLL_DOWN), group: "CHAT" },
            { description: g.intl.string(g.t["3HAurM"]), binds: eT(D.IWg.JUMP_TO_FIRST_UNREAD), group: "CHAT" },
            { description: g.intl.string(g.t.rrYBEu), binds: eT(D.IWg.TEXTAREA_FOCUS), group: "CHAT" },
            {
                description: g.intl.string(g.t.Wknt9M),
                binds: eT(D.IWg.RECORD_VOICE_MESSAGE),
                group: "CHAT",
                predicate: Y,
            },
            { description: g.intl.string(g.t.sUJlPL), binds: eT(D.IWg.UPLOAD_FILE), group: "CHAT" },
            {
                description: g.intl.string(g.t["A+Fv0R"]),
                binds: eT(D.IWg.COPY_CHANNEL_LINK),
                group: "CHAT",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.tL6eVW), binds: eT(D.IWg.TOGGLE_MUTE), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t["QXe/7T"]), binds: eT(D.IWg.TOGGLE_DEAFEN), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.d6UIii), binds: eT(D.IWg.CALL_ACCEPT), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.IcEW06), binds: eT(D.IWg.MARK_CHANNEL_READ), group: "VOICE_AND_VIDEO" },
            {
                description: g.intl.string(g.t.WN2dsS),
                binds: eT(D.IWg.CALL_START),
                group: "VOICE_AND_VIDEO",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.rUK0kk), binds: eT(D.IWg.SEARCH_SOUNDBOARD), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.vkGkSn), binds: eT(D.IWg.TOGGLE_HELP), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t.FJvZ87), binds: eT(D.IWg.FOCUS_SEARCH), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t["FiWl/T"]), binds: eT(D.IWg.OPEN_CONTEXT_MENU), group: "MISCELLANEOUS" },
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
            {
                description: g.intl.string((0, r.dU)(g.t.JrGD7E, eI.default.AJDWNe)),
                binds: ["mod+c"],
                group: "MESSAGE",
            },
            {
                description: g.intl.string((0, r.dU)(g.t.RpE9k7, eI.default.DFqV7a)),
                binds: ["alt+enter"],
                group: "MESSAGE",
            },
            { description: g.intl.string(g.t.rrYBEu), binds: ["escape"], group: "MESSAGE", groupEnd: !0 },
            { description: g.intl.string(g.t.z9c6mt), binds: eT(D.IWg.VIBE_WITH_WUMPUS), group: "MISCELLANEOUS" },
        ];
    return (
        e &&
            t.push(
                { description: g.intl.string(g.t.yAZgxF), binds: eT(D.IWg.OPEN_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.Zv4BCi), binds: eT(D.IWg.CLOSE_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.SCHdnZ), binds: eT(D.IWg.REOPEN_CLOSED_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.S59LxB), binds: eT(D.IWg.TOGGLE_CHANNEL_TAB_PIN), group: "TABS" },
                { description: g.intl.string(g.t.vyFDEI), binds: ["ctrl+shift+tab", "ctrl+tab"], group: "TABS" },
                {
                    description: g.intl.string(g.t.K8p7An),
                    binds: [a.hH.binds["0"], a.hH.binds["8"]],
                    group: "TABS",
                    groupEnd: !0,
                },
            ),
        t
    );
}
let eC = eS;
