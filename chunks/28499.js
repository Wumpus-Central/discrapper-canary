t.d(n, { A: () => T });
var i = t(477900);
t(582128);
var r = t(284009),
    s = t.n(r),
    c = t(855986),
    d = t(165862),
    o = t(477782),
    a = t(820284),
    l = t(688810),
    u = t(270816),
    g = t(287809),
    p = t(855187),
    A = t(625903),
    b = t(474397),
    h = t(780964),
    v = t(766075),
    S = t(652215),
    U = t(146587),
    C = t(731854);
function T(e) {
    let { onClose: n, onSelect: t, minimal: r = !1, appContext: T, onInteraction: f } = e,
        { analyticsLocations: x } = (0, l.Ay)(),
        I = (0, c.bG)([g.default], () => {
            let e = g.default.getCurrentUser();
            return (s()(null != e, "VideoDeviceMenu: currentUser cannot be undefined"), e);
        }),
        j = (0, u.H)({ deviceType: C.oh.VIDEO_INPUT, analyticsLocations: x, asSubmenu: r }),
        y = (0, p.A)(I.id, T),
        E = (function (e) {
            let { analyticsLocations: n } = (0, l.Ay)();
            return (0, i.jsx)(o.Dr, {
                id: "video-settings",
                label: U.intl.string(U.t.LKzQSF),
                action: () => {
                    ((0, v.openUserSettings)(h.WebUserSettings.CAMERA_CATEGORY, { analyticsLocations: n }),
                        (0, b.A)(e, e === S.BRT.POPOUT));
                },
                icon: A.SettingsIcon,
                leadingAccessory: { type: "icon", icon: A.SettingsIcon },
            });
        })(T);
    return (0, i.jsx)(a.A, {
        object: S.ZSU.CONTEXT_MENU,
        children: (0, i.jsxs)(d.W, {
            "data-menu-migrated": !0,
            onClose: n,
            navId: "video-device-context",
            variant: "fixed",
            "aria-label": U.intl.string(U.t.F122Gz),
            onSelect: t,
            onInteraction: f,
            children: [j, (0, i.jsxs)(o.rX, { children: [y, r ? E : null] })],
        }),
    });
}
