(n.d(t, { zR: () => eS, Q_: () => ep, Ay: () => eC, Bx: () => eN, zF: () => eg, Gm: () => em }), n(321073));
var i,
    r = n(143133),
    a = n(170971),
    s = n(858760),
    l = n(323073),
    o = n(288254),
    d = n(734057),
    u = n(309010),
    c = n(406704),
    _ = n(747926),
    E = n(774603),
    f = n(980372),
    A = n(435558),
    h = n.n(A),
    I = n(858899),
    p = n(147036),
    m = n(957565),
    g = n(146587);
let T = (0, A.throttle)(() => (0, I.P0)({ text: g.intl.string(g.t["+5kSoW"]), variant: "success" }), 3e3, {
    leading: !0,
    trailing: !1,
});
var S = n(192308),
    N = n(630685),
    C = n(272613),
    O = n(398884),
    R = n(819638),
    y = n(723702),
    L = n(964167),
    b = n(483510),
    D = n(765667),
    v = n(799704),
    P = n(186111),
    M = n(203982),
    U = n(652215),
    w = n(265422),
    G = n(495867),
    x = n(64460),
    k = n(92960),
    F = n(795737),
    B = n(314519),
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
    J = n(251494),
    Z = n(82038),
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
            if (M._.hasSubscribers(U.jej.MARK_TOP_INBOX_CHANNEL_READ))
                return (M._.dispatch(U.jej.MARK_TOP_INBOX_CHANNEL_READ), !1);
        },
        100,
        { leading: !0 },
    ),
};
var es = n(478437),
    el = n(367513),
    eo = n(604681),
    ed = n(628983),
    eu = n(741534),
    ec = n(527212),
    e_ = n(967198),
    eE = n(513291),
    ef = n(674272),
    eA = n(431804),
    eh = n(406975),
    eI = n(664490),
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
    [U.IWg.SERVER_NEXT]: Q.yx,
    [U.IWg.SERVER_PREV]: Q.yv,
    [U.IWg.CHANNEL_NEXT]: f.kF,
    [U.IWg.CHANNEL_PREV]: f.Oc,
    [U.IWg.NAVIGATE_BACK]: f.GY,
    [U.IWg.NAVIGATE_FORWARD]: f.M$,
    [U.IWg.UNREAD_NEXT]: eE.mH,
    [U.IWg.UNREAD_PREV]: eE.US,
    [U.IWg.MENTION_CHANNEL_NEXT]: eE.BD,
    [U.IWg.MENTION_CHANNEL_PREV]: eE.X8,
    [U.IWg.TOGGLE_PREVIOUS_GUILD]: f.Fv,
    [U.IWg.JUMP_TO_GUILD]: x.J,
    [U.IWg.SUBMIT]: J.X,
    [U.IWg.TEXTAREA_FOCUS]: Z.c,
    [U.IWg.MARK_CHANNEL_READ]: k.Df,
    [U.IWg.MARK_SERVER_READ]: F.P,
    [U.IWg.TOGGLE_CHANNEL_PINS]: {
        binds: ["mod+p"],
        comboKeysBindGlobal: !0,
        action: () => !(P.A.hasLayers() || (0, S.ue)()) && (M._.dispatch(U.jej.TOGGLE_CHANNEL_PINS), !1),
    },
    [U.IWg.TOGGLE_INBOX]: {
        binds: ["mod+i"],
        comboKeysBindGlobal: !0,
        action: () =>
            !(P.A.getLayers().length > 0 || (0, S.ue)()) &&
            (!(function () {
                let { notificationCenterVariant: e } = (0, er.GE)({ location: "TOGGLE_INBOX" });
                if ("sidebar" !== e) return;
                let t = u.Ay.getChannelId(),
                    n = d.A.getChannel(t);
                window.location.pathname.startsWith(U.BVt.CHANNEL(U.gNP)) && null != n
                    ? (0, w.i)(n.guild_id, t)
                    : (0, w.a)(U.BVt.CHANNEL(U.gNP, t ?? void 0));
            })(),
            M._.dispatch(U.jej.TOGGLE_INBOX),
            !1),
    },
    [U.IWg.MARK_TOP_INBOX_CHANNEL_READ]: ea,
    [U.IWg.TOGGLE_USERS]: {
        binds: ["mod+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = e_.A.getGuildId(),
                t = u.Ay.getChannelId(e),
                n = d.A.getChannel(t),
                i = null != t && n?.isVocalThread() === !0 && ed.A.getUserParticipantCount(t) > 0;
            if (null != t && null != n && (n.type === es.r.GUILD_VOICE || i))
                return (el.A.updateChatOpen(t, !ed.A.getChatOpen(t)), !1);
            if (null != t && null != n && n.type === es.r.DM) {
                let e = v.Ay.getSection(t, n?.isDM()),
                    i = (0, ec.AP)(n.getRecipientId()),
                    r = e === U.YvQ.PROFILE;
                return (
                    (0, eu.am)({ displayProfile: i, isProfileOpen: !r }), eo.A.toggleUserProfileSidebarSection(), !1
                );
            }
            return (eo.A.toggleMembersSection(), !1);
        },
    },
    [U.IWg.TOGGLE_HELP]: {
        binds: ["mod+shift+h", "f1"],
        comboKeysBindGlobal: !0,
        action: () => (window.open(en.C), !1),
    },
    [U.IWg.VIBE_WITH_WUMPUS]: {
        binds: ["mod+alt+shift+w"],
        comboKeysBindGlobal: !0,
        action: () => ((0, ef.A)({ source: eA.y.KEYBIND }), !1),
    },
    [U.IWg.TOGGLE_MUTE]: ee.VT,
    [U.IWg.TOGGLE_DEAFEN]: ee.rR,
    [U.IWg.TOGGLE_CATEGORY_COLLAPSED]: et.y,
    [U.IWg.SEARCH_SOUNDBOARD]: {
        binds: ["mod+shift+b"],
        comboKeysBindGlobal: !0,
        action: () => (M._.dispatch(U.jej.TOGGLE_SOUNDBOARD), !1),
    },
    [U.IWg.SCROLL_UP]: $.U5,
    [U.IWg.SCROLL_DOWN]: $.fz,
    [U.IWg.QUICKSWITCHER_SHOW]: V.R,
    [U.IWg.CREATE_THREAD]: {
        binds: ["mod+shift+alt+n"],
        comboKeysBindGlobal: !0,
        action() {
            let e,
                t = ((e = d.A.getChannel(u.Ay.getChannelId())), e?.isThread() === !0 ? d.A.getChannel(e.parent_id) : e);
            return (
                !(null == t || t.isForumLikeChannel() || (0, l.qR)(t) || (0, o.BV)(t)) &&
                (!!(0, c.D1)(t) || !!(0, c.vy)(t)) &&
                ((0, _.Tv)(t, void 0, "Keyboard Shortcut"), !1)
            );
        },
    },
    [U.IWg.OPEN_CHANNEL_TAB]: a.T3,
    [U.IWg.CLOSE_CHANNEL_TAB]: a.nK,
    [U.IWg.REOPEN_CLOSED_CHANNEL_TAB]: a.Ji,
    [U.IWg.TOGGLE_CHANNEL_TAB_PIN]: a.P$,
    [U.IWg.MOVE_CHANNEL_TAB_EARLIER]: a.VT,
    [U.IWg.MOVE_CHANNEL_TAB_LATER]: a.$J,
    [U.IWg.JUMP_TO_CHANNEL_TAB]: a.hH,
    [U.IWg.SEARCH_EMOJIS]: z.L,
    [U.IWg.SEARCH_GIFS]: X.T,
    [U.IWg.SEARCH_STICKERS]: q.w,
    [U.IWg.TOGGLE_HOTKEYS]: ei.z,
    [U.IWg.JUMP_TO_FIRST_UNREAD]: B.s,
    [U.IWg.CREATE_GUILD]: {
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
    [U.IWg.UPLOAD_FILE]: {
        binds: ["mod+shift+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = d.A.getChannel(u.Ay.getChannelId());
            return (null == e || e.isManaged() || M._.dispatch(U.jej.UPLOAD_FILE, { channelId: e.id }), !1);
        },
    },
    [U.IWg.RECORD_VOICE_MESSAGE]: {
        binds: W ? ["ctrl+shift+d"] : ["alt+r"],
        comboKeysBindGlobal: !0,
        action(e) {
            if (!(e.repeat || P.A.hasLayers() || (0, S.ue)()) && M._.hasSubscribers(U.jej.RECORD_VOICE_MESSAGE))
                return (M._.dispatchToLastSubscribed(U.jej.RECORD_VOICE_MESSAGE), !1);
        },
    },
    [U.IWg.RETURN_TO_AUDIO_CHANNEL]: K.u,
    [U.IWg.CALL_ACCEPT]: E.Yo,
    [U.IWg.CALL_START]: E.OX,
    [U.IWg.FOCUS_SEARCH]: {
        binds: ["mod+f", "mod+shift+f"],
        comboKeysBindGlobal: !0,
        action(e, t) {
            if (P.A.hasLayers() || (0, S.ue)()) return;
            let n = !t.includes("shift"),
                i = d.A.getChannel(u.Ay.getChannelId());
            return null == i ||
                i.type !== U.rbe.GUILD_APP ||
                (0, L.rm)() ||
                v.Ay.getCurrentSidebarChannelId(i.id) === i.id ||
                v.Ay.getSection(i.id) === U.YvQ.SEARCH
                ? (M._.dispatch(U.jej.FOCUS_SEARCH, { prefillCurrentChannel: n }), !1)
                : ((0, D.C)({ prefillCurrentChannel: n }), (0, b.ci)(i.guild_id, i.id), !1);
        },
    },
    [U.IWg.JUMP_TO_CURRENT_CALL]: {
        binds: ["mod+shift+alt+v"],
        comboKeysBindGlobal: !0,
        action(e) {
            (e.preventDefault(), e.stopPropagation());
            let t = G.A.getGuildId(),
                n = G.A.getChannelId();
            return (null != n && (0, w.i)(t ?? U.ME, n), !1);
        },
    },
    [U.IWg.ZOOM_IN]: eh.Ur,
    [U.IWg.ZOOM_OUT]: eh.hU,
    [U.IWg.ZOOM_RESET]: eh.O$,
    [U.IWg.BROWSER_DEVTOOLS]: {
        binds: ["mod+alt+i"],
        comboKeysBindGlobal: !0,
        action(e) {
            if ((0, y.HZ)() && "discord.com" === location.host) return (e.preventDefault(), e.stopPropagation(), !1);
        },
    },
    [U.IWg.OPEN_CONTEXT_MENU]: {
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
    [U.IWg.COPY_CHANNEL_LINK]: {
        binds: ["mod+shift+l"],
        comboKeysBindGlobal: !0,
        action() {
            let e = u.Ay.getChannelId();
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
                binds: eT(U.IWg.SERVER_PREV, U.IWg.SERVER_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t["+Wem6h"]),
                binds: eT(U.IWg.CHANNEL_PREV, U.IWg.CHANNEL_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t["+2fcdz"]),
                binds: eT(U.IWg.NAVIGATE_BACK, U.IWg.NAVIGATE_FORWARD),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t.eVmj1H),
                binds: eT(U.IWg.UNREAD_PREV, U.IWg.UNREAD_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t.EcqS7Y),
                binds: eT(U.IWg.MENTION_CHANNEL_PREV, U.IWg.MENTION_CHANNEL_NEXT),
                group: "NAVIGATION",
            },
            { description: g.intl.string(g.t["4I3pwW"]), binds: eT(U.IWg.JUMP_TO_CURRENT_CALL), group: "NAVIGATION" },
            { description: g.intl.string(g.t.Bqss72), binds: eT(U.IWg.TOGGLE_PREVIOUS_GUILD), group: "NAVIGATION" },
            { description: g.intl.string(g.t.yYsRlD), binds: eT(U.IWg.QUICKSWITCHER_SHOW), group: "NAVIGATION" },
            {
                description: g.intl.string(g.t.O7ouXO),
                binds: eT(U.IWg.CREATE_GUILD),
                group: "NAVIGATION",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.Lns0Fc), binds: ["mod+d"], group: "DND" },
            { description: g.intl.string(g.t.dmMqay), binds: ["up", "down"], group: "DND" },
            { description: g.intl.string(g.t["cs/HVH"]), binds: ["spacebar", "enter"], group: "DND" },
            { description: g.intl.string(g.t["1ioMJQ"]), binds: ["esc"], group: "DND", groupEnd: !0 },
            { description: g.intl.string(g.t.UaXAPx), binds: eT(U.IWg.MARK_SERVER_READ), group: "CHAT" },
            { description: g.intl.string(g.t["5X9vFj"]), binds: eT(U.IWg.MARK_CHANNEL_READ), group: "CHAT" },
            ...(e
                ? []
                : [
                      {
                          description: g.intl.string(g.t.wxQFsl),
                          binds: eT(U.IWg.REOPEN_CLOSED_CHANNEL_TAB),
                          group: "CHAT",
                      },
                  ]),
            { description: g.intl.string(g.t["ZxGD+G"]), binds: eT(U.IWg.CREATE_THREAD), group: "CHAT" },
            { description: g.intl.string(g.t["C+XV7f"]), binds: eT(U.IWg.TOGGLE_CHANNEL_PINS), group: "CHAT" },
            { description: g.intl.string(g.t["Q+YV/T"]), binds: eT(U.IWg.TOGGLE_INBOX), group: "CHAT" },
            { description: g.intl.string(g.t["YEjV+W"]), binds: eT(U.IWg.MARK_TOP_INBOX_CHANNEL_READ), group: "CHAT" },
            { description: g.intl.string(g.t.AcBI9S), binds: eT(U.IWg.TOGGLE_USERS), group: "CHAT" },
            { description: g.intl.string(g.t.JoxNnl), binds: eT(U.IWg.SEARCH_EMOJIS), group: "CHAT" },
            { description: g.intl.string(g.t["3PHxo8"]), binds: eT(U.IWg.SEARCH_GIFS), group: "CHAT" },
            { description: g.intl.string(g.t.YFl7eb), binds: eT(U.IWg.SEARCH_STICKERS), group: "CHAT" },
            { description: g.intl.string(g.t.L3RYYJ), binds: eT(U.IWg.SCROLL_UP, U.IWg.SCROLL_DOWN), group: "CHAT" },
            { description: g.intl.string(g.t["3HAurM"]), binds: eT(U.IWg.JUMP_TO_FIRST_UNREAD), group: "CHAT" },
            { description: g.intl.string(g.t.rrYBEu), binds: eT(U.IWg.TEXTAREA_FOCUS), group: "CHAT" },
            {
                description: g.intl.string(g.t.Wknt9M),
                binds: eT(U.IWg.RECORD_VOICE_MESSAGE),
                group: "CHAT",
                predicate: Y,
            },
            { description: g.intl.string(g.t.sUJlPL), binds: eT(U.IWg.UPLOAD_FILE), group: "CHAT" },
            {
                description: g.intl.string(g.t["A+Fv0R"]),
                binds: eT(U.IWg.COPY_CHANNEL_LINK),
                group: "CHAT",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.tL6eVW), binds: eT(U.IWg.TOGGLE_MUTE), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t["QXe/7T"]), binds: eT(U.IWg.TOGGLE_DEAFEN), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.d6UIii), binds: eT(U.IWg.CALL_ACCEPT), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.IcEW06), binds: eT(U.IWg.MARK_CHANNEL_READ), group: "VOICE_AND_VIDEO" },
            {
                description: g.intl.string(g.t.WN2dsS),
                binds: eT(U.IWg.CALL_START),
                group: "VOICE_AND_VIDEO",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.rUK0kk), binds: eT(U.IWg.SEARCH_SOUNDBOARD), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.vkGkSn), binds: eT(U.IWg.TOGGLE_HELP), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t.FJvZ87), binds: eT(U.IWg.FOCUS_SEARCH), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t["FiWl/T"]), binds: eT(U.IWg.OPEN_CONTEXT_MENU), group: "MISCELLANEOUS" },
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
            { description: g.intl.string(g.t.z9c6mt), binds: eT(U.IWg.VIBE_WITH_WUMPUS), group: "MISCELLANEOUS" },
        ];
    return (
        e &&
            t.push(
                { description: g.intl.string(g.t.yAZgxF), binds: eT(U.IWg.OPEN_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.Zv4BCi), binds: eT(U.IWg.CLOSE_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.SCHdnZ), binds: eT(U.IWg.REOPEN_CLOSED_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.S59LxB), binds: eT(U.IWg.TOGGLE_CHANNEL_TAB_PIN), group: "TABS" },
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
