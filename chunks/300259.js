var i = n(793322),
    r = n(174768),
    a = n(186111),
    s = n(114129),
    l = n(442325),
    o = n(716099),
    d = n(858760),
    c = n(487688);
n.d(
    t,
    {},
    {
        P$: {
            binds: ["mod+shift+p"],
            comboKeysBindGlobal: !0,
            action() {
                if (!(0, d.Z6)("TOGGLE_CHANNEL_TAB_PIN") || (0, c.w)()) return;
                let e = l.A.getActiveTab();
                if (null != e) return ((0, s.RL)(e.id, !e.pinned, "keyboard_shortcut"), !1);
            },
        },
        T3: {
            binds: ["mod+t"],
            comboKeysBindGlobal: !0,
            action: () =>
                (!r.A.isOpen() || !!r.A.isTabPicker()) &&
                ((0, d.Z6)("OPEN_CHANNEL_TAB")
                    ? !(0, o.k)("keyboard_shortcut") && void 0
                    : (a.A.hasLayers() || (0, i.WU)(), !1)),
        },
        nK: {
            binds: ["mod+w"],
            comboKeysBindGlobal: !0,
            action() {
                if (!(0, d.Z6)("CLOSE_CHANNEL_TAB") || (0, c.w)()) return;
                let e = l.A.getActiveTab();
                if (null != e && !(l.A.getTabs().length <= 1)) return ((0, s.f5)(e.id, "keyboard_shortcut"), !1);
            },
        },
    },
);
