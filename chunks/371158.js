var i = e(477900),
    a = e(582128),
    r = e(404938),
    l = e(28863),
    s = e(834730),
    c = e(181658),
    o = e(976860),
    d = e(253932),
    u = e(780964),
    p = e(830543),
    f = e(766075),
    h = e(652215),
    g = e(564382),
    k = e(146587);
e.d(
    n,
    {},
    {
        default: function (t) {
            let { transitionState: n, onClose: e } = t,
                [C, S] = a.useState(!1),
                [x, E] = a.useState(null);
            function b() {
                ((0, f.openUserSettings)(u.WebUserSettings.FAMILY_CENTER_PANEL), e());
            }
            return (0, i.jsx)(r.a, {
                transitionState: n,
                onClose: e,
                title: k.intl.string(g.default.VGB30H),
                subtitle: k.intl.format(g.default["CrZZ+p"], {
                    openSettingsHook: (t, n) => (0, i.jsx)(l.Anchor, { onClick: b, children: t }, n),
                }),
                actions: [
                    { variant: "secondary", text: k.intl.string(k.t["ETE/oC"]), onClick: e },
                    {
                        text: k.intl.string(g.default.cSb7U0),
                        onClick: async function () {
                            (E(null), S(!0));
                            try {
                                (await d.dm.updateSetting(!1), (0, o.pX)(h.BVt.FRIENDS), (0, p.default)(), e());
                            } catch (t) {
                                E(new c.A(t).getAnyErrorMessage());
                            } finally {
                                S(!1);
                            }
                        },
                        loading: C,
                        variant: "critical-primary",
                    },
                ],
                children: (0, i.jsx)("div", {
                    children:
                        null != x &&
                        (0, i.jsx)(s.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: x }),
                }),
            });
        },
    },
);
