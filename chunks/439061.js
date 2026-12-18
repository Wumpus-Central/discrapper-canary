e.d(n, { A: () => E });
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
    j = e(696451),
    x = e(71393),
    G = e(576705),
    P = e(661191),
    w = e(951178),
    m = e(652215);
function D(l) {
    let n = (0, _.us)(l),
        e = l?.guild_id ?? null,
        t = (0, u.bG)(
            [x.A, G.A],
            () => {
                let l = null != e ? x.A.getGuild(e) : null;
                return null != l && G.A.can(m.xBc.MANAGE_GUILD, l);
            },
            [e],
        ),
        i = (0, u.yK)([j.Ay], () => (null != e ? (j.Ay.getSelfMember(e)?.roles ?? []) : []), [e]);
    return (0, u.bG)(
        [I.Ay],
        () => {
            if (null == n) return null;
            let l = I.Ay.findProjectByApplicationId(n);
            if (null == l || (0, I.PV)(l)) return l;
            let u = null != e ? P.default.castGuildIdAsEveryoneGuildRoleId(e) : null,
                c = (l.collaborator_role_ids ?? []).some((l) => l === u || i.includes(l));
            return l.guild_id === e && (0, w.pL)(l) && (t || c) ? l : null;
        },
        [n, t, i, e],
    );
}
var M = e(233470),
    F = e(200391),
    k = e(817784),
    S = e(146587);
let C = { remix: null, edit: null, settings: null, showOverlay: null, devicePermissions: null };
function E(l, n) {
    let e,
        j,
        x,
        G,
        P,
        w,
        m,
        { includeSettings: E = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        L = (0, _.w$)(l, n),
        U = D(L ? l : null),
        V = U?.id ?? null,
        W = l.guild_id ?? null,
        q =
            ((j = D((e = (0, _.w$)(l, n)) ? l : null)),
            (x = (0, d.q)(e ? l : null)),
            (G = e && null == j ? (x?.conjureProjectId ?? null) : null),
            i.useEffect(() => {
                null != G && (0, M.tF)([G]);
            }, [G]),
            (P = (0, u.bG)([I.Ay], () => (null != G ? I.Ay.getProject(G) : null), [G])),
            (w = j ?? P ?? null),
            (m = (0, F.A)(w?.id)),
            null != w && !m && (0, I.H_)(w) ? w : null);
    i.useEffect(() => {
        null != V && (0, p.ensureConnection)(V);
    }, [V]);
    let B = (0, u.bG)([h.A], () => null != V && null != h.A.getSettings(V), [V]),
        H = (0, A.A)((0, s.A)(l).frameId),
        K = (0, d.q)(l)?.id ?? null,
        N = (0, g.V5)(K),
        O = (0, y.A)(K);
    return L && null != W
        ? {
              remix:
                  null != q
                      ? (0, t.jsx)(
                            c.Dr,
                            {
                                id: "conjure-remix",
                                icon: r.PaperPlusIcon,
                                leadingAccessory: { type: "icon", icon: r.PaperPlusIcon },
                                label: S.intl.string(k.default.XWgAfc),
                                action: () => (0, b.A)(q, W),
                            },
                            "remix",
                        )
                      : null,
              edit:
                  null != U
                      ? (0, t.jsx)(
                            c.Dr,
                            {
                                id: "conjure-edit",
                                icon: o.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: o.MagicWandIcon },
                                label: S.intl.string(k.default.jMMrDM),
                                action: () => (0, f.A)(U.id, "app_channel"),
                            },
                            "edit",
                        )
                      : null,
              settings:
                  null != U && E && (B || (0, I.PV)(U))
                      ? (0, t.jsx)(
                            c.Dr,
                            {
                                id: "conjure-settings",
                                icon: a.SettingsIcon,
                                leadingAccessory: { type: "icon", icon: a.SettingsIcon },
                                label: S.intl.string(k.default.I2XSKe),
                                action: () => (0, v.A)(U.id, { guildId: W, initialTab: "app" }),
                            },
                            "settings",
                        )
                      : null,
              showOverlay:
                  H && null != K
                      ? (0, t.jsx)(
                            c.sL,
                            {
                                id: "conjure-show-overlay",
                                label: S.intl.string(k.default.FQb5Z3),
                                checked: N,
                                action: () => (0, g.Gt)(K, !N),
                            },
                            "show-overlay",
                        )
                      : null,
              devicePermissions: O,
          }
        : C;
}
