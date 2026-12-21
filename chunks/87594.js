(n.d(e, { A: () => I }), n(938796));
var u = n(582128),
    t = n(855986),
    a = n(772461),
    r = n(961553),
    s = n(944142),
    i = n(788493),
    c = n(532247),
    o = n(233470),
    d = n(260498),
    f = n(951178),
    h = n(426035),
    b = n(694233),
    g = n(814662),
    k = n(738604),
    C = n(877770),
    v = n(685033),
    S = n(641655),
    p = n(246338),
    _ = n(536593),
    m = n(721927),
    L = n(277085),
    A = n(215380),
    w = n(146587);
let y = { mask: 0, value: 0 };
function R(l, e, n, u) {
    let t = n ? l.value | e : l.value & ~e;
    return { mask: (l.mask & ~e) | ((t ^ u) & e), value: t };
}
function I(l, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all",
        { saveTimeoutMs: I } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        O = (0, t.bG)([d.Ay], () => d.Ay.getProject(l), [l]),
        U = (function (l) {
            let e = (0, t.bG)([s.A], () => s.A.getLiveReload(l), [l]),
                [n, a] = u.useState(null),
                [r, o] = u.useState(null);
            null != r && e !== r.before && o(null);
            let d = null != r && e === r.before ? r.enabled : e?.enabled;
            null != n && n === d && a(null);
            let f = null != e && null != n && n !== d,
                h = u.useCallback(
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
        P = U.save,
        j = (0, r.A)(l, "collaboration" !== n),
        { changes: D, commit: B } = j,
        G = (0, a._t)(l),
        Z = G.save,
        F = O?.collaborator_role_ids ?? [],
        [N, T] = u.useState(O?.name ?? ""),
        [J, x] = u.useState(null),
        [z, M] = u.useState(N),
        [W, q] = u.useState(y),
        [E, H] = u.useState(null),
        [Q, V] = u.useState(() => [...F]),
        { shareLinksEnabled: X, loadFailed: K, setShareLinksEnabled: Y } = (0, v.A)(l),
        $ = O?.install_scope === "guild" ? (O.guild_id ?? null) : null,
        [ll, le] = u.useState($);
    $ !== ll && (le($), q(y), H(null), V([...F]), x(null));
    let [ln, lu] = u.useState(!1),
        [lt, la] = u.useState(null),
        [lr, ls] = u.useState(null),
        [li, lc] = u.useState(null),
        lo = u.useRef(0),
        [ld, lf] = u.useState(null),
        [lh, lb] = u.useState(!1),
        lg = u.useRef(null),
        lk = u.useRef(!1),
        lC = z.trim(),
        lv = null != O,
        lS = null != O && "guild" === O.install_scope,
        lp = lS && null != e,
        l_ = "all" === n ? -1 : "collaboration" === n ? f.Zh.GUILD_COLLABORATION : ~f.Zh.GUILD_COLLABORATION,
        lm = "all" === n ? J : null,
        lL = lm?.flags ?? O?.flags ?? 0,
        lA = (lL & ~W.mask) | (W.value & W.mask),
        { isGuildCollaboration: lw } = (0, p.n5)(lA),
        ly = null != O ? { ...O, flags: lL } : null,
        lR = null != ly ? (0, C.E)(ly, X) : null,
        lI = E ?? lR,
        lO = lv && null == lI && !K,
        lU = null != E && null != ly ? (0, C.F)(ly, X, E) : null,
        lP = "collaboration" !== n && lv ? lU?.share_links_enabled : void 0,
        lj = void 0 !== lP,
        lD = O?.install_scope,
        lB = u.useMemo(() => (0, S.R)(lD), [lD]),
        lG = null != O && lC !== N,
        lZ = lm?.roleIds ?? F,
        lF = lv && ((lA ^ lL) & l_) != 0,
        lN = "without_collaboration" !== n && lp && !(0, m.D)(Q, lZ),
        lT = lG || lF || lj || lN || j.changed,
        lJ = lT || U.changed || G.changed,
        { setIcon: lx, clearIcon: lz, setDescription: lM, setCover: lW, setScreenshotCover: lq, clearCover: lE } = j,
        lH = U.setChecked,
        lQ = G.setChecked,
        lV = u.useCallback(
            (l) => {
                (lx(l), lc(null));
            },
            [lx],
        ),
        lX = u.useCallback(() => {
            (lz(), lc(null));
        }, [lz]),
        lK = u.useCallback(
            (l) => {
                (lW(l), lc(null));
            },
            [lW],
        ),
        lY = u.useCallback(
            (l) => {
                (lq(l), lc(null));
            },
            [lq],
        ),
        l$ = u.useCallback(() => {
            (lE(), lc(null));
        }, [lE]),
        l0 = u.useCallback(
            (l) => {
                (lM(l), lc(null));
            },
            [lM],
        ),
        l1 = u.useCallback((l) => {
            (M(l), la(null), lc(null));
        }, []),
        l2 = u.useCallback(
            (l, e) => {
                (q((n) => R(n, l, e, lL)), ls(null), lc(null));
            },
            [lL],
        ),
        l8 = u.useCallback(
            (l) => {
                (q((e) => R(e, f.Zh.PUBLIC, "public" === l, lL)), H(l === lR ? null : l), lc(null));
            },
            [lL, lR],
        ),
        l7 = u.useCallback(
            (l) => {
                (lH(l), lc(null));
            },
            [lH],
        ),
        l3 = u.useCallback(async () => {
            if (
                null == O ||
                null == e ||
                null == O.preview_application_id ||
                lg.current === e ||
                (0, g.Qq)(d.Ay.getIntegrationStatus(O.id))
            )
                return !0;
            if (lk.current) return !1;
            ((lk.current = !0), lb(!0));
            try {
                let l = await (0, h.cC)(O, e);
                if (!1 !== l) return (!0 === l && (lg.current = e), !0);
                await (0, k.vL)(O.id, e);
                let n = (await (0, h.cC)(O, e)) === !0;
                return (n && (lg.current = e), n);
            } finally {
                ((lk.current = !1), lb(!1));
            }
        }, [e, O]),
        l5 = u.useCallback(
            async (l) => {
                if (l.length > 25) return (ls(w.intl.formatToPlainString(A.default["dH7+/Z"], { max: 25 })), !1);
                try {
                    if (l.some((l) => !Q.includes(l)) && !(await l3())) return !1;
                } catch {
                    return !1;
                }
                return (V(l), ls(null), lc(null), !0);
            },
            [l3, Q],
        ),
        l4 = u.useCallback(() => {
            (q(y), V([...lZ]), ls(null));
        }, [lZ]),
        l6 = u.useCallback(
            (l) => {
                (lQ(l), lf(null));
            },
            [lQ],
        ),
        l9 = u.useCallback(async () => {
            if (null == O || !lJ || ln) return null;
            let u = lG ? (0, L.p)(lC) : null;
            if (null != u) return (la(u), "project");
            (lu(!0), lc(null), lf(null));
            let t = ++lo.current;
            try {
                if (lT) {
                    let u = (0, b.i)(l, async function () {
                            let u = d.Ay.getProject(l) ?? O,
                                t = "all" === n ? lA : ((u?.flags ?? 0) & ~l_) | (lA & l_),
                                a = { ...D };
                            (lG && (a.name = lC),
                                lF && (a.flags = t),
                                lj && (a.share_links_enabled = lP),
                                lN && (a.collaborator_role_ids = [...Q].sort()));
                            let r = lF && (t & l_ & f.Zh.GUILD_COLLABORATION) != 0;
                            return (
                                u?.guild_id == null && null != e && (lN || r) && (a.guild_id = e),
                                await (0, o.CW)(l, a),
                                { savedFlags: t, savedShareLinks: lj ? lP : void 0 }
                            );
                        }),
                        a = await (0, _.W)(u, I ?? null);
                    if (!a.answered) {
                        let l = [...Q];
                        return (
                            (0, _.a)(u, (e) => {
                                let { savedFlags: n, savedShareLinks: u } = e;
                                lo.current === t &&
                                    (T(lC),
                                    x({ flags: n, roleIds: l }),
                                    q((l) => (l === W ? y : l)),
                                    H((l) => (l === E ? null : l)),
                                    null != u && Y(u),
                                    B(D),
                                    lc(null));
                            }),
                            lc(w.intl.string(A.default["9JPr8h"])),
                            "project"
                        );
                    }
                    let { savedFlags: r, savedShareLinks: s } = a.value;
                    (T(lC), x({ flags: r, roleIds: [...Q] }), q(y), H(null), null != s && Y(s), B());
                }
                if (!P()) return (lc(w.intl.string(A.default.XzkNBw)), "project");
                if (!Z()) return (lf(w.intl.string(A.default["9JPr8h"])), "experimental");
                return null;
            } catch {
                return (lc(w.intl.string(A.default["9JPr8h"])), "project");
            } finally {
                lu(!1);
            }
        }, [B, W, lA, lF, e, lJ, D, lG, l_, O, l, lT, lN, Z, P, I, ln, n, Q, Y, lP, lj, E, lC]);
    return {
        iconURL: j.iconURL,
        coverURL: j.coverURL,
        coverFromScreenshot: j.coverFromScreenshot,
        description: j.description,
        liveReload: U,
        hostApproval: G,
        name: z,
        nameError: lt,
        nameChanged: lG,
        sharingMode: lI,
        sharingOptions: lB,
        sharingLoading: lO,
        canChangeSharing: lv && !lO,
        isGuildCollaboration: lw,
        selectedRoleIds: Q,
        showsManageServerDefault: lw && 0 === Q.length,
        supportsVisibility: lv,
        supportsCollaboration: lS,
        supportsCollaboratorRoles: lp,
        checkingAppInGuild: lh,
        saving: ln,
        selectionError: lr,
        saveError: li,
        experimentalError: ld,
        canSave: lJ && "" !== lC,
        handleIconChange: lV,
        handleIconRemove: lX,
        handleCoverChange: lK,
        handleScreenshotCoverChange: lY,
        handleCoverRemove: l$,
        handleNameChange: l1,
        handleDescriptionChange: l0,
        handleFlagChange: l2,
        handleSharingModeChange: l8,
        handleLiveReloadChange: l7,
        handleRoleSelectionChange: l5,
        flagsChanged: lF,
        rolesChanged: lN,
        revertCollaboration: l4,
        ensureAppInGuild: l3,
        handleRequireHostApprovalChange: l6,
        submit: l9,
    };
}
