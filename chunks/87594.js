(n.d(e, { A: () => R }), n(938796));
var t = n(582128),
    u = n(855986),
    a = n(772461),
    r = n(961553),
    s = n(944142),
    i = n(788493),
    c = n(532247),
    o = n(233470),
    d = n(260498),
    f = n(951178),
    h = n(426035),
    g = n(694233),
    b = n(814662),
    k = n(738604),
    C = n(171890),
    p = n(685033),
    _ = n(641655),
    S = n(246338),
    v = n(536593),
    m = n(721927),
    A = n(277085),
    L = n(258576),
    w = n(146587);
let y = { mask: 0, value: 0 };
function I(l, e, n, t) {
    let u = n ? l.value | e : l.value & ~e;
    return { mask: (l.mask & ~e) | ((u ^ t) & e), value: u };
}
function R(l, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all",
        { saveTimeoutMs: R } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        O = (0, u.bG)([d.Ay], () => d.Ay.getProject(l), [l]),
        P = (function (l) {
            let e = (0, u.bG)([s.A], () => s.A.getLiveReload(l), [l]),
                [n, a] = t.useState(null),
                [r, o] = t.useState(null);
            null != r && e !== r.before && o(null);
            let d = null != r && e === r.before ? r.enabled : e?.enabled;
            null != n && n === d && a(null);
            let f = null != e && null != n && n !== d,
                h = t.useCallback(
                    () => !f || null == n || (!!(0, i.c)(l, n) && (o({ enabled: n, before: e }), a(null), !0)),
                    [f, n, e, l],
                );
            return {
                available: null != e,
                checked: n ?? d ?? !1,
                description: null == e ? "" : (0, c.oV)(e),
                changed: f,
                setChecked: a,
                save: h,
            };
        })(l),
        j = P.save,
        D = (0, r.A)(l, "collaboration" !== n),
        { changes: U, commit: B } = D,
        G = (0, a._t)(l),
        Z = G.save,
        N = O?.collaborator_role_ids ?? [],
        [T, J] = t.useState(O?.name ?? ""),
        [x, z] = t.useState(null),
        [F, M] = t.useState(T),
        [W, q] = t.useState(y),
        [E, H] = t.useState(null),
        [Q, V] = t.useState(() => [...N]),
        { shareLinksEnabled: X, loadFailed: K, setShareLinksEnabled: Y } = (0, p.A)(l),
        $ = O?.install_scope === "guild" ? (O.guild_id ?? null) : null,
        [ll, le] = t.useState($);
    $ !== ll && (le($), q(y), H(null), V([...N]), z(null));
    let [ln, lt] = t.useState(!1),
        [lu, la] = t.useState(null),
        [lr, ls] = t.useState(null),
        [li, lc] = t.useState(null),
        lo = t.useRef(0),
        [ld, lf] = t.useState(null),
        [lh, lg] = t.useState(!1),
        lb = t.useRef(null),
        lk = t.useRef(!1),
        lC = F.trim(),
        lp = null != O,
        l_ = null != O && "guild" === O.install_scope,
        lS = l_ && null != e,
        lv = "all" === n ? -1 : "collaboration" === n ? f.Zh.GUILD_COLLABORATION : ~f.Zh.GUILD_COLLABORATION,
        lm = "all" === n ? x : null,
        lA = lm?.flags ?? O?.flags ?? 0,
        lL = (lA & ~W.mask) | (W.value & W.mask),
        { isGuildCollaboration: lw } = (0, S.n5)(lL),
        ly = null != O ? { ...O, flags: lA } : null,
        lI = null != ly ? (0, C.E)(ly, X) : null,
        lR = E ?? lI,
        lO = lp && null == lR && !K,
        lP = null != E && null != ly ? (0, C.F)(ly, X, E) : null,
        lj = "collaboration" !== n && lp ? lP?.share_links_enabled : void 0,
        lD = void 0 !== lj,
        lU = O?.install_scope,
        lB = t.useMemo(() => (0, _.R)(lU), [lU]),
        lG = null != O && lC !== T,
        lZ = lm?.roleIds ?? N,
        lN = lp && ((lL ^ lA) & lv) != 0,
        lT = "without_collaboration" !== n && lS && !(0, m.D)(Q, lZ),
        lJ = lG || lN || lD || lT || D.changed,
        lx = lJ || P.changed || G.changed,
        { setIcon: lz, setDescription: lF } = D,
        lM = P.setChecked,
        lW = G.setChecked,
        lq = t.useCallback(
            (l) => {
                (lz(l), lc(null));
            },
            [lz],
        ),
        lE = t.useCallback(
            (l) => {
                (lF(l), lc(null));
            },
            [lF],
        ),
        lH = t.useCallback((l) => {
            (M(l), la(null), lc(null));
        }, []),
        lQ = t.useCallback(
            (l, e) => {
                (q((n) => I(n, l, e, lA)), ls(null), lc(null));
            },
            [lA],
        ),
        lV = t.useCallback(
            (l) => {
                (q((e) => I(e, f.Zh.PUBLIC, "public" === l, lA)), H(l === lI ? null : l), lc(null));
            },
            [lA, lI],
        ),
        lX = t.useCallback(
            (l) => {
                (lM(l), lc(null));
            },
            [lM],
        ),
        lK = t.useCallback(async () => {
            if (
                null == O ||
                null == e ||
                null == O.preview_application_id ||
                lb.current === e ||
                (0, b.Qq)(d.Ay.getIntegrationStatus(O.id))
            )
                return !0;
            if (lk.current) return !1;
            ((lk.current = !0), lg(!0));
            try {
                let l = await (0, h.cC)(O, e);
                if (!1 !== l) return (!0 === l && (lb.current = e), !0);
                await (0, k.vL)(O.id, e);
                let n = (await (0, h.cC)(O, e)) === !0;
                return (n && (lb.current = e), n);
            } finally {
                ((lk.current = !1), lg(!1));
            }
        }, [e, O]),
        lY = t.useCallback(
            async (l) => {
                if (l.length > 25) return (ls(w.intl.formatToPlainString(L.default["dH7+/Z"], { max: 25 })), !1);
                try {
                    if (l.some((l) => !Q.includes(l)) && !(await lK())) return !1;
                } catch {
                    return !1;
                }
                return (V(l), ls(null), lc(null), !0);
            },
            [lK, Q],
        ),
        l$ = t.useCallback(() => {
            (q(y), V([...lZ]), ls(null));
        }, [lZ]),
        l0 = t.useCallback(
            (l) => {
                (lW(l), lf(null));
            },
            [lW],
        ),
        l1 = t.useCallback(async () => {
            if (null == O || !lx || ln) return null;
            let t = lG ? (0, A.p)(lC) : null;
            if (null != t) return (la(t), "project");
            (lt(!0), lc(null), lf(null));
            let u = ++lo.current;
            try {
                if (lJ) {
                    let t = (0, g.i)(l, async function () {
                            let t = d.Ay.getProject(l) ?? O,
                                u = "all" === n ? lL : ((t?.flags ?? 0) & ~lv) | (lL & lv),
                                a = { ...U };
                            (lG && (a.name = lC),
                                lN && (a.flags = u),
                                lD && (a.share_links_enabled = lj),
                                lT && (a.collaborator_role_ids = [...Q].sort()));
                            let r = lN && (u & lv & f.Zh.GUILD_COLLABORATION) != 0;
                            return (
                                t?.guild_id == null && null != e && (lT || r) && (a.guild_id = e),
                                await (0, o.CW)(l, a),
                                { savedFlags: u, savedShareLinks: lD ? lj : void 0 }
                            );
                        }),
                        a = await (0, v.W)(t, R ?? null);
                    if (!a.answered) {
                        let l = [...Q];
                        return (
                            (0, v.a)(t, (e) => {
                                let { savedFlags: n, savedShareLinks: t } = e;
                                lo.current === u &&
                                    (J(lC),
                                    z({ flags: n, roleIds: l }),
                                    q((l) => (l === W ? y : l)),
                                    H((l) => (l === E ? null : l)),
                                    null != t && Y(t),
                                    B(U),
                                    lc(null));
                            }),
                            lc(w.intl.string(L.default["9JPr8h"])),
                            "project"
                        );
                    }
                    let { savedFlags: r, savedShareLinks: s } = a.value;
                    (J(lC), z({ flags: r, roleIds: [...Q] }), q(y), H(null), null != s && Y(s), B());
                }
                if (!j()) return (lc(w.intl.string(L.default.XzkNBw)), "project");
                if (!Z()) return (lf(w.intl.string(L.default["9JPr8h"])), "experimental");
                return null;
            } catch {
                return (lc(w.intl.string(L.default["9JPr8h"])), "project");
            } finally {
                lt(!1);
            }
        }, [B, W, lL, lN, e, lx, U, lG, lv, O, l, lJ, lT, Z, j, R, ln, n, Q, Y, lj, lD, E, lC]);
    return {
        iconURL: D.iconURL,
        description: D.description,
        liveReload: P,
        hostApproval: G,
        name: F,
        nameError: lu,
        nameChanged: lG,
        sharingMode: lR,
        sharingOptions: lB,
        sharingLoading: lO,
        canChangeSharing: lp && !lO,
        isGuildCollaboration: lw,
        selectedRoleIds: Q,
        showsManageServerDefault: lw && 0 === Q.length,
        supportsVisibility: lp,
        supportsCollaboration: l_,
        supportsCollaboratorRoles: lS,
        checkingAppInGuild: lh,
        saving: ln,
        selectionError: lr,
        saveError: li,
        experimentalError: ld,
        canSave: lx && "" !== lC,
        handleIconChange: lq,
        handleNameChange: lH,
        handleDescriptionChange: lE,
        handleFlagChange: lQ,
        handleSharingModeChange: lV,
        handleLiveReloadChange: lX,
        handleRoleSelectionChange: lY,
        flagsChanged: lN,
        rolesChanged: lT,
        revertCollaboration: l$,
        ensureAppInGuild: lK,
        handleRequireHostApprovalChange: l0,
        submit: l1,
    };
}
