var e = t(477900),
    i = t(582128),
    u = t(855986),
    c = t(477782),
    r = t(444570),
    a = t(152367),
    o = t(625903),
    d = t(615606),
    s = t(911040),
    A = t(64656),
    g = t(919417),
    p = t(596556),
    y = t(46486),
    f = t(381991),
    h = t(260498),
    I = t(95264),
    j = t(442331),
    v = t(616334),
    P = t(246338),
    b = t(913396),
    x = t(914315),
    _ = t(215380),
    w = t(146587);
let m = { remix: null, edit: null, settings: null, showOverlay: null, devicePermissions: null };
t.d(
    l,
    {},
    {
        A: function (n, l) {
            let { includeSettings: t = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                G = (0, P.w$)(n, l),
                C = (0, b.A)(G ? n : null),
                D = C?.id ?? null,
                F = n.guild_id ?? null,
                k = (0, x.A)(n, l);
            i.useEffect(() => {
                null != D && (0, p.ensureConnection)(D);
            }, [D]);
            let M = (0, u.bG)([j.A], () => null != D && null != j.A.getSettings(D), [D]),
                S = (0, A.A)((0, s.A)(n).frameId),
                V = (0, d.q)(n)?.id ?? null,
                W = (0, g.V5)(V),
                q = (0, y.A)(V);
            return G && null != F
                ? {
                      remix:
                          null != k
                              ? (0, e.jsx)(
                                    c.Dr,
                                    {
                                        id: "conjure-remix",
                                        icon: r.PaperPlusIcon,
                                        leadingAccessory: { type: "icon", icon: r.PaperPlusIcon },
                                        label: w.intl.string(_.default.XWgAfc),
                                        action: () => (0, I.A)(k, F),
                                    },
                                    "remix",
                                )
                              : null,
                      edit:
                          null != C
                              ? (0, e.jsx)(
                                    c.Dr,
                                    {
                                        id: "conjure-edit",
                                        icon: a.MagicWandIcon,
                                        leadingAccessory: { type: "icon", icon: a.MagicWandIcon },
                                        label: w.intl.string(_.default.jMMrDM),
                                        action: () => (0, f.A)(C.id, "app_channel"),
                                    },
                                    "edit",
                                )
                              : null,
                      settings:
                          null != C && t && (M || (0, h.PV)(C))
                              ? (0, e.jsx)(
                                    c.Dr,
                                    {
                                        id: "conjure-settings",
                                        icon: o.SettingsIcon,
                                        leadingAccessory: { type: "icon", icon: o.SettingsIcon },
                                        label: w.intl.string(_.default.I2XSKe),
                                        action: () => (0, v.A)(C.id, { guildId: F, initialTab: "app" }),
                                    },
                                    "settings",
                                )
                              : null,
                      showOverlay:
                          S && null != V
                              ? (0, e.jsx)(
                                    c.sL,
                                    {
                                        id: "conjure-show-overlay",
                                        label: w.intl.string(_.default.FQb5Z3),
                                        checked: W,
                                        action: () => (0, g.Gt)(V, !W),
                                    },
                                    "show-overlay",
                                )
                              : null,
                      devicePermissions: q,
                  }
                : m;
        },
    },
);
