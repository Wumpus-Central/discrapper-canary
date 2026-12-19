(n.d(t, { zR: () => em, Q_: () => eA, Ay: () => eT, Bx: () => eg, zF: () => eI, Gm: () => eh }), n(321073));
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
    L = n(186111),
    b = n(203982),
    D = n(652215),
    v = n(265422),
    P = n(495867),
    M = n(64460),
    U = n(92960),
    w = n(795737),
    G = n(314519),
    x = n(675704),
    k = n(74477),
    F = n(198620);
let B = (0, y.cX)() || (0, y.Sn)();
function V() {
    return (0, F.t)() && k.A.getConfig({ location: k.R }).enabled;
}
var H = n(806964),
    j = n(552049),
    W = n(877991),
    Y = n(332779),
    K = n(274794),
    $ = n(194482),
    z = n(251494),
    X = n(82038),
    q = n(14214),
    Q = n(151199),
    J = n(975571),
    Z = n(552992),
    ee = n(851109);
let et = {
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
var en = n(478437),
    ei = n(367513),
    er = n(604681),
    ea = n(628983),
    es = n(741534),
    el = n(527212),
    eo = n(799704),
    ed = n(967198),
    eu = n(513291),
    ec = n(674272),
    e_ = n(431804),
    eE = n(406975),
    ef = n(549462),
    eA =
        (((i = {}).NAVIGATION = "NAVIGATION"),
        (i.TABS = "TABS"),
        (i.CHAT = "CHAT"),
        (i.VOICE_AND_VIDEO = "VOICE_AND_VIDEO"),
        (i.MISCELLANEOUS = "MISCELLANEOUS"),
        (i.MESSAGE = "MESSAGE"),
        (i.DND = "DND"),
        i);
function eh(e) {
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
function eI(e) {
    switch (e) {
        case "MESSAGE":
            return g.intl.string(g.t.iepGDn);
        case "DND":
            return g.intl.string(g.t.LBsB0a);
        default:
            return;
    }
}
function ep() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t.map((e) => {
        let t = em[e];
        if (null == t) throw Error(`getBindsFor(...): No bind for ${t}`);
        return t.binds[0];
    });
}
let em = {
    [D.IWg.SERVER_NEXT]: $.yx,
    [D.IWg.SERVER_PREV]: $.yv,
    [D.IWg.CHANNEL_NEXT]: f.kF,
    [D.IWg.CHANNEL_PREV]: f.Oc,
    [D.IWg.NAVIGATE_BACK]: f.GY,
    [D.IWg.NAVIGATE_FORWARD]: f.M$,
    [D.IWg.UNREAD_NEXT]: eu.mH,
    [D.IWg.UNREAD_PREV]: eu.US,
    [D.IWg.MENTION_CHANNEL_NEXT]: eu.BD,
    [D.IWg.MENTION_CHANNEL_PREV]: eu.X8,
    [D.IWg.TOGGLE_PREVIOUS_GUILD]: f.Fv,
    [D.IWg.JUMP_TO_GUILD]: M.J,
    [D.IWg.SUBMIT]: z.X,
    [D.IWg.TEXTAREA_FOCUS]: X.c,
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
                let { notificationCenterVariant: e } = (0, ee.GE)({ location: "TOGGLE_INBOX" });
                if ("sidebar" !== e) return;
                let t = u.Ay.getChannelId(),
                    n = d.A.getChannel(t);
                window.location.pathname.startsWith(D.BVt.CHANNEL(D.gNP)) && null != n
                    ? (0, v.i)(n.guild_id, t)
                    : (0, v.a)(D.BVt.CHANNEL(D.gNP, t ?? void 0));
            })(),
            b._.dispatch(D.jej.TOGGLE_INBOX),
            !1),
    },
    [D.IWg.MARK_TOP_INBOX_CHANNEL_READ]: et,
    [D.IWg.TOGGLE_USERS]: {
        binds: ["mod+u"],
        comboKeysBindGlobal: !0,
        action() {
            let e = ed.A.getGuildId(),
                t = u.Ay.getChannelId(e),
                n = d.A.getChannel(t),
                i = null != t && n?.isVocalThread() === !0 && ea.A.getUserParticipantCount(t) > 0;
            if (null != t && null != n && (n.type === en.r.GUILD_VOICE || i))
                return (ei.A.updateChatOpen(t, !ea.A.getChatOpen(t)), !1);
            if (null != t && null != n && n.type === en.r.DM) {
                let e = eo.Ay.getSection(t, n?.isDM()),
                    i = (0, el.AP)(n.getRecipientId()),
                    r = e === D.YvQ.PROFILE;
                return (
                    (0, es.am)({ displayProfile: i, isProfileOpen: !r }), er.A.toggleUserProfileSidebarSection(), !1
                );
            }
            return (er.A.toggleMembersSection(), !1);
        },
    },
    [D.IWg.TOGGLE_HELP]: {
        binds: ["mod+shift+h", "f1"],
        comboKeysBindGlobal: !0,
        action: () => (window.open(J.C), !1),
    },
    [D.IWg.VIBE_WITH_WUMPUS]: {
        binds: ["mod+alt+shift+w"],
        comboKeysBindGlobal: !0,
        action: () => ((0, ec.A)({ source: e_.y.KEYBIND }), !1),
    },
    [D.IWg.TOGGLE_MUTE]: q.VT,
    [D.IWg.TOGGLE_DEAFEN]: q.rR,
    [D.IWg.TOGGLE_CATEGORY_COLLAPSED]: Q.y,
    [D.IWg.SEARCH_SOUNDBOARD]: {
        binds: ["mod+shift+b"],
        comboKeysBindGlobal: !0,
        action: () => (b._.dispatch(D.jej.TOGGLE_SOUNDBOARD), !1),
    },
    [D.IWg.SCROLL_UP]: j.U5,
    [D.IWg.SCROLL_DOWN]: j.fz,
    [D.IWg.QUICKSWITCHER_SHOW]: x.R,
    [D.IWg.CREATE_THREAD]: {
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
    [D.IWg.OPEN_CHANNEL_TAB]: a.T3,
    [D.IWg.CLOSE_CHANNEL_TAB]: a.nK,
    [D.IWg.REOPEN_CLOSED_CHANNEL_TAB]: a.Ji,
    [D.IWg.TOGGLE_CHANNEL_TAB_PIN]: a.P$,
    [D.IWg.MOVE_CHANNEL_TAB_EARLIER]: a.VT,
    [D.IWg.MOVE_CHANNEL_TAB_LATER]: a.$J,
    [D.IWg.JUMP_TO_CHANNEL_TAB]: a.hH,
    [D.IWg.SEARCH_EMOJIS]: W.L,
    [D.IWg.SEARCH_GIFS]: Y.T,
    [D.IWg.SEARCH_STICKERS]: K.w,
    [D.IWg.TOGGLE_HOTKEYS]: Z.z,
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
            let e = d.A.getChannel(u.Ay.getChannelId());
            return (null == e || e.isManaged() || b._.dispatch(D.jej.UPLOAD_FILE, { channelId: e.id }), !1);
        },
    },
    [D.IWg.RECORD_VOICE_MESSAGE]: {
        binds: B ? ["ctrl+shift+d"] : ["alt+r"],
        comboKeysBindGlobal: !0,
        action(e) {
            if (!(e.repeat || L.A.hasLayers() || (0, S.ue)()) && b._.hasSubscribers(D.jej.RECORD_VOICE_MESSAGE))
                return (b._.dispatchToLastSubscribed(D.jej.RECORD_VOICE_MESSAGE), !1);
        },
    },
    [D.IWg.RETURN_TO_AUDIO_CHANNEL]: H.u,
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
    [D.IWg.ZOOM_IN]: eE.Ur,
    [D.IWg.ZOOM_OUT]: eE.hU,
    [D.IWg.ZOOM_RESET]: eE.O$,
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
function eg() {
    let e = (0, s.Z6)("getDefaultLayoutContent"),
        t = [
            {
                description: g.intl.string(g.t.bx4Uyz),
                binds: ep(D.IWg.SERVER_PREV, D.IWg.SERVER_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t["+Wem6h"]),
                binds: ep(D.IWg.CHANNEL_PREV, D.IWg.CHANNEL_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t["+2fcdz"]),
                binds: ep(D.IWg.NAVIGATE_BACK, D.IWg.NAVIGATE_FORWARD),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t.eVmj1H),
                binds: ep(D.IWg.UNREAD_PREV, D.IWg.UNREAD_NEXT),
                group: "NAVIGATION",
            },
            {
                description: g.intl.string(g.t.EcqS7Y),
                binds: ep(D.IWg.MENTION_CHANNEL_PREV, D.IWg.MENTION_CHANNEL_NEXT),
                group: "NAVIGATION",
            },
            { description: g.intl.string(g.t["4I3pwW"]), binds: ep(D.IWg.JUMP_TO_CURRENT_CALL), group: "NAVIGATION" },
            { description: g.intl.string(g.t.Bqss72), binds: ep(D.IWg.TOGGLE_PREVIOUS_GUILD), group: "NAVIGATION" },
            { description: g.intl.string(g.t.yYsRlD), binds: ep(D.IWg.QUICKSWITCHER_SHOW), group: "NAVIGATION" },
            {
                description: g.intl.string(g.t.O7ouXO),
                binds: ep(D.IWg.CREATE_GUILD),
                group: "NAVIGATION",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.Lns0Fc), binds: ["mod+d"], group: "DND" },
            { description: g.intl.string(g.t.dmMqay), binds: ["up", "down"], group: "DND" },
            { description: g.intl.string(g.t["cs/HVH"]), binds: ["spacebar", "enter"], group: "DND" },
            { description: g.intl.string(g.t["1ioMJQ"]), binds: ["esc"], group: "DND", groupEnd: !0 },
            { description: g.intl.string(g.t.UaXAPx), binds: ep(D.IWg.MARK_SERVER_READ), group: "CHAT" },
            { description: g.intl.string(g.t["5X9vFj"]), binds: ep(D.IWg.MARK_CHANNEL_READ), group: "CHAT" },
            ...(e
                ? []
                : [
                      {
                          description: g.intl.string(g.t.wxQFsl),
                          binds: ep(D.IWg.REOPEN_CLOSED_CHANNEL_TAB),
                          group: "CHAT",
                      },
                  ]),
            { description: g.intl.string(g.t["ZxGD+G"]), binds: ep(D.IWg.CREATE_THREAD), group: "CHAT" },
            { description: g.intl.string(g.t["C+XV7f"]), binds: ep(D.IWg.TOGGLE_CHANNEL_PINS), group: "CHAT" },
            { description: g.intl.string(g.t["Q+YV/T"]), binds: ep(D.IWg.TOGGLE_INBOX), group: "CHAT" },
            { description: g.intl.string(g.t["YEjV+W"]), binds: ep(D.IWg.MARK_TOP_INBOX_CHANNEL_READ), group: "CHAT" },
            { description: g.intl.string(g.t.AcBI9S), binds: ep(D.IWg.TOGGLE_USERS), group: "CHAT" },
            { description: g.intl.string(g.t.JoxNnl), binds: ep(D.IWg.SEARCH_EMOJIS), group: "CHAT" },
            { description: g.intl.string(g.t["3PHxo8"]), binds: ep(D.IWg.SEARCH_GIFS), group: "CHAT" },
            { description: g.intl.string(g.t.YFl7eb), binds: ep(D.IWg.SEARCH_STICKERS), group: "CHAT" },
            { description: g.intl.string(g.t.L3RYYJ), binds: ep(D.IWg.SCROLL_UP, D.IWg.SCROLL_DOWN), group: "CHAT" },
            { description: g.intl.string(g.t["3HAurM"]), binds: ep(D.IWg.JUMP_TO_FIRST_UNREAD), group: "CHAT" },
            { description: g.intl.string(g.t.rrYBEu), binds: ep(D.IWg.TEXTAREA_FOCUS), group: "CHAT" },
            {
                description: g.intl.string(g.t.Wknt9M),
                binds: ep(D.IWg.RECORD_VOICE_MESSAGE),
                group: "CHAT",
                predicate: V,
            },
            { description: g.intl.string(g.t.sUJlPL), binds: ep(D.IWg.UPLOAD_FILE), group: "CHAT" },
            {
                description: g.intl.string(g.t["A+Fv0R"]),
                binds: ep(D.IWg.COPY_CHANNEL_LINK),
                group: "CHAT",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.tL6eVW), binds: ep(D.IWg.TOGGLE_MUTE), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t["QXe/7T"]), binds: ep(D.IWg.TOGGLE_DEAFEN), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.d6UIii), binds: ep(D.IWg.CALL_ACCEPT), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.IcEW06), binds: ep(D.IWg.MARK_CHANNEL_READ), group: "VOICE_AND_VIDEO" },
            {
                description: g.intl.string(g.t.WN2dsS),
                binds: ep(D.IWg.CALL_START),
                group: "VOICE_AND_VIDEO",
                groupEnd: !0,
            },
            { description: g.intl.string(g.t.rUK0kk), binds: ep(D.IWg.SEARCH_SOUNDBOARD), group: "VOICE_AND_VIDEO" },
            { description: g.intl.string(g.t.vkGkSn), binds: ep(D.IWg.TOGGLE_HELP), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t.FJvZ87), binds: ep(D.IWg.FOCUS_SEARCH), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t["FiWl/T"]), binds: ep(D.IWg.OPEN_CONTEXT_MENU), group: "MISCELLANEOUS" },
            { description: g.intl.string(g.t.HnNtEI), binds: ["h+h+right+n+k"], group: "MISCELLANEOUS", groupEnd: !0 },
            { description: g.intl.string((0, r.dU)(g.t.fsBWmS, ef.default["1oZAMF"])), binds: ["e"], group: "MESSAGE" },
            {
                description: g.intl.string((0, r.dU)(g.t.xwMqD7, ef.default["p4zl+q"])),
                binds: ["backspace"],
                group: "MESSAGE",
            },
            { description: g.intl.string((0, r.dU)(g.t.CvQ18w, ef.default.wDVhGx)), binds: ["p"], group: "MESSAGE" },
            { description: g.intl.string((0, r.dU)(g.t.lfIHs4, ef.default.FVI1xH)), binds: ["plus"], group: "MESSAGE" },
            { description: g.intl.string(g.t["5IEsGx"]), binds: ["r"], group: "MESSAGE" },
            { description: g.intl.string(g.t.zSyDdA), binds: ["f"], group: "MESSAGE" },
            { description: g.intl.string((0, r.dU)(g.t.yGLjXF, ef.default.nb0XvB)), binds: ["s"], group: "MESSAGE" },
            {
                description: g.intl.string((0, r.dU)(g.t.JrGD7E, ef.default.AJDWNe)),
                binds: ["mod+c"],
                group: "MESSAGE",
            },
            {
                description: g.intl.string((0, r.dU)(g.t.RpE9k7, ef.default.DFqV7a)),
                binds: ["alt+enter"],
                group: "MESSAGE",
            },
            { description: g.intl.string(g.t.rrYBEu), binds: ["escape"], group: "MESSAGE", groupEnd: !0 },
            { description: g.intl.string(g.t.z9c6mt), binds: ep(D.IWg.VIBE_WITH_WUMPUS), group: "MISCELLANEOUS" },
        ];
    return (
        e &&
            t.push(
                { description: g.intl.string(g.t.yAZgxF), binds: ep(D.IWg.OPEN_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.Zv4BCi), binds: ep(D.IWg.CLOSE_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.SCHdnZ), binds: ep(D.IWg.REOPEN_CLOSED_CHANNEL_TAB), group: "TABS" },
                { description: g.intl.string(g.t.S59LxB), binds: ep(D.IWg.TOGGLE_CHANNEL_TAB_PIN), group: "TABS" },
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
let eT = em;
