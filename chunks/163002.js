e.d(n, { default: () => ie });
var t = e(477900),
    l = e(582128),
    s = e(935462),
    a = e(289873),
    r = e(780964),
    c = e(766075),
    o = e(393033),
    d = e(257110),
    m = e(503698),
    u = e.n(m),
    x = e(731738),
    p = e(646514),
    h = e(534514),
    j = e(834730),
    E = e(28863),
    f = e(231483),
    g = e(320448),
    _ = e(939249),
    N = e(855986),
    v = e(913379),
    A = e(773669),
    L = e(129230),
    I = e(67521),
    k = e(739010),
    y = e(207913),
    T = e(335891),
    C = e(985481),
    b = e(259960),
    U = e(239093),
    D = e(146587),
    S = e(52111);
function G() {
    return (0, t.jsx)(j.E, { variant: "body-md/normal", color: "text-muted", children: D.intl.string(D.t["I2H0/E"]) });
}
function O(i) {
    return (0, t.jsx)(j.E, {
        variant: "body-md/normal",
        color: "text-muted",
        children: D.intl.format(D.t.IFxUaT, {
            letUsKnowHook: (n, e) =>
                (0, t.jsx)(
                    E.Anchor,
                    { href: i.isAppealEligible ? void 0 : i.appealLink, onClick: i.letUsKnowClick, children: n },
                    e,
                ),
        }),
    });
}
function w() {
    return (0, t.jsxs)("div", {
        className: S.Jx,
        children: [
            (0, t.jsx)(j.E, { variant: "body-md/medium", color: "text-default", children: D.intl.string(D.t.PHriyz) }),
            (0, t.jsx)(j.E, { variant: "body-sm/normal", color: "text-muted", children: D.intl.string(D.t.YsxY1D) }),
        ],
    });
}
function R(i) {
    return (0, t.jsx)("div", {
        className: S.OW,
        children: i.hasBeenAppealed
            ? (0, t.jsx)(G, {})
            : i.isAppealWindowExpired
              ? (0, t.jsx)(w, {})
              : (0, t.jsx)(O, {
                    appealLink: U.d$.APPEALS_LINK,
                    letUsKnowClick: i.onLetUsKnowClick,
                    isAppealEligible: i.isAppealEligible,
                }),
    });
}
var F = e(26095),
    H = e(351876),
    K = e(652215),
    Y = e(508420);
