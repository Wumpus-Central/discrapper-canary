n.d(t, {
    nK: () => N,
    hH: () => L,
    VT: () => R,
    $J: () => y,
    T3: () => m,
    P$: () => C,
    Vt: () => T,
    xU: () => S,
    Dc: () => g,
});
var i = n(333007),
    r = n(621466),
    a = n(793322),
    s = n(174768),
    l = n(186111),
    o = n(114129),
    d = n(442325),
    c = n(716099),
    u = n(858760),
    _ = n(487688),
    E = n(765178),
    A = n(47167),
    f = n(734057),
    h = n(994500),
    I = n(287809),
    p = n(146587);
let m = {
    binds: ["mod+t"],
    comboKeysBindGlobal: !0,
    action: () =>
        (!s.A.isOpen() || !!s.A.isTabPicker()) &&
        ((0, u.Z6)("OPEN_CHANNEL_TAB")
            ? !(0, c.k)("keyboard_shortcut") && void 0
            : (l.A.hasLayers() || (0, a.WU)(), !1)),
};
function g(e) {
    (0, u.Z6)("openNewChannelTab") && (0, c.k)(e);
}
function T(e) {
    if (!(0, u.Z6)("CLOSE_CHANNEL_TAB") || (0, _.w)()) return !1;
    let t = d.A.getActiveTab();
    return null != t && !(d.A.getTabs().length <= 1) && ((0, o.f5)(t.id, e), !0);
}
function S(e) {
    (0, u.Z6)("cycleActiveChannelTab") && !(0, _.w)() && (0, o.TC)(e);
}
let N = {
        binds: ["mod+w"],
        comboKeysBindGlobal: !0,
        action() {
            if (T("keyboard_shortcut")) return !1;
        },
    },
    C = {
        binds: ["mod+shift+p"],
        comboKeysBindGlobal: !0,
        action() {
            if (!(0, u.Z6)("TOGGLE_CHANNEL_TAB_PIN") || (0, _.w)()) return;
            let e = d.A.getActiveTab();
            if (null != e) return ((0, o.RL)(e.id, !e.pinned, "keyboard_shortcut"), !1);
        },
    };
function O(e) {
    if (!(0, u.Z6)("MOVE_CHANNEL_TAB") || (0, _.w)()) return;
    let t = document.activeElement;
    if (!(0, r.vq)(t, HTMLElement)) return;
    let n = t.closest("[data-channel-tab-id]")?.dataset.channelTabId;
    if (null != n)
        return (
            (0, i.flushSync)(() =>
                (function (e, t) {
                    let n,
                        i = d.A.getTabs(),
                        r = i.findIndex((t) => t.id === e);
                    if (((n = i[r + t]), -1 === r || null == n || n.pinned !== i[r].pinned)) return !1;
                    let a = r + t;
                    return (
                        (0, o.Aq)(e, a),
                        E.O.announce(
                            p.intl.formatToPlainString(p.t["7Hx0g8"], {
                                tabName: (function (e) {
                                    if ("route" === e.kind) return e.routeLabel;
                                    let t = f.A.getChannel(e.channelId);
                                    return null != t ? (0, A.m1)(t, I.default, h.A) : p.intl.string(p.t.zLZPmk);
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
let R = { binds: ["ctrl+shift+up"], comboKeysBindGlobal: !0, action: () => O(-1) },
    y = { binds: ["ctrl+shift+down"], comboKeysBindGlobal: !0, action: () => O(1) },
    L = {
        binds: ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((e) => `ctrl+shift+${e}`),
        comboKeysBindGlobal: !0,
        action(e, t) {
            if (!(0, u.Z6)("JUMP_TO_CHANNEL_TAB") || (0, _.w)()) return;
            let n = d.A.getTabs(),
                i = parseInt(t.slice(-1), 10),
                r = 9 === i ? n[n.length - 1] : n[i - 1];
            if (null != r) return ((0, o.ZD)(r.id, "keyboard_number"), !1);
        },
    };
