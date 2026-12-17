let t, n;
i.d(s, { default: () => ea });
var l = i(477900),
    a = i(582128),
    r = i(503698),
    o = i.n(r),
    d = i(613412),
    c = i(855986),
    m = i(935462),
    u = i(821609),
    N = i(430690),
    E = i(28863),
    h = i(834730),
    x = i(765671),
    p = i(235986),
    _ = i(915089),
    T = i(362311),
    I = i(632656),
    j = i(424912),
    C = i(209322),
    g = i(287809),
    A = i(129230),
    f = i(426620),
    v = i(284009),
    L = i.n(v),
    D = i(646514),
    U = i(862482),
    O = i(111159),
    b = i(534514),
    G = i(86182),
    S = i(955437),
    y = i(201505),
    k = i(975571),
    R = i(652215),
    M = i(204925),
    P = i(146587),
    w = i(959214);
function W(e) {
    let { onComplete: s, onClose: i } = e,
        [t, n] = a.useState(null),
        [r, o] = a.useState(null),
        [d, m] = a.useState(!1),
        u = (0, c.bG)([g.default], () => g.default.getCurrentUser()),
        N = a.useRef(null);
    a.useEffect(() => {
        null != u && null != u.nsfwAllowed && s();
    }, [u, s]);
    let E = a.useCallback(
            (e) => {
                n(e);
            },
            [n],
        ),
        x = a.useCallback(() => {
            N.current?.focus();
        }, [N]);
    return null == u
        ? null
        : (0, l.jsxs)("form", {
              className: w.Qs,
              onSubmit: async function (e) {
                  (e.preventDefault(), L()(null != t, "Cannot submit null birthday."), m(!0));
                  try {
                      (await S.n7(t, M.w_.NEW_USER_FLOW), s());
                  } catch (e) {
                      null != e.body && null != e.body.date_of_birth
                          ? (S.Xv(M.w_.NEW_USER_FLOW), S.$2(M.w_.NEW_USER_FLOW), i())
                          : e?.body?.username != null
                            ? o(P.intl.string(P.t["TGg/2k"]))
                            : o(e?.body.message);
                  }
                  m(!1);
              },
              children: [
                  (0, l.jsx)(O.ClydeIcon, {
                      size: "custom",
                      width: 56,
                      height: 40,
                      className: w.wm,
                      color: D.A.unsafe_rawColors.BRAND_500.css,
                  }),
                  (0, l.jsx)(b.D, {
                      className: w.DD,
                      variant: "heading-xl/semibold",
                      children: P.intl.string(P.t.n7i7sv),
                  }),
                  (0, l.jsx)(h.E, {
                      color: "text-default",
                      className: w.h_,
                      variant: "body-md/normal",
                      children: P.intl.format(P.t.fa8kW1, { helpURL: k.A.getArticleURL(R.MVz.AGE_GATE) }),
                  }),
                  (0, l.jsx)(G.w, {
                      theme: R.NJ8.LIGHT,
                      children: (0, l.jsx)(y.A, {
                          required: !0,
                          autoFocus: !0,
                          wrapperClassName: w.kz,
                          label: P.intl.string(P.t.rhBeKe),
                          name: "birthday",
                          onChange: E,
                          onPopulated: x,
                          error: r,
                          value: t,
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: w.qr,
                      children: (0, l.jsx)("div", {
                          className: w._o,
                          children: (0, l.jsx)(U.$n, {
                              "data-migration-pending": !0,
                              buttonRef: N,
                              type: "submit",
                              size: U.$n.Sizes.LARGE,
                              submitting: d,
                              disabled: null == t,
                              fullWidth: !0,
                              children: P.intl.string(P.t.PDTjLN),
                          }),
                      }),
                  }),
              ],
          });
}
var H = i(939249),
    F = i(43990),
    J = i(610951);
function $(e) {
    let { onComplete: s } = e;
    return (0, l.jsxs)(H.D, {
        className: J.kL,
        onClick: s,
        children: [
            (0, l.jsx)(b.D, {
                variant: "heading-xl/semibold",
                color: "text-overlay-light",
                className: J.DD,
                children: P.intl.string(P.t.Deps41),
            }),
            (0, l.jsx)(b.D, {
                variant: "heading-lg/semibold",
                color: "text-overlay-light",
                className: o()(J.DD, J.VA),
                children: P.intl.string(P.t.xv5g7B),
            }),
            (0, l.jsx)(F.$, { variant: "overlay-primary", text: P.intl.string(P.t["6X9YKG"]), onClick: s }),
        ],
    });
}
var q = i(95477),
    z = i(574332),
    B = i(627784),
    V = i(780964),
    Z = i(766075),
    K = i(4274),
    Y = i(274449);
let Q =
    ((t = window.GLOBAL_ENV.INVITE_HOST),
    (n = ""),
    null == t && ((t = location.host), (n = R.BVt.INVITE(""))),
    `${location.protocol}//${t}${n}/`);
var X = i(994277),
    ee = i(9105);
function es(e) {
    let { step: s } = e,
        i = s === X.i.AGE_GATE,
        t = s === X.i.CHOOSE_TEMPLATE || s === X.i.CREATION_INTENT,
        n = s === X.i.CUSTOMIZE_GUILD,
        a = s === X.i.CHANNEL_PROMPT || s === X.i.JOIN_GUILD,
        r = n || a,
        d = t || r;
    return (0, l.jsxs)("div", {
        className: ee.pz,
        children: [
            (0, l.jsx)("div", { className: o()(ee.Qo, { [ee.WU]: i }) }),
            (0, l.jsx)("div", { className: o()(ee.NF, { [ee.WU]: d }) }),
            (0, l.jsx)("div", { className: o()(ee.MW, { [ee.WU]: r }) }),
            (0, l.jsx)("div", { className: o()(ee._e, { [ee.WU]: d }) }),
            (0, l.jsx)("div", { className: o()(ee.ss, { [ee.WU]: d }) }),
            (0, l.jsx)("div", { className: o()(ee.mJ, { [ee.WU]: t }) }),
            (0, l.jsx)("div", { className: o()(ee.Gx, { [ee.WU]: t }) }),
            (0, l.jsx)("div", { className: o()(ee.p, { [ee.WU]: r }) }),
            (0, l.jsx)("div", { className: o()(ee.hV, { [ee.WU]: n }) }),
            (0, l.jsx)("div", { className: o()(ee.s3, { [ee.WU]: a }) }),
            (0, l.jsx)("div", { className: o()(ee.mq, { [ee.WU]: d }) }),
        ],
    });
}
var ei = i(771016),
    et = i(570465),
    en = i(819638),
    el = i(786674);
function ea(e) {
    let s = (0, _.GV)(),
        { onSlideChange: i, ...t } = e,
        { onClose: n } = t,
        [r, v] = a.useState(!1),
        L = (0, c.bG)([g.default], () => g.default.getCurrentUser()),
        D = null != L && null == L.nsfwAllowed,
        [O, G] = a.useState(D ? X.i.AGE_GATE : X.i.CHOOSE_TEMPLATE),
        [S, y] = a.useState(null);
    a.useEffect(() => {
        i(r ? X.i.COMPLETE : O);
    }, [i, O, r]);
    let [k, M] = a.useState(null),
        [w, H] = a.useState(null),
        [J, ee] = a.useState(!1),
        ea = (0, c.bG)([f.A], () => f.A.getType() === ei.zY.INVITE_UNCLAIMED),
        er = a.useCallback(
            (e) => {
                (H(e),
                    G(X.i.CREATION_INTENT),
                    A.default.track(R.HAw.GUILD_TEMPLATE_SELECTED, { template_name: e.label, template_code: e.code }));
            },
            [H, G],
        ),
        { content: eo, footer: ed } = (0, I.u)({
            hasFooter: !1,
            onBack: () => {
                (H(null), G(X.i.CHOOSE_TEMPLATE));
            },
            onCreationIntentChosen: (e) => {
                (ee(e === en.IR.COMMUNITY), G(X.i.CUSTOMIZE_GUILD));
            },
        }),
        { content: ec, footer: em } = (0, j.D)({
            guildTemplate: w,
            titleClassName: el.RH,
            hasFooter: !1,
            onGuildCreated: (e) => {
                (M(e), w?.id === et.v.CREATE ? G(X.i.CHANNEL_PROMPT) : v(!0));
            },
            onBack: () => {
                G(X.i.CREATION_INTENT);
            },
            isSlideReady: S === X.i.CUSTOMIZE_GUILD,
            isCommunity: J,
        }),
        { content: eu, footer: eN } = (0, T.m)({
            createdGuildId: k,
            hasFooter: !1,
            onChannelPromptCompleted: () => {
                v(!0);
            },
            isSlideReady: S === X.i.CHANNEL_PROMPT,
        }),
        { content: eE, footer: eh } = (function (e) {
            let { onBack: s, onComplete: i, onConnect: t, isSlideReady: n } = e,
                [r, o] = a.useState(""),
                [d, c] = a.useState(!1),
                [u, N] = a.useState(null),
                E = a.useRef(null);
            a.useEffect(() => {
                n && E.current?.focus();
            }, [n]);
            let x = a.useCallback(
                (e) => {
                    e.preventDefault();
                    let s = r.trim();
                    if ("" === s) return void N(P.intl.string(P.t.IRq5ah));
                    (N(null), c(!0));
                    let t = s.split("/"),
                        n = t[t.length - 1];
                    z.Ay.resolveInvite(n, "Join Guild", { inputValue: s }).then(
                        (e) => {
                            let { invite: s } = e;
                            if ((c(!1), null == s)) return void N(P.intl.string(P.t["GEYI+Z"]));
                            if (null != s.channel) {
                                let e = z.Ay.getInviteContext("Join Guild", s);
                                z.Ay.acceptInvite({
                                    inviteKey: s.code,
                                    context: e,
                                    callback: (e) => {
                                        (i(), z.Ay.transitionToInvite(e));
                                    },
                                }).catch((e) => {
                                    e instanceof B.Wl || e instanceof B.LG
                                        ? N((0, K.sp)(e.code))
                                        : N(P.intl.string(P.t.dDZRdy));
                                });
                            } else N(P.intl.string(P.t["GEYI+Z"]));
                        },
                        (e) => {
                            c(!1);
                            let s = new B.Wl(e);
                            N((0, K.sp)(s.code));
                        },
                    );
                },
                [r, c, N, i],
            );
            return {
                content: (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsxs)(m.rQ, {
                            "data-migration-pending": !0,
                            className: Y.wx,
                            direction: p.A.Direction.VERTICAL,
                            separator: !1,
                            children: [
                                (0, l.jsx)(b.D, {
                                    variant: "heading-xl/semibold",
                                    color: "text-strong",
                                    className: Y.DD,
                                    children: P.intl.string(P.t.riOUtB),
                                }),
                                (0, l.jsx)(h.E, {
                                    variant: "body-md/normal",
                                    color: "text-default",
                                    children: P.intl.string(P.t["7jub2t"]),
                                }),
                            ],
                        }),
                        (0, l.jsxs)(m.$m, {
                            "data-migration-pending": !0,
                            children: [
                                (0, l.jsx)("form", {
                                    onSubmit: x,
                                    className: Y.$j,
                                    children: (0, l.jsx)(q.k, {
                                        label: P.intl.string(P.t.qreV25),
                                        error: u,
                                        value: r,
                                        onChange: o,
                                        inputRef: E,
                                    }),
                                }),
                                (0, l.jsx)(h.E, {
                                    color: "text-default",
                                    variant: "body-xs/normal",
                                    children: P.intl.format(P.t.lHTZl2, { examples: `${Q}wumpus-friends, hTKzmak` }),
                                }),
                                (0, l.jsx)(h.E, {
                                    variant: "body-xs/normal",
                                    color: "text-default",
                                    className: Y.LR,
                                    children: P.intl.format(P.t["8F/who"], {
                                        onClick: function () {
                                            (t(), (0, Z.openUserSettings)(V.WebUserSettings.CONNECTIONS_CATEGORY));
                                        },
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
                footer: (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(F.$, {
                            variant: "primary",
                            text: P.intl.string(P.t.VJlc0S),
                            onClick: x,
                            disabled: 0 === r.length,
                            loading: d,
                        }),
                        (0, l.jsx)(U.$n, {
                            "data-migration-pending": !0,
                            className: Y.__invalid_skipButton,
                            look: U.$n.Looks.BLANK,
                            size: U.$n.Sizes.MIN,
                            onClick: s,
                            children: P.intl.string(P.t["13/7kX"]),
                        }),
                    ],
                }),
            };
        })({
            onBack: () => G(X.i.CHOOSE_TEMPLATE),
            onComplete: () => {
                n();
            },
            onConnect: n,
            isSlideReady: S === X.i.JOIN_GUILD,
        }),
        ex = null;
    switch (O) {
        case X.i.CUSTOMIZE_GUILD:
            ex = em;
            break;
        case X.i.CHANNEL_PROMPT:
            ex = eN;
            break;
        case X.i.JOIN_GUILD:
            ex = eh;
            break;
        case X.i.CREATION_INTENT:
            ex = ed;
    }
    let { ref: ep, width: e_ } = (0, x.Ay)();
    if (r)
        return (0, l.jsx)(m.EO, {
            ...t,
            "data-migration-pending": !0,
            size: m.rI.MEDIUM,
            className: o()(el.yl, el.so),
            "aria-labelledby": s,
            parentComponent: "NUFModal",
            children: (0, l.jsx)($, { onComplete: n }),
        });
    let eT = { impression_group: d.ImpressionGroups.GUILD_ADD_NUF };
    return (0, l.jsxs)(m.EO, {
        ...t,
        "data-migration-pending": !0,
        size: m.rI.MEDIUM,
        className: el.yl,
        "aria-labelledby": s,
        parentComponent: "NUFModal",
        children: [
            (0, l.jsx)("div", { className: el.pz, children: (0, l.jsx)(es, { step: O }) }),
            (0, l.jsx)(u.N, {
                theme: R.NJ8.LIGHT,
                children: (e) =>
                    (0, l.jsxs)("div", {
                        className: o()(el.Qs, e),
                        ref: ep,
                        children: [
                            (0, l.jsx)("div", {
                                className: el.WT,
                                children: (0, l.jsxs)(N.t, {
                                    activeSlide: O,
                                    onSlideReady: (e) => y(e),
                                    centered: !1,
                                    width: e_,
                                    children: [
                                        (0, l.jsx)(N.q, {
                                            id: X.i.AGE_GATE,
                                            children: (0, l.jsx)("div", {
                                                className: el.kL,
                                                children: (0, l.jsx)(W, {
                                                    onComplete: () => {
                                                        ea ? n() : G(X.i.CHOOSE_TEMPLATE);
                                                    },
                                                    onClose: n,
                                                }),
                                            }),
                                        }),
                                        (0, l.jsx)(N.q, {
                                            id: X.i.CHOOSE_TEMPLATE,
                                            impressionName: d.ImpressionNames.GUILD_ADD_LANDING,
                                            impressionProperties: eT,
                                            children: (0, l.jsx)("div", {
                                                className: o()(el.kL, el.yT),
                                                children: (0, l.jsx)(C.A, {
                                                    className: el.kT,
                                                    onChooseTemplate: er,
                                                    isNewUser: !0,
                                                }),
                                            }),
                                        }),
                                        (0, l.jsx)(N.q, {
                                            id: X.i.CREATION_INTENT,
                                            impressionName: d.ImpressionNames.GUILD_ADD_INTENT_SELECTION,
                                            impressionProperties: eT,
                                            children: (0, l.jsx)("div", { className: o()(el.kL, el.tn), children: eo }),
                                        }),
                                        (0, l.jsx)(N.q, {
                                            id: X.i.CUSTOMIZE_GUILD,
                                            impressionName: d.ImpressionNames.GUILD_ADD_CUSTOMIZE,
                                            impressionProperties: eT,
                                            children: (0, l.jsx)("div", { className: o()(el.kL, el.tn), children: ec }),
                                        }),
                                        (0, l.jsx)(N.q, {
                                            id: X.i.CHANNEL_PROMPT,
                                            impressionName: d.ImpressionNames.GUILD_ADD_CHANNEL_PROMPT,
                                            impressionProperties: eT,
                                            children: (0, l.jsx)("div", { className: o()(el.kL, el.tn), children: eu }),
                                        }),
                                        (0, l.jsx)(N.q, {
                                            id: X.i.JOIN_GUILD,
                                            impressionName: d.ImpressionNames.GUILD_ADD_JOIN,
                                            impressionProperties: eT,
                                            children: (0, l.jsx)("div", { className: o()(el.kL, el.tn), children: eE }),
                                        }),
                                    ],
                                }),
                            }),
                            O !== X.i.AGE_GATE
                                ? (0, l.jsx)(m.s_, { "data-migration-pending": !0, onClick: n, className: el.b })
                                : null,
                            O === X.i.CHOOSE_TEMPLATE
                                ? (0, l.jsx)(m.jl, {
                                      "data-migration-pending": !0,
                                      justify: p.A.Justify.BETWEEN,
                                      className: o()(el.qr, el.fj),
                                      children: (0, l.jsx)(E.Anchor, {
                                          className: el.D3,
                                          onClick: () => {
                                              G(X.i.JOIN_GUILD);
                                          },
                                          children: (0, l.jsxs)(h.E, {
                                              variant: "body-sm/medium",
                                              className: el.D3,
                                              children: [P.intl.string(P.t["N+Mi/U"]), " ", P.intl.string(P.t.yRjK4p)],
                                          }),
                                      }),
                                  })
                                : null,
                            null != ex
                                ? (0, l.jsx)(m.jl, {
                                      "data-migration-pending": !0,
                                      justify: p.A.Justify.BETWEEN,
                                      className: el.qr,
                                      children: ex,
                                  })
                                : null,
                        ],
                    }),
            }),
        ],
    });
}
