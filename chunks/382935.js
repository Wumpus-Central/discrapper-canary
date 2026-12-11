var i = l(477900),
    t = l(582128),
    a = l(503698),
    r = l.n(a),
    s = l(435558),
    o = l.n(s),
    d = l(935462),
    u = l(150934),
    c = l(452027),
    m = l(103557),
    f = l(534514),
    g = l(834730),
    h = l(43990),
    p = l(964486),
    j = l(475743),
    x = l(143133),
    v = l(235986),
    b = l(915089),
    C = l(124480),
    k = l(975571),
    y = l(321563),
    A = l(670455),
    O = l(146587),
    S = l(290782),
    N = l(830141);
function D(e) {
    return o().shuffle(
        e.map((e) => ({
            ...e,
            problemOptions: o()
                .shuffle(e.problemOptions)
                .concat(e.freeformConfig ?? []),
        })),
    );
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let n,
                l,
                {
                    onMount: a,
                    onSubmit: s,
                    onClose: E,
                    ratingHeader: R,
                    ratingBody: L,
                    ratingOptions: K,
                    ratingEmojiKind: T,
                    initialRating: $ = null,
                    categoriesHeader: q,
                    optionsTree: H,
                    hideDontShowAgainCheckbox: P,
                    impression: U,
                    transitionState: B,
                } = e,
                G = (0, j.Ay)(H),
                [V, w] = t.useState(D(H));
            t.useEffect(() => {
                o().isEqual(G, H) || w(D(H));
            }, [H, G]);
            let z = (0, b.GV)(),
                [F, I] = t.useState(!1),
                [M, Z] = t.useState($),
                [_, Q] = t.useState(1 === V.length ? V[0] : null),
                [X, J] = t.useState(null),
                [W, Y] = t.useState("");
            ((0, p.Ay)(() => a?.()),
                (0, p.l0)(() => {
                    s({ rating: M, category: _?.value ?? null, problem: X, dontShowAgain: F, feedback: W });
                }));
            let ee = !0,
                en = !1;
            return (
                null == M
                    ? ((n = (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(N.OS, N.Ko),
                                  children: (0, i.jsx)(y.A, {
                                      ratingOptions: K,
                                      emojiKind: T,
                                      selectedRating: M,
                                      onChangeRating: function (e) {
                                          (Z(e), e === A.P0.GOOD && E());
                                      },
                                  }),
                              }),
                              !P &&
                                  (0, i.jsx)(d.jl, {
                                      "data-migration-pending": !0,
                                      className: N.qr,
                                      direction: v.A.Direction.HORIZONTAL,
                                      children: (0, i.jsx)(u.S, {
                                          checked: F,
                                          onChange: () => I(!F),
                                          label: O.intl.string((0, x.dU)(O.t["5E9SB9"], S.default["2gSvVx"])),
                                          labelType: "secondary",
                                      }),
                                  }),
                          ],
                      })),
                      (ee = !1))
                    : M !== A.P0.GOOD && null == _
                      ? ((n = (0, i.jsx)(d.$m, {
                            "data-migration-pending": !0,
                            children: (0, i.jsx)(c.D, {
                                label: q,
                                children: (0, i.jsx)(C.A, { options: V, onClick: Q, hideCaret: () => !0 }),
                            }),
                        })),
                        (l = () => Z(null)))
                      : null != _ && null == X
                        ? ((n = (0, i.jsx)(d.$m, {
                              children: (0, i.jsx)(c.D, {
                                  label: _.problemsHeader,
                                  children: (0, i.jsx)(C.A, {
                                      options: _.problemOptions,
                                      onClick: function (e) {
                                          (J(e), null != _ && null != e && _.freeformConfig?.value !== e.value && E());
                                      },
                                      hideCaret: (e) => {
                                          let { value: n } = e;
                                          return _.freeformConfig?.value !== n;
                                      },
                                  }),
                              }),
                          })),
                          (l = () => (1 === V.length ? Z(null) : Q(null))))
                        : null != _ &&
                          null != X &&
                          _.freeformConfig?.value === X.value &&
                          ((n = (0, i.jsx)(d.$m, {
                              "data-migration-pending": !0,
                              children: (0, i.jsx)(m.f, {
                                  label: O.intl.string(O.t.h95hcn),
                                  helperText: _.freeformConfig.hideHelpdeskLink
                                      ? void 0
                                      : O.intl.format(O.t.ybi2tD, { helpdeskURL: k.A.getSubmitRequestURL() }),
                                  value: W,
                                  maxLength: 1024,
                                  onChange: Y,
                              }),
                          })),
                          (l = () => {
                              (Y(""), J(null));
                          }),
                          (en = !0)),
                (0, i.jsxs)(d.EO, {
                    "data-migration-pending": !0,
                    impression: U,
                    transitionState: B,
                    className: N.CR,
                    "aria-labelledby": z,
                    parentComponent: "FeedbackModalV2",
                    children: [
                        (0, i.jsxs)(d.rQ, {
                            "data-migration-pending": !0,
                            separator: !1,
                            className: N.N1,
                            children: [
                                (0, i.jsx)(f.D, { id: z, variant: "heading-xl/semibold", color: "none", children: R }),
                                (0, i.jsx)(g.E, {
                                    variant: "body-md/normal",
                                    color: "none",
                                    className: N.sB,
                                    children: L,
                                }),
                            ],
                        }),
                        n,
                        ee &&
                            (0, i.jsxs)(d.jl, {
                                "data-migration-pending": !0,
                                className: N.qr,
                                direction: v.A.Direction.HORIZONTAL,
                                children: [
                                    (0, i.jsx)(h.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: O.intl.string(O.t["13/7kX"]),
                                        onClick: l,
                                    }),
                                    en &&
                                        (0, i.jsx)(h.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: O.intl.string(O.t.geKm7t),
                                            onClick: E,
                                        }),
                                ],
                            }),
                    ],
                })
            );
        },
    },
);