function V(i) {
    let { classificationTypeText: n, guildMetadata: e } = i,
        s = l.useMemo(() => {
            let i = { classification_type: n, classificationHook: (i, n) => (0, t.jsx)("strong", { children: i }, n) };
            return null == e
                ? D.intl.format(D.t.HpvELh, i)
                : e?.member_type === k.Z9.OWNER
                  ? D.intl.format(D.t.X1ngSd, { ...i, guildName: e?.name })
                  : D.intl.format(D.t.rmpEPD, { ...i, guildName: e?.name });
        }, [n, e]);
    return (0, t.jsx)(h.D, { variant: "heading-xl/medium", children: s });
}
function $(i) {
    let { children: n, plain: e = !1 } = i;
    return e
        ? (0, t.jsx)(j.E, { variant: "body-sm/medium", color: "text-subtle", children: n })
        : (0, t.jsx)(j.E, { variant: "body-sm/medium", color: "text-muted", children: n });
}
function M(i) {
    let { actions: n, classificationExpiration: e, plainHeader: l } = i,
        s = (0, N.bG)([A.default], () => A.default.locale);
    return 0 === n.filter((i) => i.descriptions.length > 0).length && null == e
        ? null
        : (0, t.jsxs)("div", {
              children: [
                  (0, t.jsx)($, { plain: l, children: D.intl.string(D.t["O2nYk+"]) }),
                  (0, t.jsxs)("ul", {
                      className: S.nq,
                      children: [
                          n.map((i) => (0, t.jsx)(W, { action: i }, i.id)),
                          null != e
                              ? (0, t.jsx)(
                                    "li",
                                    {
                                        className: S.DJ,
                                        children: (0, t.jsx)(j.E, {
                                            tag: "span",
                                            variant: "heading-sm/medium",
                                            color: "text-default",
                                            children: D.intl.format(D.t.TByIjT, {
                                                expirationDate: e.toLocaleDateString(s, { dateStyle: "medium" }),
                                            }),
                                        }),
                                    },
                                    "expiration",
                                )
                              : null,
                      ],
                  }),
              ],
          });
}
function B() {
    return (0, t.jsxs)("div", {
        children: [
            (0, t.jsx)($, { plain: !0, children: D.intl.string(D.t["O2nYk+"]) }),
            (0, t.jsx)("ul", {
                className: S.nq,
                children: (0, t.jsx)("li", {
                    className: S.DJ,
                    children: (0, t.jsx)(j.E, {
                        tag: "span",
                        variant: "heading-sm/medium",
                        color: "text-default",
                        children: D.intl.string(Y.default.rn3Gto),
                    }),
                }),
            }),
        ],
    });
}
function W(i) {
    let { action: n } = i;
    return (0, t.jsx)(t.Fragment, {
        children: n.descriptions.map((i, n) =>
            (0, t.jsx)(
                "li",
                {
                    className: S.DJ,
                    children: (0, t.jsx)(j.E, {
                        tag: "span",
                        variant: "heading-sm/medium",
                        color: "text-default",
                        children: i,
                    }),
                },
                n,
            ),
        ),
    });
}
function P(i) {
    let { classificationTypeText: n, policyExplainerLink: e } = i;
    return (0, t.jsxs)(E.Anchor, {
        href: e,
        className: S.F8,
        useDefaultUnderlineStyles: !1,
        children: [
            (0, t.jsx)("div", {
                className: S.yi,
                children: (0, t.jsx)(f.ShieldIcon, { size: "md", color: p.A.colors.BORDER_FOCUS }),
            }),
            (0, t.jsx)("div", {
                className: S.wC,
                children: (0, t.jsx)(j.E, {
                    variant: "body-md/normal",
                    children: D.intl.format(D.t.zxUdpj, { classificationDescription: n }),
                }),
            }),
            (0, t.jsx)("div", {
                className: S.g_,
                children: (0, t.jsx)(g.ChevronSmallRightIcon, {
                    size: "md",
                    color: p.A.colors.INTERACTIVE_TEXT_DEFAULT,
                }),
            }),
        ],
    });
}
function J(i) {
    let { tosLink: n, communityGuidelinesLink: e, onLetUsKnowClick: l } = i;
    return (0, t.jsxs)("div", {
        className: S.vq,
        children: [
            (0, t.jsx)($, { plain: !0, children: D.intl.string(D.t.RVEiD0) }),
            (0, t.jsxs)(_.D, {
                className: S._m,
                onClick: l,
                children: [
                    (0, t.jsx)(j.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        children: D.intl.string(D.t.YQPbuc),
                    }),
                    (0, t.jsx)(g.ChevronSmallRightIcon, { size: "md", color: p.A.colors.INTERACTIVE_TEXT_DEFAULT }),
                ],
            }),
            (0, t.jsx)(j.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: S.$L,
                children: D.intl.format(D.t["1Z/+aA"], { tosLink: n, communityGuidelinesLink: e }),
            }),
        ],
    });
}
function z(i) {
    let { tosLink: n, communityGuidelinesLink: e } = i;
    return (0, t.jsx)(j.E, {
        variant: "body-sm/normal",
        color: "text-muted",
        className: S.yC,
        children: D.intl.format(Y.default.vPOpia, { tosLink: n, communityGuidelinesLink: e }),
    });
}
function Z() {
    return (0, t.jsxs)("div", {
        children: [
            (0, t.jsx)($, { plain: !0, children: D.intl.string(D.t["977iei"]) }),
            (0, t.jsx)("ul", {
                className: S.nq,
                children: (0, t.jsx)("li", {
                    className: S.DJ,
                    children: (0, t.jsx)(j.E, {
                        tag: "span",
                        variant: "heading-sm/medium",
                        color: "text-default",
                        children: D.intl.string(Y.default["yV/t/V"]),
                    }),
                }),
            }),
        ],
    });
}
function q(i) {
    let {
        tosLink: n,
        communityGuidelinesLink: e,
        classificationTypeText: l,
        policyExplainerLink: s,
        appealComponent: a,
    } = i;
    return (0, t.jsxs)("div", {
        children: [
            (0, t.jsx)(j.E, { variant: "body-sm/medium", color: "text-muted", children: D.intl.string(D.t["977iei"]) }),
            (0, t.jsx)(j.E, {
                className: S.t8,
                variant: "body-sm/normal",
                children: D.intl.format(D.t["1Z/+aA"], { tosLink: n, communityGuidelinesLink: e }),
            }),
            (0, t.jsx)(P, { classificationTypeText: l, policyExplainerLink: s }),
            a,
        ],
    });
}
function X() {
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(B, {}),
            (0, t.jsx)(Z, {}),
            (0, t.jsx)(z, { tosLink: U.d$.TOS_LINK, communityGuidelinesLink: U.d$.COMMUNITY_GUIDELINES }),
        ],
    });
}
let Q = (i) => {
    let { classificationId: n, source: e, onError: s, onClose: a } = i,
        {
            classification: r,
            classificationRequestState: c,
            isAppealEligible: d,
            isDsaEligible: m,
            violationType: p,
        } = (0, C.LJ)(n),
        h = (0, N.bG)([y.A], () => y.A.getAppealEligibility()),
        j = (0, T.K)(),
        E = null != r && null != r.flagged_content && r.flagged_content.length > 0,
        f = (0, b.v)(),
        g = !!r?.is_coppa && h.includes(k.RH.AGE_VERIFY_ELIGIBLE),
        _ = !!r?.is_coppa && h.includes(k.RH.AGE_VERIFY_GLOBAL_ELIGIBLE),
        A = (0, N.bG)([y.A], () => y.A.getIsManualReviewDecidedUnderage()),
        D = !!r?.is_coppa && A,
        G = {
            accountStanding: j,
            classificationId: n,
            hasFlaggedContent: E,
            isDsaEligible: m,
            source: e,
            violationType: p,
        },
        O = l.useRef(G);
    function w() {
        (L.default.track(K.HAw.SAFETY_HUB_ACTION, {
            action: U.ZU.ClickLetUsKnow,
            account_standing: j.state,
            classification_ids: [Number(n)],
            source: e,
            is_violative_content_shown: E,
            is_dsa_eligible: m,
            violation_type: p,
        }),
            _ ? I.A.openV2(n, a) : d && (v.A.increment({ name: x.K.APPEAL_INGESTION_VIEW }), F.A.open(n)));
    }
    return (l.useEffect(() => {
        O.current = G;
    }),
    l.useEffect(() => {
        let {
            accountStanding: i,
            classificationId: n,
            hasFlaggedContent: e,
            isDsaEligible: t,
            source: l,
            violationType: s,
        } = O.current;
        f &&
            L.default.track(K.HAw.SAFETY_HUB_ACTION, {
                action: U.ZU.ViewViolationDetail,
                account_standing: i.state,
                classification_ids: [Number(n)],
                source: l,
                is_violative_content_shown: e,
                is_dsa_eligible: t,
                violation_type: s,
            });
    }, [f]),
    null == r && c === k.nU.FAILED)
        ? (s(), null)
        : null == r
          ? null
          : (0, t.jsxs)("div", {
                className: S.ch,
                children: [
                    (0, t.jsx)("div", {
                        className: S.uW,
                        children: (0, t.jsx)(V, {
                            classificationTypeText: r.description,
                            guildMetadata: r?.guild_metadata,
                        }),
                    }),
                    (0, t.jsxs)("div", {
                        className: u()(S.rf, S.uW),
                        children: [
                            (0, t.jsx)(H.U, { flaggedContent: r.flagged_content ?? [] }),
                            D
                                ? (0, t.jsx)(X, {})
                                : (0, t.jsxs)(t.Fragment, {
                                      children: [
                                          (0, t.jsx)(M, {
                                              actions: r.actions,
                                              classificationExpiration: (0, o.$r)(r),
                                              plainHeader: _,
                                          }),
                                          _
                                              ? (0, t.jsx)(J, {
                                                    tosLink: U.d$.TOS_LINK,
                                                    communityGuidelinesLink: U.d$.COMMUNITY_GUIDELINES,
                                                    onLetUsKnowClick: w,
                                                })
                                              : (0, t.jsx)(q, {
                                                    classificationTypeText: r.description,
                                                    tosLink: U.d$.TOS_LINK,
                                                    communityGuidelinesLink: U.d$.COMMUNITY_GUIDELINES,
                                                    policyExplainerLink: r.explainer_link,
                                                    appealComponent: (0, t.jsx)(R, {
                                                        hasBeenAppealed: null != r.appeal_status,
                                                        isAppealWindowExpired: (0, o.lr)(n) && !g,
                                                        onLetUsKnowClick: w,
                                                        isAppealEligible: d || g,
                                                    }),
                                                }),
                                      ],
                                  }),
                        ],
                    }),
                ],
            });
};
var ii = e(987926);
let ie = function (i) {
    let { transitionState: n, onClose: e, classificationId: l, source: m } = i,
        u = (0, d.A)(),
        x = (0, o.W$)();
    function p() {
        (e(), x || (0, c.openUserSettings)(r.WebUserSettings.ACCOUNT_STANDING_CATEGORY));
    }
    return (0, t.jsxs)(s.EO, {
        className: ii.CR,
        transitionState: n,
        parentComponent: "ClassificationDetailModal",
        "data-migration-pending": !0,
        children: [
            (0, t.jsx)("div", {
                className: ii.Hc,
                children: (0, t.jsx)(s.s_, { "data-migration-pending": !0, className: ii.g8, onClick: e }),
            }),
            (0, t.jsx)(s.$m, {
                "data-migration-pending": !0,
                className: ii.jE,
                children: u
                    ? (0, t.jsx)(a.y, {})
                    : (0, t.jsx)(Q, { classificationId: l, source: m, onError: p, onClose: p }),
            }),
        ],
    });
};
