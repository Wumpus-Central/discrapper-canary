n.d(t, { m: () => C, A: () => y });
var i = n(477900),
    l = n(582128),
    s = n(62617);
function r(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: a, width: o, height: d, className: c, style: u } = e,
        m = l.useMemo(
            () => (0, s.H)({ width: o, height: d, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [o, d, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/2fb67de5cada50399335a03ac11b8e83271559ab2335135f2727d6a40c51e4a6.svg",
        className: (0, s.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: a ?? "img",
    });
}
r.asset = { kind: "illustration", width: 288, height: 192 };
var a = n(192308),
    o = n(43990),
    d = n(695366),
    c = n(150934),
    u = n(696986),
    m = n(683071),
    g = n(534514),
    h = n(834730),
    x = n(855986),
    E = n(181658),
    j = n(260509),
    f = n(71393),
    N = n(287809),
    A = n(493540),
    p = n(469993),
    I = n(146587);
function b(e) {
    let t,
        {
            resubmittingEnableRequest: n,
            resubmissionError: l,
            createEnableRequest: s,
            resubmittedRequest: r,
            requestRejectedNoticeText: a,
            reapplyNoticeText: o,
            isApplicationPending: d,
        } = e;
    if (null != l) return (0, i.jsx)(m.w, { type: "critical", message: l.getAnyErrorMessage(), role: "alert" });
    let c = null,
        u = "none";
    return (
        d
            ? ((c = I.intl.string(I.t.OrkTBn)), (u = r ? "status" : "none"))
            : null != a
              ? ((c = a), (u = "none"))
              : null != o && ((c = o), (u = "none"), (t = I.intl.string(I.t["YKw/NQ"]))),
        null != c
            ? (0, i.jsx)(m.w, {
                  type: "warning",
                  message: c,
                  role: u,
                  action: null != t ? { text: t, onClick: s, loading: n } : void 0,
              })
            : null
    );
}
var S = n(98332);
let C = "role_subscriptions_eligibility_modal";
function _(e) {
    let { guild: t, eligibility: l, eligibilityLoading: s, eligibilityError: r, refreshEligibility: c } = e;
    return (0, i.jsx)(o.$, {
        variant: "primary",
        onClick: function () {
            (0, a.mM)(
                async () => {
                    let { default: e } = await Promise.all([n.e(129621), n.e(419631), n.e(620568)]).then(
                        n.bind(n, 267912),
                    );
                    return (n) =>
                        (0, i.jsx)(e, {
                            ...n,
                            eligibility: l,
                            eligibilityLoading: s,
                            eligibilityError: r,
                            refreshEligibility: c,
                            guildId: t.id,
                        });
                },
                { modalKey: C },
            );
        },
        size: "md",
        text: I.intl.string(I.t.NL5ZNS),
        icon: d.CircleErrorIcon,
    });
}
function v(e) {
    let { guild: t, checkboxText: n } = e,
        {
            canSubmitAcceptance: s,
            error: r,
            loading: a,
            submitAcceptTermsRequest: d,
        } = (function (e) {
            let t = (0, x.bG)([f.A], () => f.A.getGuild(e)),
                [n, i] = l.useState(),
                [s, r] = l.useState(!1),
                a = (0, p.ME)(t);
            return {
                canSubmitAcceptance: (0, x.bG)(
                    [N.default],
                    () => {
                        let e = N.default.getCurrentUser();
                        return null != t && (0, j.bM)(t, e);
                    },
                    [t],
                ),
                error: n,
                loading: s,
                submitAcceptTermsRequest: l.useCallback(async () => {
                    if (null != e && a) {
                        (r(!0), i(void 0));
                        try {
                            await A.Bo(e);
                        } catch (e) {
                            i(new E.A(e));
                        } finally {
                            r(!1);
                        }
                    }
                }, [e, void 0, a]),
            };
        })(t.id),
        [g, h] = l.useState(!1);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(c.S, {
                onChange: function () {
                    h((e) => !e);
                },
                checked: g,
                label: n,
            }),
            (0, i.jsx)(u.h, { size: 24 }),
            (0, i.jsx)(o.$, {
                disabled: !g || !s,
                onClick: d,
                loading: a,
                variant: "primary",
                text: I.intl.string(I.t.NL5ZNS),
            }),
            null != r &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(u.h, { size: 24 }),
                        (0, i.jsx)(m.w, { type: "critical", message: r.getAnyErrorMessage(), role: "alert" }),
                    ],
                }),
        ],
    });
}
function T(e) {
    let { guild: t, monetizationEligibility: n } = e,
        {
            eligibilityLoading: l,
            eligibilityError: s,
            refreshEligibility: r,
            eligibility: a,
            eligibleForMonetization: o,
            acceptTermsCheckboxText: d,
            wasRejectedInV1: c,
        } = n;
    return o
        ? c
            ? (0, i.jsx)(b, { ...n })
            : (0, i.jsx)(v, { guild: t, checkboxText: d })
        : (0, i.jsx)(_, {
              guild: t,
              eligibility: a,
              eligibilityLoading: l,
              eligibilityError: s,
              refreshEligibility: r,
          });
}
function y(e) {
    let { guild: t, monetizationEligibility: n } = e;
    return (0, i.jsxs)("div", {
        className: S.OQ,
        children: [
            (0, i.jsx)("div", {
                className: S.hV,
                children: (0, i.jsx)(r, { alt: I.intl.string(I.t.Af4klP), width: "54%" }),
            }),
            (0, i.jsxs)("div", {
                className: S.mv,
                children: [
                    (0, i.jsx)(g.D, {
                        variant: "heading-xl/semibold",
                        color: "text-strong",
                        children: I.intl.string(I.t["PqYfh/"]),
                    }),
                    (0, i.jsx)(u.h, { size: 12 }),
                    (0, i.jsx)(h.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        children: I.intl.string(I.t["41wkMc"]),
                    }),
                    (0, i.jsx)(u.h, { size: 24 }),
                    (0, i.jsx)(T, { guild: t, monetizationEligibility: n }),
                ],
            }),
        ],
    });
}
