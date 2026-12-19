l.d(r, { A: () => v });
var n = l(582128),
    o = l(503698),
    t = l.n(o),
    i = l(317097),
    s = l(855986),
    u = l(366010),
    a = l(112834),
    c = l(775602),
    d = l(345815),
    m = l(590703),
    h = l(543699),
    A = l(164636),
    f = l(374994),
    g = l(646514),
    E = l(996988);
let T = {
        [E.d.POPOUT]: "user-profile-popout",
        [E.d.MODAL_V2]: "user-profile-modal-v2",
        [E.d.SIDEBAR]: "user-profile-sidebar",
        [E.d.VIDEO_TILE_BACKGROUND]: "user-profile-video-tile-background",
        [E.d.EMBED]: "user-profile-embed",
    },
    p = Object.freeze({
        "--profile-gradient-primary-color": "var(--background-surface-high)",
        "--profile-gradient-secondary-color": "var(--background-surface-high)",
        "--profile-gradient-overlay-color": "rgba(0, 0, 0, 0)",
        "--profile-gradient-button-color": "var(--background-mod-subtle)",
        "--profile-gradient-modal-background-color": "var(--background-base-lower)",
    });
function v(e) {
    let r,
        { theme: l, themeType: o, primaryColor: E, secondaryColor: v, forceUserTheme: b = !1 } = e,
        [O, _] = (0, s.yK)([c.Ay], () => [c.Ay.desaturateUserColors, c.Ay.syncProfileThemeWithUserTheme]),
        y =
            ((r = (0, A.bG)([c.Ay], () => c.Ay.saturation)),
            (0, n.useMemo)(() => {
                if (null == l) return null;
                let e = { theme: l, saturation: r };
                return {
                    overlaySyncedWithUserTheme:
                        g.A.colors.PROFILE_GRADIENT_OVERLAY_SYNCED_WITH_USER_THEME.resolve(e).hex(),
                    overlay: g.A.colors.PROFILE_GRADIENT_OVERLAY.resolve(e).hex(),
                    sectionBox: g.A.colors.PROFILE_GRADIENT_SECTION_BOX.resolve(e).hex(),
                    dividerOpacity: l === (0, f.$D)().DARK ? 0.24 : 0.12,
                    rolePillBackgroundColor: g.A.colors.PROFILE_GRADIENT_ROLE_PILL_BACKGROUND.resolve(e).hex(),
                };
            }, [l, r])),
        D = _ || b ? y?.overlaySyncedWithUserTheme : y?.overlay;
    return {
        profileThemeStyle: (0, n.useMemo)(() => {
            if (null == E || null == v || null == y || null == D) return p;
            function e(e, r) {
                return (0, i.$k)(e, O, null, r);
            }
            return {
                "--profile-gradient-primary-color": e(E),
                "--profile-gradient-secondary-color": e(v),
                "--profile-gradient-overlay-color": D,
                "--profile-gradient-button-color": e((0, h.wg)(E)),
                "--profile-gradient-modal-background-color": e((0, h.v2)(E, v, _ || b ? l : void 0)),
                ...(0, d.Zk)({
                    enabled: !0,
                    primaryColor: E,
                    secondaryColor: v,
                    isDarkTheme: (0, u.M)(l),
                    textMixAmount: 25,
                }),
            };
        }, [E, v, y, D, _, b, l, O]),
        profileThemeClassName: t()((0, a.m)(l), null != o ? { [T[o]]: !0 } : void 0, {
            [m.Gc]: null != E,
            "custom-user-profile-theme": null != E,
            "profile-theme-synced-with-user-theme": null != E && (_ || b),
        }),
    };
}
