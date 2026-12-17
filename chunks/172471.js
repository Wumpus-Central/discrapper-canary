n.d(t, { F: () => x });
var i = n(419954),
    s = n(780964),
    l = n(477900),
    r = n(582128),
    a = n(855986),
    o = n(192308),
    u = n(890497),
    c = n(817281),
    d = n(773669),
    g = n(766075),
    m = n(941933),
    A = n(146587),
    E = n(536854),
    S = n(72290);
function h() {
    let e = (0, a.bG)([d.default], () => d.default.locale),
        [t, i] = r.useState(e),
        h = r.useMemo(
            () =>
                (0, A.getAvailableLocales)().map((e) => {
                    let t;
                    try {
                        t = n(579832)(`./${e.value}.png`);
                    } catch (e) {
                        t = n(432706);
                    }
                    return {
                        id: e.value,
                        value: e.value,
                        label: e.name,
                        leading: (0, l.jsx)("div", {
                            className: E.Jt,
                            "aria-hidden": !0,
                            children: (0, l.jsx)("img", { alt: "", src: t, className: E.Eb }),
                        }),
                        trailing: (0, l.jsx)("span", { className: E.hI, children: A.intl.string(e.localizedName) }),
                    };
                }),
            [],
        ),
        f = r.useCallback((e) => {
            (i(e),
                S.nextTick(() => {
                    (c.Ay.updateLocale(e),
                        (0, o.Oo)(m.y) && (0, g.openUserSettings)(s.WebUserSettings.LANGUAGE_AND_TIME_PANEL));
                }));
        }, []);
    return (0, l.jsx)(u.Z, {
        selectionMode: "single",
        label: A.intl.string(A.t["mx+sp7"]),
        description: A.intl.string(A.t.rTPlcq),
        value: t,
        options: h,
        onSelectionChange: f,
    });
}
let f = (0, i.E2)(s.WebUserSettings.LANGUAGE_SELECT_SETTING, {
    useSearchTerms: () => [A.intl.string(A.t.IHMsPn)],
    Component: () => (0, l.jsx)(h, {}),
});
var p = n(873298),
    b = n(253932);
let T = (0, i.Qx)(s.WebUserSettings.TIME_FORMAT_SETTING, {
        useSearchTerms: () => [A.intl.string(A.t.dyamEI), A.intl.string(A.t.p8NOwi), A.intl.string(A.t["+o/sOo"])],
        useTitle: () => A.intl.string(A.t.dyamEI),
        useValue: () => b.PZ.useSetting(),
        setValue: (e) => b.PZ.updateSetting(e),
        useOptions: function () {
            return [
                { name: A.intl.string(A.t.FMWYvb), value: p.PZ.AUTO },
                { name: A.intl.string(A.t.p8NOwi), value: p.PZ.H12 },
                { name: A.intl.string(A.t["+o/sOo"]), value: p.PZ.H23 },
            ];
        },
    }),
    x = (0, i.zZ)(s.WebUserSettings.LANGUAGE_AND_TIME_CATEGORY, { buildLayout: () => [f, T] });
