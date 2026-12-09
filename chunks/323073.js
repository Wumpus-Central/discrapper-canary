var i = n(909504),
    r = n(855986),
    a = n(171576),
    s = n(36149),
    l = n(112417),
    o = n(926995),
    d = n(207560),
    c = n(288254),
    u = n(260509),
    _ = n(734057),
    E = n(517019),
    A = n(71393),
    f = n(309010),
    h = n(287809),
    I = n(975571),
    p = n(661191),
    m = n(612200),
    g = n(874850),
    T = n(597306),
    S = n(204925),
    N = n(652215),
    C = n(792996);
let O = new Date("06/16/2020"),
    R = [N.ftr.AGE_RESTRICTED, N.ftr.EXPLICIT],
    y = new Set([S.w_.NSFW_SERVER, S.w_.NSFW_SERVER_INVITE, S.w_.NSFW_SERVER_INVITE_EMBED]);
function L() {
    let e = h.default.getCurrentUser();
    if (null == e) return !1;
    let t = (0, T.r)();
    return !0 !== e.nsfwAllowed || t;
}
function b(e) {
    if (!L() || null == e) return !1;
    let t = A.A.getGuild(e);
    return null != t && (0, u.wh)(t);
}
function D(e) {
    return !!L() && null != e && M(_.A.getChannel(e));
}
function v(e) {
    return (0, T.r)() && D(e);
}
let P = new Set([S.w_.FAMILY_CENTER, S.w_.DEEP_LINK_PROMPT]);
function M(e) {
    if (null == e) return !1;
    let t = E.A.didAgree(e.guild_id),
        n = h.default.getCurrentUser()?.nsfwAllowed === !1,
        r = (0, d.d6)(i.t.AGE_GATED_SPACES),
        a = (0, s.u5)(),
        l = !(t && !n) || (a && r);
    if (e.isNSFW() && l) return !0;
    let o = e.guild_id,
        c = A.A.getGuild(o);
    return null != c && (0, u.wh)(c) && l;
}
function U(e) {
    let t = (0, s.n2)(),
        n = (0, r.bG)([E.A], () => E.A.didAgree(e?.guild_id)),
        a = (0, r.bG)([h.default], () => h.default.getCurrentUser()?.nsfwAllowed === !1),
        l = (0, d.aX)(i.t.AGE_GATED_SPACES),
        o = (0, r.bG)([A.A], () => A.A.getGuild(e?.guild_id)),
        c = !(n && !a) || (l && t);
    return null != e && ((!!e.isNSFW() && !!c) || (null != o && !!(0, u.wh)(o) && !!c));
}
n.d(
    t,
    { $v: () => g.$v, Gc: () => g.Gc },
    {
        Bc: y,
        F2: v,
        Gn: function (e) {
            let t = (0, s.b8)(),
                n = (0, T.a)(),
                a = e === S.w_.NSFW_SERVER || e === S.w_.NSFW_SERVER_INVITE || e === S.w_.NSFW_SERVER_INVITE_EMBED,
                o = (0, r.bG)([h.default], () => h.default.getCurrentUser()?.nsfwAllowed === !1),
                c = (0, d.aX)(i.t.AGE_GATED_SPACES) && a ? (0, l.Z)(!0, "") : null;
            if (e === S.w_.JOIN_LARGE_GUILD_UNDERAGE || e === S.w_.ACCESS_LARGE_GUILD_UNDERAGE) {
                let n = e === S.w_.JOIN_LARGE_GUILD_UNDERAGE ? C.t["u/xsK9"] : C.t.MjQbfi,
                    i = {
                        description: t ? C.intl.string(C.t.SAoMVJ) : C.intl.string(C.t.SxY4IW),
                        agreement: t ? C.intl.string(C.t.Zt4Mf4) : C.intl.string(C.t.FDSSia),
                    };
                return {
                    verifyTitle: C.intl.string(n),
                    verifyGateDescription: i.description,
                    verifyAgreementButtonText: i.agreement,
                };
            }
            return t
                ? {
                      verifyAgreementButtonText: C.intl.string(null != c ? C.t.FDSSia : C.t.Zt4Mf4),
                      verifyGateDescription:
                          c?.teen ?? (a ? C.intl.format(C.t["8tk6bB"], {}) : C.intl.format(C.t.XQZvwn, {})),
                      verifyTitle: a ? C.intl.string(C.t.xi46lg) : C.intl.string(C.t.ZmwvDc),
                      verifyDisagreementButtonText: C.intl.string(null != c ? C.t["/g10LC"] : C.t.f3Pet9),
                      verifyEmphasiseDisagree: null != c,
                  }
                : e === S.w_.LARGE_GUILD
                  ? {
                        verifyTitle: C.intl.string(C.t["7ymzsL"]),
                        verifyGateDescription: C.intl.string(C.t.SxY4IW),
                        verifyAgreementButtonText: C.intl.string(C.t.FDSSia),
                    }
                  : o && a && !n
                    ? {
                          verifyTitle: C.intl.string(C.t["H0SG/g"]),
                          verifyGateDescription: C.intl.format(C.t["6++3cX"], {
                              helpURL: I.A.getArticleURL(N.MVz.AGE_GATE),
                          }),
                          verifyAgreementButtonText: null,
                      }
                    : {
                          verifyAgreementButtonText: C.intl.string(C.t.FDSSia),
                          verifyGateDescription:
                              c?.unverified ?? (a ? C.intl.string(C.t.V6Gmu9) : C.intl.string(C.t["5rygLk"])),
                          verifyTitle: a ? C.intl.string(C.t.xi46lg) : C.intl.string(C.t.ZmwvDc),
                          verifyDisagreementButtonText: C.intl.string(null != c ? C.t["/g10LC"] : C.t.f3Pet9),
                      };
        },
        Jm: function (e) {
            if (null == e) return !1;
            let t = (0, s.u5)();
            return (0, g.Gc)(e) && t;
        },
        Tv: function (e) {
            return !!v(e) && ((0, m.yO)(S.w_.NSFW_VOICE_CHANNEL, e), !0);
        },
        UK: D,
        k$: function (e) {
            let t = (0, s.b8)(),
                n = (0, u.wh)(e),
                o = (0, r.bG)([h.default], () => h.default.getCurrentUser()?.nsfwAllowed === !1),
                c = (0, T.a)(),
                _ = (function (e) {
                    if (!(0, d.aX)(i.t.AGE_GATED_SPACES)) return null;
                    let t = (0, u.wh)(e),
                        n = e?.name ?? "";
                    return t || "" !== n ? (0, l.Z)(t, n) : null;
                })(e),
                E = {
                    adult: C.intl.string(n ? C.t.ZtuRts : C.t.E4Cd5I),
                    teen: n ? C.intl.format(C.t["8tk6bB"], {}) : C.intl.format(C.t.XQZvwn, {}),
                    unverified: n ? C.intl.string(C.t.V6Gmu9) : C.intl.string(C.t["5rygLk"]),
                },
                A = C.intl.string(n ? C.t.xi46lg : C.t.ZmwvDc);
            return c
                ? t
                    ? {
                          title: A,
                          description: _?.teen ?? E.teen,
                          agreement: C.intl.string(null != _ ? C.t.FDSSia : C.t.Zt4Mf4),
                          modalType: a.A5.NSFW_CHANNEL_AGE_VERIFY,
                          emphasiseDisagree: null != _,
                      }
                    : {
                          title: A,
                          description: _?.unverified ?? E.unverified,
                          agreement: C.intl.string(C.t.FDSSia),
                          modalType: a.A5.NSFW_CHANNEL_AGE_VERIFY,
                      }
                : o
                  ? {
                        title: C.intl.string(n ? C.t["H0SG/g"] : C.t.NEabBa),
                        description: C.intl.format(n ? C.t["6++3cX"] : C.t["2kHZes"], {
                            helpURL: I.A.getArticleURL(N.MVz.NSFW_AGE_GATING),
                        }),
                        agreement: null,
                        modalType: a.A5.NSFW_CHANNEL_UNDERAGE,
                    }
                  : {
                        title: A,
                        description: _?.adult ?? E.adult,
                        agreement: C.intl.string(C.t.wVq7uo),
                        modalType: a.A5.NSFW_CHANNEL_VERIFIED,
                    };
        },
        k8: b,
        kK: function (e, t, n) {
            let i;
            if (b(e)) {
                let i = t ?? f.Ay.getCurrentlySelectedChannelId(),
                    r = null != i ? _.A.getChannel(i) : null;
                if (M(r) && (0, o.Tw)(A.A.getGuild(e), r)) return;
                let a = null != n && y.has(n) ? n : S.w_.NSFW_SERVER;
                (0, m.yO)(a);
                return;
            }
            if (null != (i = h.default.getCurrentUser()) && null == i.nsfwAllowed && D(t))
                return void (0, m.yO)(n ?? S.w_.NSFW_CHANNEL);
        },
        ni: function (e) {
            let t = U(e),
                n = (0, c.IL)(e);
            return t || n;
        },
        p5: function () {
            let e = (0, d.d6)(i.t.COMMANDS_TOGGLE),
                t = (0, s.u5)();
            return e && t;
        },
        qR: M,
        sP: function () {
            let e = (0, d.aX)(i.t.COMMANDS_TOGGLE),
                t = (0, s.n2)();
            return e && t;
        },
        vL: U,
        xq: function () {
            let e = h.default.getCurrentUser();
            return null != e && p.default.extractTimestamp(e.id) > O.getTime() && null == e.nsfwAllowed;
        },
        zS: function (e) {
            return R.includes(e.nsfwLevel);
        },
        zt: function (e) {
            if (P.has(e)) return S.ln.DATE_OF_BIRTH;
            if ((0, T.r)()) return S.ln.AGE_ASSURANCE;
            let t = _.A.getChannel(f.Ay.getChannelId());
            return h.default.getCurrentUser()?.nsfwAllowed === !1 && (M(t) || y.has(e))
                ? S.ln.AGE_ASSURANCE
                : S.ln.DATE_OF_BIRTH;
        },
    },
);
