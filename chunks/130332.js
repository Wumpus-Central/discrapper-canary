var t = e(477900),
    i = e(582128),
    u = e(855986),
    c = e(477782),
    r = e(444570),
    o = e(152367),
    a = e(625903),
    d = e(615606),
    s = e(911040),
    A = e(64656),
    g = e(919417),
    p = e(596556),
    y = e(46486),
    f = e(381991),
    I = e(260498),
    b = e(95264),
    h = e(442331),
    v = e(616334),
    _ = e(246338),
    j = e(913396),
    x = e(914315),
    G = e(258576),
    P = e(146587);
let w = { remix: null, edit: null, settings: null, showOverlay: null, devicePermissions: null };
e.d(
    n,
    {},
    {
        A: function (l, n) {
            let { includeSettings: e = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                m = (0, _.w$)(l, n),
                D = (0, j.A)(m ? l : null),
                M = D?.id ?? null,
                F = l.guild_id ?? null,
                k = (0, x.A)(l, n);
            i.useEffect(() => {
                null != M && (0, p.ensureConnection)(M);
            }, [M]);
            let S = (0, u.bG)([h.A], () => null != M && null != h.A.getSettings(M), [M]),
                C = (0, A.A)((0, s.A)(l).frameId),
                E = (0, d.q)(l)?.id ?? null,
                L = (0, g.V5)(E),
                U = (0, y.A)(E);
            return m && null != F
                ? {
                      remix:
                          null != k
                              ? (0, t.jsx)(
                                    c.Dr,
                                    {
                                        id: "conjure-remix",
                                        icon: r.PaperPlusIcon,
                                        leadingAccessory: { type: "icon", icon: r.PaperPlusIcon },
                                        label: P.intl.string(G.default.XWgAfc),
                                        action: () => (0, b.A)(k, F),
                                    },
                                    "remix",
                                )
                              : null,
                      edit:
                          null != D
                              ? (0, t.jsx)(
                                    c.Dr,
                                    {
                                        id: "conjure-edit",
                                        icon: o.MagicWandIcon,
                                        leadingAccessory: { type: "icon", icon: o.MagicWandIcon },
                                        label: P.intl.string(G.default.jMMrDM),
                                        action: () => (0, f.A)(D.id, "app_channel"),
                                    },
                                    "edit",
                                )
                              : null,
                      settings:
                          null != D && e && (S || (0, I.PV)(D))
                              ? (0, t.jsx)(
                                    c.Dr,
                                    {
                                        id: "conjure-settings",
                                        icon: a.SettingsIcon,
                                        leadingAccessory: { type: "icon", icon: a.SettingsIcon },
                                        label: P.intl.string(G.default.I2XSKe),
                                        action: () => (0, v.A)(D.id, { guildId: F, initialTab: "app" }),
                                    },
                                    "settings",
                                )
                              : null,
                      showOverlay:
                          C && null != E
                              ? (0, t.jsx)(
                                    c.sL,
                                    {
                                        id: "conjure-show-overlay",
                                        label: P.intl.string(G.default.FQb5Z3),
                                        checked: L,
                                        action: () => (0, g.Gt)(E, !L),
                                    },
                                    "show-overlay",
                                )
                              : null,
                      devicePermissions: U,
                  }
                : w;
        },
    },
);
