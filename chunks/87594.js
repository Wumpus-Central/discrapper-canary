(n.d(e, { A: () => w }), n(938796));
var t = n(582128),
    a = n(855986),
    u = n(772461),
    r = n(961553),
    i = n(944142),
    s = n(788493),
    c = n(532247),
    o = n(233470),
    d = n(260498),
    b = n(951178),
    h = n(426035),
    f = n(694233),
    g = n(814662),
    k = n(738604),
    C = n(685033),
    p = n(621709),
    S = n(246338),
    _ = n(721927),
    L = n(277085),
    A = n(258576),
    y = n(792996);
function w(l, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all",
        w = (0, a.bG)([d.Ay], () => d.Ay.getProject(l), [l]),
        v = (function (l) {
            let e = (0, a.bG)([i.A], () => i.A.getLiveReload(l), [l]),
                [n, u] = t.useState(null),
                [r, o] = t.useState(null);
            null != r && e !== r.before && o(null);
            let d = null != r && e === r.before ? r.enabled : e?.enabled;
            null != n && n === d && u(null);
            let b = null != e && null != n && n !== d,
                h = t.useCallback(
                    () => !b || null == n || (!!(0, s.c)(l, n) && (o({ enabled: n, before: e }), u(null), !0)),
                    [b, n, e, l],
                );
            return {
                available: null != e,
                checked: n ?? d ?? !1,
                description: null == e ? "" : (0, c.oV)(e),
                changed: b,
                setChecked: u,
                save: h,
            };
        })(l),
        I = v.save,
        m = (0, r.A)(l, "collaboration" !== n),
        { changes: O, commit: R } = m,
        P = (0, u._t)(l),
        U = P.save,
        B = w?.collaborator_role_ids ?? [],
        [D, Z] = t.useState(w?.name ?? ""),
        [j, G] = t.useState(null),
        [E, N] = t.useState(D),
        [T, M] = t.useState(w?.flags ?? 0),
        [x, z] = t.useState(() => [...B]),
        J = (0, C.A)(l),
        q = t.useMemo(() => (0, p.R)(), []),
        [F, H] = t.useState(null),
        Q = w?.install_scope === "guild" ? (w.guild_id ?? null) : null,
        [V, W] = t.useState(Q);
    Q !== V && (W(Q), M(w?.flags ?? 0), z([...B]), H(null), G(null));
    let [X, K] = t.useState(!1),
        [Y, $] = t.useState(null),
        [ll, le] = t.useState(null),
        [ln, lt] = t.useState(null),
        [la, lu] = t.useState(null),
        [lr, li] = t.useState(!1),
        ls = t.useRef(null),
        lc = t.useRef(!1),
        lo = E.trim(),
        ld = null != w,
        lb = null != w && "guild" === w.install_scope,
        lh = lb && null != e,
        { isPublic: lf, isGuildCollaboration: lg } = (0, S.n5)(T),
        lk = F ?? J.shareLinksEnabled,
        lC = ld && null != F && F !== J.shareLinksEnabled,
        lp = null != w && lo !== D,
        lS = "all" === n ? -1 : "collaboration" === n ? b.Zh.GUILD_COLLABORATION : ~b.Zh.GUILD_COLLABORATION,
        l_ = "all" === n ? j : null,
        lL = l_?.flags ?? w?.flags ?? 0,
        lA = l_?.roleIds ?? B,
        ly = ld && ((T ^ lL) & lS) != 0,
        lw = "without_collaboration" !== n && lh && !(0, _.D)(x, lA),
        lv = lp || ly || lC || lw || m.changed,
        lI = lv || v.changed || P.changed,
        { setIcon: lm, setDescription: lO } = m,
        lR = v.setChecked,
        lP = P.setChecked,
        lU = t.useCallback(
            (l) => {
                (lm(l), lt(null));
            },
            [lm],
        ),
        lB = t.useCallback(
            (l) => {
                (lO(l), lt(null));
            },
            [lO],
        ),
        lD = t.useCallback((l) => {
            (N(l), $(null), lt(null));
        }, []),
        lZ = t.useCallback((l, e) => {
            (M((n) => (e ? n | l : n & ~l)), le(null), lt(null));
        }, []),
        lj = t.useCallback((l) => {
            (M((e) => ("public" === l ? e | b.Zh.PUBLIC : e & ~b.Zh.PUBLIC)),
                H("public" === l ? null : "link" === l),
                lt(null));
        }, []),
        lG = t.useCallback(
            (l) => {
                (lR(l), lt(null));
            },
            [lR],
        ),
        lE = t.useCallback(async () => {
            if (
                null == w ||
                null == e ||
                null == w.preview_application_id ||
                ls.current === e ||
                (0, g.Qq)(d.Ay.getIntegrationStatus(w.id))
            )
                return !0;
            if (lc.current) return !1;
            ((lc.current = !0), li(!0));
            try {
                let l = await (0, h.cC)(w, e);
                if (!1 !== l) return (!0 === l && (ls.current = e), !0);
                await (0, k.vL)(w.id, e);
                let n = (await (0, h.cC)(w, e)) === !0;
                return (n && (ls.current = e), n);
            } finally {
                ((lc.current = !1), li(!1));
            }
        }, [e, w]),
        lN = t.useCallback(
            async (l) => {
                if (l.length > 25) return (le(y.intl.formatToPlainString(A.default["dH7+/Z"], { max: 25 })), !1);
                try {
                    if (l.some((l) => !x.includes(l)) && !(await lE())) return !1;
                } catch {
                    return !1;
                }
                return (z(l), le(null), lt(null), !0);
            },
            [lE, x],
        ),
        lT = t.useCallback(() => {
            (M(lL), z([...lA]), le(null));
        }, [lL, lA]),
        lM = t.useCallback(
            (l) => {
                (lP(l), lu(null));
            },
            [lP],
        ),
        lx = t.useCallback(async () => {
            if (null == w || !lI || X) return null;
            let t = lp ? (0, L.p)(lo) : null;
            if (null != t) return ($(t), "project");
            (K(!0), lt(null), lu(null));
            try {
                if (lv) {
                    let t = await (0, f.i)(l, async function () {
                        let t = d.Ay.getProject(l) ?? w,
                            a = "all" === n ? T : ((t?.flags ?? 0) & ~lS) | (T & lS),
                            u = { ...O };
                        (lp && (u.name = lo),
                            ly && (u.flags = a),
                            lC && (u.share_links_enabled = F),
                            lw && (u.collaborator_role_ids = [...x].sort()));
                        let r = ly && (a & lS & b.Zh.GUILD_COLLABORATION) != 0;
                        return (
                            t?.guild_id == null && null != e && (lw || r) && (u.guild_id = e), await (0, o.CW)(l, u), a
                        );
                    });
                    (Z(lo), G({ flags: t, roleIds: [...x] }), null != F && J.setShareLinksEnabled(F), H(null), R());
                }
                if (!I()) return (lt(y.intl.string(A.default.XzkNBw)), "project");
                if (!U()) return (lu(y.intl.string(A.default["9JPr8h"])), "experimental");
                return null;
            } catch {
                return (lt(y.intl.string(A.default["9JPr8h"])), "project");
            } finally {
                K(!1);
            }
        }, [R, T, ly, e, lI, O, lp, lS, w, l, lv, lw, U, I, X, n, x, J, lC, F, lo]);
    return {
        iconURL: m.iconURL,
        description: m.description,
        liveReload: v,
        hostApproval: P,
        name: E,
        nameError: Y,
        nameChanged: lp,
        sharingMode: lf ? "public" : null == lk ? null : lk ? "link" : "collaborators",
        sharingOptions: q,
        canChangeSharing: ld && (null != J.shareLinksEnabled || J.loadFailed),
        isGuildCollaboration: lg,
        selectedRoleIds: x,
        showsManageServerDefault: lg && 0 === x.length,
        supportsVisibility: ld,
        supportsCollaboration: lb,
        supportsCollaboratorRoles: lh,
        checkingAppInGuild: lr,
        saving: X,
        selectionError: ll,
        saveError: ln,
        experimentalError: la,
        canSave: lI && "" !== lo,
        handleIconChange: lU,
        handleNameChange: lD,
        handleDescriptionChange: lB,
        handleFlagChange: lZ,
        handleSharingModeChange: lj,
        handleLiveReloadChange: lG,
        handleRoleSelectionChange: lN,
        flagsChanged: ly,
        rolesChanged: lw,
        revertCollaboration: lT,
        ensureAppInGuild: lE,
        handleRequireHostApprovalChange: lM,
        submit: lx,
    };
}
