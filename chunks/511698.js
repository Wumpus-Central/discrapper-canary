var l = n(855986),
    s = n(192308),
    r = n(628983),
    a = n(186111);
n.d(
    t,
    {},
    {
        Gf: function () {
            let e = (0, l.bG)([a.A], () => a.A.hasLayers());
            return (function (e) {
                let { hasLayers: t, isAppFullscreened: n, hasModalOpen: l } = e;
                return t || n || l;
            })({
                hasLayers: e,
                isAppFullscreened: (0, l.bG)([r.A], () => r.A.isFullscreenInContext()),
                hasModalOpen: (0, s.Rv)(),
            });
        },
        ie: function (e) {
            let { isQuestBarVisible: t, isQuestBarObscured: n } = e;
            return t && !n;
        },
    },
);
