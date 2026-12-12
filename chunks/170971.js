n.d(t, {
    nK: () => L,
    hH: () => U,
    VT: () => P,
    $J: () => M,
    T3: () => C,
    Ji: () => b,
    P$: () => D,
    Vt: () => R,
    xU: () => y,
    Dc: () => O,
});
var i = n(333007),
    r = n(621466),
    a = n(265422),
    s = n(967198),
    l = n(203982),
    o = n(652215),
    d = n(793322),
    c = n(174768),
    u = n(186111),
    _ = n(114129),
    E = n(442325),
    A = n(716099),
    f = n(858760),
    h = n(487688),
    I = n(765178),
    p = n(47167),
    m = n(734057),
    g = n(994500),
    T = n(287809),
    S = n(146587),
    N = n(254838);
let C = {
    binds: ["mod+t"],
    comboKeysBindGlobal: !0,
    action: () =>
        (!c.A.isOpen() || !!c.A.isTabPicker()) &&
        ((0, f.Z6)("OPEN_CHANNEL_TAB")
            ? !(0, A.k)("keyboard_shortcut") && void 0
            : (u.A.hasLayers() || (0, d.WU)(), !1)),
};
function O(e) {
    (0, f.Z6)("openNewChannelTab") && (0, A.k)(e);
}
function R(e) {
    if (!(0, f.Z6)("CLOSE_CHANNEL_TAB") || (0, h.w)()) return !1;
    let t = E.A.getActiveTab();
    return null != t && !(E.A.getTabs().length <= 1) && ((0, _.f5)(t.id, e), !0);
}
function y(e) {
    (0, f.Z6)("cycleActiveChannelTab") && !(0, h.w)() && (0, _.TC)(e);
}
let L = {
        binds: ["mod+w"],
        comboKeysBindGlobal: !0,
        action() {
            if (R("keyboard_shortcut")) return !1;
        },
    },
    b = {
        binds: ["mod+shift+t"],
        comboKeysBindGlobal: !0,
        action: () =>
            (0, f.Z6)("REOPEN_CLOSED_CHANNEL_TAB")
                ? (0, h.w)() || 0 === E.A.getRecentlyClosed().length
                    ? void 0
                    : ((0, N.H)() && (0, _.G1)(), !1)
                : (null != s.A.getGuildId() && (0, a.i)(o.ME), l._.safeDispatch(o.jej.TOGGLE_DM_CREATE), !1),
    },
    D = {
        binds: ["mod+shift+p"],
        comboKeysBindGlobal: !0,
        action() {
            if (!(0, f.Z6)("TOGGLE_CHANNEL_TAB_PIN") || (0, h.w)()) return;
            let e = E.A.getActiveTab();
            if (null != e) return ((0, _.RL)(e.id, !e.pinned, "keyboard_shortcut"), !1);
        },
    };
function v(e) {
    if (!(0, f.Z6)("MOVE_CHANNEL_TAB") || (0, h.w)()) return;
    let t = document.activeElement;
    if (!(0, r.vq)(t, HTMLElement)) return;
    let n = t.closest("[data-channel-tab-id]")?.dataset.channelTabId;
    if (null != n)
        return (
            (0, i.flushSync)(() =>
                (function (e, t) {
                    let n,
                        i = E.A.getTabs(),
                        r = i.findIndex((t) => t.id === e);
                    if (((n = i[r + t]), -1 === r || null == n || n.pinned !== i[r].pinned)) return !1;
                    let a = r + t;
                    return (
                        (0, _.Aq)(e, a),
                        I.O.announce(
                            S.intl.formatToPlainString(S.t["7Hx0g8"], {
                                tabName: (function (e) {
                                    if ("route" === e.kind) return e.routeLabel;
                                    let t = m.A.getChannel(e.channelId);
                                    return null != t ? (0, p.m1)(t, T.default, g.A) : S.intl.string(S.t.zLZPmk);
                                })(i[r]),
                                position: a + 1,
                                count: i.length,
                            }),
                        ),
                        !0
                    );
                })(n, e),
            ),
            document.activeElement !== t && t.isConnected && t.focus(),
            !1
        );
}
let P = { binds: ["ctrl+shift+up"], comboKeysBindGlobal: !0, action: () => v(-1) },
    M = { binds: ["ctrl+shift+down"], comboKeysBindGlobal: !0, action: () => v(1) },
    U = {
        binds: ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((e) => `ctrl+shift+${e}`),
        comboKeysBindGlobal: !0,
        action(e, t) {
            if (!(0, f.Z6)("JUMP_TO_CHANNEL_TAB") || (0, h.w)()) return;
            let n = E.A.getTabs(),
                i = parseInt(t.slice(-1), 10),
                r = 9 === i ? n[n.length - 1] : n[i - 1];
            if (null != r) return ((0, _.ZD)(r.id, "keyboard_number"), !1);
        },
    };
