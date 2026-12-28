t.d(n, { A: () => V });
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
    b = t(945810),
    x = t(696451),
    _ = t(71393),
    w = t(576705),
    m = t(287809),
    G = t(490342);
function C(l) {
    let n = (0, P.us)(l),
        t = l?.guild_id ?? null;
    return (0, u.bG)(
        [h.Ay, _.A, x.Ay, w.A, m.default, b.Bt],
        () => {
            if (null == n) return null;
            let l = h.Ay.findProjectByApplicationId(n);
            return null == l || (0, h.PV)(l) || (l.guild_id === t && (0, G.A)(l, "useConjureChannelProject"))
                ? l
                : null;
        },
        [n, t],
    );
}
var D = t(233470),
    F = t(200391),
    k = t(215380),
    M = t(146587);
let S = { remix: null, edit: null, settings: null, showOverlay: null, devicePermissions: null };
function V(l, n) {
    let t,
        b,
        x,
        _,
        w,
        m,
        G,
        { includeSettings: V = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        W = (0, P.w$)(l, n),
        q = C(W ? l : null),
        B = q?.id ?? null,
        E = l.guild_id ?? null,
        H =
            ((b = C((t = (0, P.w$)(l, n)) ? l : null)),
            (x = (0, d.q)(t ? l : null)),
            (_ = t && null == b ? (x?.conjureProjectId ?? null) : null),
            i.useEffect(() => {
                null != _ && (0, D.tF)([_]);
            }, [_]),
            (w = (0, u.bG)([h.Ay], () => (null != _ ? h.Ay.getProject(_) : null), [_])),
            (m = b ?? w ?? null),
            (G = (0, F.A)(m?.id)),
            null != m && !G && (0, h.H_)(m) ? m : null);
    i.useEffect(() => {
        null != B && (0, p.ensureConnection)(B);
    }, [B]);
    let L = (0, u.bG)([j.A], () => null != B && null != j.A.getSettings(B), [B]),
        O = (0, A.A)((0, s.A)(l).frameId),
        U = (0, d.q)(l)?.id ?? null,
        X = (0, g.V5)(U),
        $ = (0, y.A)(U);
    return W && null != E
        ? {
              remix:
                  null != H
                      ? (0, e.jsx)(
                            c.Dr,
                            {
                                id: "conjure-remix",
                                icon: r.PaperPlusIcon,
                                leadingAccessory: { type: "icon", icon: r.PaperPlusIcon },
                                label: M.intl.string(k.default.XWgAfc),
                                action: () => (0, I.A)(H, E),
                            },
                            "remix",
                        )
                      : null,
              edit:
                  null != q
                      ? (0, e.jsx)(
                            c.Dr,
                            {
                                id: "conjure-edit",
                                icon: a.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: a.MagicWandIcon },
                                label: M.intl.string(k.default.jMMrDM),
                                action: () => (0, f.A)(q.id, "app_channel"),
                            },
                            "edit",
                        )
                      : null,
              settings:
                  null != q && V && (L || (0, h.PV)(q))
                      ? (0, e.jsx)(
                            c.Dr,
                            {
                                id: "conjure-settings",
                                icon: o.SettingsIcon,
                                leadingAccessory: { type: "icon", icon: o.SettingsIcon },
                                label: M.intl.string(k.default.I2XSKe),
                                action: () => (0, v.A)(q.id, { guildId: E, initialTab: "app" }),
                            },
                            "settings",
                        )
                      : null,
              showOverlay:
                  O && null != U
                      ? (0, e.jsx)(
                            c.sL,
                            {
                                id: "conjure-show-overlay",
                                label: M.intl.string(k.default.FQb5Z3),
                                checked: X,
                                action: () => (0, g.Gt)(U, !X),
                            },
                            "show-overlay",
                        )
                      : null,
              devicePermissions: $,
          }
        : S;
}
