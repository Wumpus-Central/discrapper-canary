(n.d(e, { A: () => I }), n(938796));
var t = n(582128),
    a = n(855986),
    u = n(772461),
    r = n(961553),
    s = n(944142),
    i = n(788493),
    c = n(532247),
    o = n(233470),
    d = n(260498),
    h = n(951178),
    b = n(426035),
    f = n(694233),
    k = n(814662),
    g = n(738604),
    C = n(685033),
    p = n(621709),
    S = n(246338),
    L = n(536593),
    _ = n(721927),
    v = n(277085),
    m = n(258576),
    A = n(146587);
let w = { mask: 0, value: 0 };
function y(l, e, n, t) {
    let a = n ? l.value | e : l.value & ~e;
    return { mask: (l.mask & ~e) | ((a ^ t) & e), value: a };
}
function I(l, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all",
        { saveTimeoutMs: I } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        R = (0, a.bG)([d.Ay], () => d.Ay.getProject(l), [l]),
        O = (function (l) {
            let e = (0, a.bG)([s.A], () => s.A.getLiveReload(l), [l]),
                [n, u] = t.useState(null),
                [r, o] = t.useState(null);
            null != r && e !== r.before && o(null);
            let d = null != r && e === r.before ? r.enabled : e?.enabled;
            null != n && n === d && u(null);
            let h = null != e && null != n && n !== d,
                b = t.useCallback(
                    () => !h || null == n || (!!(0, i.c)(l, n) && (o({ enabled: n, before: e }), u(null), !0)),
                    [h, n, e, l],
                );
            return {
                available: null != e,
                checked: n ?? d ?? !1,
                description: null == e ? "" : (0, c.oV)(e),
                changed: h,
                setChecked: u,
                save: b,
            };
        })(l),
        P = O.save,
        j = (0, r.A)(l, "collaboration" !== n),
        { changes: D, commit: E } = j,
        U = (0, u._t)(l),
        B = U.save,
        G = R?.collaborator_role_ids ?? [],
        [Z, N] = t.useState(R?.name ?? ""),
        [T, J] = t.useState(null),
        [M, x] = t.useState(Z),
        [z, W] = t.useState(w),
        [q, F] = t.useState(() => [...G]),
        H = (0, C.A)(l),
        Q = t.useMemo(() => (0, p.R)(), []),
        [V, X] = t.useState(null),
        K = R?.install_scope === "guild" ? (R.guild_id ?? null) : null,
        [Y, $] = t.useState(K);
    K !== Y && ($(K), W(w), F([...G]), X(null), J(null));
    let [ll, le] = t.useState(!1),
        [ln, lt] = t.useState(null),
        [la, lu] = t.useState(null),
        [lr, ls] = t.useState(null),
        li = t.useRef(0),
        [lc, lo] = t.useState(null),
        [ld, lh] = t.useState(!1),
        lb = t.useRef(null),
        lf = t.useRef(!1),
        lk = M.trim(),
        lg = null != R,
        lC = null != R && "guild" === R.install_scope,
        lp = lC && null != e,
        lS = "all" === n ? -1 : "collaboration" === n ? h.Zh.GUILD_COLLABORATION : ~h.Zh.GUILD_COLLABORATION,
        lL = "all" === n ? T : null,
        l_ = lL?.flags ?? R?.flags ?? 0,
        lv = (l_ & ~z.mask) | (z.value & z.mask),
        { isPublic: lm, isGuildCollaboration: lA } = (0, S.n5)(lv),
        lw = V ?? H.shareLinksEnabled,
        ly = lg && null != V && V !== H.shareLinksEnabled,
        lI = null != R && lk !== Z,
        lR = lL?.roleIds ?? G,
        lO = lg && ((lv ^ l_) & lS) != 0,
        lP = "without_collaboration" !== n && lp && !(0, _.D)(q, lR),
        lj = lI || lO || ly || lP || j.changed,
        lD = lj || O.changed || U.changed,
        { setIcon: lE, setDescription: lU } = j,
        lB = O.setChecked,
        lG = U.setChecked,
        lZ = t.useCallback(
            (l) => {
                (lE(l), ls(null));
            },
            [lE],
        ),
        lN = t.useCallback(
            (l) => {
                (lU(l), ls(null));
            },
            [lU],
        ),
        lT = t.useCallback((l) => {
            (x(l), lt(null), ls(null));
        }, []),
        lJ = t.useCallback(
            (l, e) => {
                (W((n) => y(n, l, e, l_)), lu(null), ls(null));
            },
            [l_],
        ),
        lM = H.shareLinksEnabled,
        lx = t.useCallback(
            (l) => {
                W((e) => y(e, h.Zh.PUBLIC, "public" === l, l_));
                let e = "link" === l;
                (X("public" === l || e === lM ? null : e), ls(null));
            },
            [l_, lM],
        ),
        lz = t.useCallback(
            (l) => {
                (lB(l), ls(null));
            },
            [lB],
        ),
        lW = t.useCallback(async () => {
            if (
                null == R ||
                null == e ||
                null == R.preview_application_id ||
                lb.current === e ||
                (0, k.Qq)(d.Ay.getIntegrationStatus(R.id))
            )
                return !0;
            if (lf.current) return !1;
            ((lf.current = !0), lh(!0));
            try {
                let l = await (0, b.cC)(R, e);
                if (!1 !== l) return (!0 === l && (lb.current = e), !0);
                await (0, g.vL)(R.id, e);
                let n = (await (0, b.cC)(R, e)) === !0;
                return (n && (lb.current = e), n);
            } finally {
                ((lf.current = !1), lh(!1));
            }
        }, [e, R]),
        lq = t.useCallback(
            async (l) => {
                if (l.length > 25) return (lu(A.intl.formatToPlainString(m.default["dH7+/Z"], { max: 25 })), !1);
                try {
                    if (l.some((l) => !q.includes(l)) && !(await lW())) return !1;
                } catch {
                    return !1;
                }
                return (F(l), lu(null), ls(null), !0);
            },
            [lW, q],
        ),
        lF = t.useCallback(() => {
            (W(w), F([...lR]), lu(null));
        }, [lR]),
        lH = t.useCallback(
            (l) => {
                (lG(l), lo(null));
            },
            [lG],
        ),
        lQ = t.useCallback(async () => {
            if (null == R || !lD || ll) return null;
            let t = lI ? (0, v.p)(lk) : null;
            if (null != t) return (lt(t), "project");
            (le(!0), ls(null), lo(null));
            let a = ++li.current;
            try {
                if (lj) {
                    let t = (0, f.i)(l, async function () {
                            let t = d.Ay.getProject(l) ?? R,
                                a = "all" === n ? lv : ((t?.flags ?? 0) & ~lS) | (lv & lS),
                                u = { ...D };
                            (lI && (u.name = lk),
                                lO && (u.flags = a),
                                ly && (u.share_links_enabled = V),
                                lP && (u.collaborator_role_ids = [...q].sort()));
                            let r = lO && (a & lS & h.Zh.GUILD_COLLABORATION) != 0;
                            return (
                                t?.guild_id == null && null != e && (lP || r) && (u.guild_id = e),
                                await (0, o.CW)(l, u),
                                a
                            );
                        }),
                        u = await (0, L.W)(t, I ?? null);
                    if (!u.answered) {
                        let l = [...q];
                        return (
                            (0, L.a)(t, (e) => {
                                li.current === a &&
                                    (N(lk),
                                    J({ flags: e, roleIds: l }),
                                    W((l) => (l === z ? w : l)),
                                    null != V && H.setShareLinksEnabled(V),
                                    X((l) => (l === V ? null : l)),
                                    E(D),
                                    ls(null));
                            }),
                            ls(A.intl.string(m.default["9JPr8h"])),
                            "project"
                        );
                    }
                    let r = u.value;
                    (N(lk),
                        J({ flags: r, roleIds: [...q] }),
                        W(w),
                        null != V && H.setShareLinksEnabled(V),
                        X(null),
                        E());
                }
                if (!P()) return (ls(A.intl.string(m.default.XzkNBw)), "project");
                if (!B()) return (lo(A.intl.string(m.default["9JPr8h"])), "experimental");
                return null;
            } catch {
                return (ls(A.intl.string(m.default["9JPr8h"])), "project");
            } finally {
                le(!1);
            }
        }, [E, z, lv, lO, e, lD, D, lI, lS, R, l, lj, lP, B, P, I, ll, n, q, H, ly, V, lk]);
    return {
        iconURL: j.iconURL,
        description: j.description,
        liveReload: O,
        hostApproval: U,
        name: M,
        nameError: ln,
        nameChanged: lI,
        sharingMode: lm ? "public" : null == lw ? null : lw ? "link" : "collaborators",
        sharingOptions: Q,
        canChangeSharing: lg && (null != H.shareLinksEnabled || H.loadFailed),
        isGuildCollaboration: lA,
        selectedRoleIds: q,
        showsManageServerDefault: lA && 0 === q.length,
        supportsVisibility: lg,
        supportsCollaboration: lC,
        supportsCollaboratorRoles: lp,
        checkingAppInGuild: ld,
        saving: ll,
        selectionError: la,
        saveError: lr,
        experimentalError: lc,
        canSave: lD && "" !== lk,
        handleIconChange: lZ,
        handleNameChange: lT,
        handleDescriptionChange: lN,
        handleFlagChange: lJ,
        handleSharingModeChange: lx,
        handleLiveReloadChange: lz,
        handleRoleSelectionChange: lq,
        flagsChanged: lO,
        rolesChanged: lP,
        revertCollaboration: lF,
        ensureAppInGuild: lW,
        handleRequireHostApprovalChange: lH,
        submit: lQ,
    };
}
