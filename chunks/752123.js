n.d(t, { A: () => I });
var i = n(477900),
    s = n(582128),
    l = n(855986),
    r = n(36525),
    a = n(435911),
    o = n(207803),
    u = n(836602),
    c = n(624826),
    d = n(858899),
    g = n(146587);
function m() {
    (0, d.P0)({ text: g.intl.string(g.t["84MExs"]), variant: "critical" });
}
var A = n(159001);
function h() {
    let {
            selectedGuildId: e,
            canSubmit: t,
            errors: n,
        } = (0, l.cf)([u.A], () => ({
            selectedGuildId: u.A.selectedGuildId,
            canSubmit: u.A.canSubmit(),
            errors: u.A.getErrors(u.A.selectedGuildId),
        })),
        [m, h] = s.useState(!1),
        E = s.useMemo(
            () =>
                n?.guild_tag !== void 0 && n.guild_tag.length > 0
                    ? n.guild_tag[0]
                    : Object.keys(n ?? {}).length > 0
                      ? g.intl.string(g.t.s35OuK)
                      : null,
            [n],
        ),
        S = s.useCallback(async () => {
            h(!0);
            let t = u.A.getPendingChanges(e),
                n = (0, a.C5)(t),
                i = (0, a.yX)(t, e),
                s = !0;
            if (Object.keys(n).length > 0) {
                let i = await (0, A.GL)(e, n);
                if (((s = s && (i?.ok ?? !1)), i?.ok)) {
                    let e = i.body;
                    (void 0 !== t.pendingAvatar &&
                        (0, c.t)({
                            isGuildProfile: !0,
                            avatarHash: e.avatar,
                            avatarId: n.avatarId,
                            avatarAssetOrigin: t.pendingAvatar?.assetOrigin,
                        }),
                        (0, A.go)());
                }
            }
            if (Object.keys(i).length > 0) {
                let { bannerOriginalMd5: t, ...n } = i,
                    l = await (0, o.gi)(n, e, t);
                ((s = s && (l?.ok ?? !1)),
                    l?.ok ? (0, A.RE)() : (0, d.P0)({ text: g.intl.string(g.t.s35OuK), variant: "critical" }));
            }
            (s && (0, A.x8)(), h(!1));
        }, [e]),
        f = s.useCallback(() => {
            (0, A.IM)();
        }, []);
    return (0, i.jsx)(r.A, { submitting: m, onSave: S, onReset: f, disabled: !t, errorMessage: E ?? void 0 });
}
var E = n(631670),
    S = n(933725),
    f = n(253932),
    p = n(774914);
function b() {
    let { canSubmit: e, errors: t } = (0, l.cf)([u.A], () => ({ canSubmit: u.A.canSubmit(), errors: u.A.getErrors() })),
        [n, d] = s.useState(!1),
        A = s.useMemo(() => (Object.keys(t ?? {}).length > 0 ? g.intl.string(g.t["84MExs"]) : null), [t]),
        h = s.useCallback(async () => {
            d(!0);
            let e = u.A.getPendingChanges(),
                t = (0, a.Sk)(e),
                n = (0, a.yX)(e),
                i = (0, a.yg)(e),
                s = !0;
            if (Object.keys(t).length > 0) {
                let n = await (0, E._L)(t);
                if (((s = s && (n?.ok ?? !1)), n?.ok)) {
                    let i = n.body;
                    (void 0 !== e.pendingAvatar &&
                        (0, c.t)({
                            avatarHash: i.avatar,
                            avatarId: t.avatarId,
                            avatarAssetOrigin: e.pendingAvatar?.assetOrigin,
                        }),
                        (0, E.pZ)());
                } else n?.body?.username != null && (0, p.E)();
            }
            if (Object.keys(n).length > 0) {
                let { bannerOriginalMd5: e, ...t } = n,
                    i = await (0, o.gi)(t, void 0, e);
                ((s = s && (i?.ok ?? !1)), i?.ok ? (0, o.RE)() : m());
            }
            if (void 0 !== e.pendingLegacyUsernameDisabled)
                try {
                    (await f.m$.updateSetting(e.pendingLegacyUsernameDisabled), (0, E._e)());
                } catch {
                    (m(), (s = !1));
                }
            if (Object.keys(i).length > 0) {
                let { primaryGuildId: e } = i;
                if (void 0 !== e) {
                    let t = await (0, S.m)(e, null !== e);
                    ((s = s && (t?.ok ?? !1)), t?.ok ? (0, E.fw)() : m());
                }
            }
            (s && (0, E.x8)(), d(!1));
        }, []),
        b = s.useCallback(() => {
            (0, E.IM)();
        }, []);
    return (0, i.jsx)(r.A, { submitting: n, onSave: h, onReset: b, disabled: !e, errorMessage: A ?? void 0 });
}
var x = n(729934),
    T = n(355097);
function I() {
    return x.A.useField("subsection") === T.Eq.GUILD ? (0, i.jsx)(h, {}) : (0, i.jsx)(b, {});
}
