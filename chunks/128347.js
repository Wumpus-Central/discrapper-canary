n.d(t, { default: () => V });
var l = n(477900),
    a = n(582128),
    i = n(536637),
    s = n.n(i),
    r = n(855986),
    u = n(404938),
    c = n(890497),
    d = n(451394),
    o = n(95477),
    g = n(834730),
    h = n(103557),
    x = n(939249),
    f = n(658675),
    m = n(617020),
    S = n(964486),
    A = n(47167),
    C = n(143133),
    j = n(232246),
    p = n(974930),
    v = n(383216),
    b = n(71393),
    E = n(994500),
    _ = n(287809),
    N = n(129230),
    k = n(498642),
    D = n(576705),
    I = n(818348);
function y(e) {
    return (0, r.bG)([D.A], () => null != e && D.A.can(I.xB.MENTION_EVERYONE, e), [e]);
}
var G = n(446600),
    w = n(366098),
    T = n(918192),
    B = n(660110),
    O = n(778858),
    R = n(597798),
    L = n(627784),
    M = n(421838),
    P = n(849736),
    F = n(897513);
n(516607);
var z = n(652215),
    Q = n(988794),
    U = n(146587),
    q = n(290782),
    H = n(320372),
    Y = n(973324);
function V(e) {
    let { channel: t, onClose: n, transitionState: i } = e,
        s = (0, r.bG)([b.A], () => b.A.getGuild(t.guild_id));
    return (a.useEffect(() => {
        null == s && n();
    }, [s, n]),
    null == s)
        ? null
        : (0, l.jsx)(Z, { transitionState: i, guild: s, channel: t, onClose: n });
}
function X(e) {
    let { stageChannelsInGuild: t, channel: n, onSelectChannel: a } = e;
    return null == a
        ? null
        : (0, l.jsx)("div", {
              className: H.BD,
              children: (0, l.jsx)(c.Z, {
                  selectionMode: "single",
                  required: !0,
                  label: U.intl.string(U.t.S7GjDz),
                  value: n.id,
                  options: t.map((e) => ({
                      id: e.id,
                      value: e.id,
                      label: (0, A.m1)(e, _.default, E.A, !0),
                      leading: (0, l.jsx)(d.StageIcon, { size: "custom", color: "currentColor", height: 24 }),
                  })),
                  onSelectionChange: function (e) {
                      if (null == a) return;
                      let n = t.find((t) => t.id === e);
                      null != n && a(n);
                  },
              }),
          });
}
function Z(e) {
    let t,
        n,
        { channel: i, guild: c, onClose: d, onSelectChannel: b, transitionState: E, isEvent: _ = !1 } = e,
        {
            loading: D,
            error: I,
            onSave: V,
        } = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                [l, i] = a.useState(!1),
                [s, r] = a.useState(null),
                u = a.useMemo(() => G.A.getStageInstanceByChannel(e?.id), [e?.id]),
                c = y(e);
            return {
                loading: l,
                error: s,
                onSave: async function (l) {
                    let { topic: a, privacyLevel: s, sendStartNotification: d } = l;
                    if (null != e && "" !== a && null != s) {
                        (i(!0), r(null), null != n && (O.A.selectGuild(n), R.default.selectVoiceChannel(e.id)));
                        try {
                            let n;
                            (null != u
                                ? (n = await P.b3(e, a, s))
                                : ((n = await P.Nx(e, a, s, d ?? !1)), c && M.sF(F._.LIVE_STAGE_NOTIFICATION_BADGE)),
                                t(n));
                        } catch (e) {
                            (r(new L.LG(e)), i(!1));
                        }
                    }
                },
            };
        })(i, d),
        Z = a.useMemo(() => G.A.getStageInstanceByChannel(i.id), [i.id]),
        [J, W] = a.useState(Z?.topic ?? ""),
        [K, $] = a.useState(""),
        [ee] = a.useState(_),
        [et, en] = a.useState({ startDate: (0, p.jd)() }),
        [el, ea] = a.useState(!1),
        ei = y(i),
        es =
            ((t = i?.guild_id),
            (n = (0, r.bG)([k.A], () => k.A.getMemberCount(t), [t])),
            null == i || (null != n && !(n > 5e4))),
        er = null == Z && ei && !ee,
        [eu, ec] = a.useState(er && es),
        ed = Q.dD.GUILD_ONLY,
        [eo] = a.useState(Z?.privacy_level ?? ed),
        [eg, eh] = a.useState(null),
        ex = (0, w.D3)(i.id),
        ef = (0, w.Xk)(i.id),
        [em, eS] = a.useState(!1),
        eA = (0, A.Ay)(i),
        eC = (0, j.A)(c),
        ej = null != b,
        ep = eC.length > 1;
    function ev(e) {
        (e.preventDefault(), eo === Q.dD.PUBLIC && J.length < 20 && !em)
            ? eS(!0)
            : ee || V?.({ topic: J, privacyLevel: eo, sendStartNotification: eu });
    }
    (0, S.Ay)(() => {
        N.default.track(z.HAw.START_STAGE_OPENED, {
            stage_instance_id: Z?.id,
            can_start_public_stage: !1,
            guild_id: i.guild_id,
        });
    });
    let eb = a.useRef(null);
    a.useEffect(() => {
        eb.current?.focus();
    }, []);
    let eE = el && null != et.startDate && et.startDate >= s()(),
        e_ = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)("div", {
                    className: H.GU,
                    children: null == Z && (ex > 0 || ef > 0) && (0, l.jsx)(T.Bw, { channelId: i.id }),
                }),
                (0, l.jsxs)("form", {
                    onSubmit: ev,
                    className: H.Zd,
                    children: [
                        (0, l.jsx)(o.k, {
                            required: !0,
                            error: null != I ? I.getAnyErrorMessage() : void 0,
                            label: _ ? U.intl.string(U.t["0HbEQ6"]) : U.intl.string(U.t["5FPBOB"]),
                            onChange: (e) => W(e),
                            helperText: em ? U.intl.string(U.t.AqTyaR) : void 0,
                            placeholder: U.intl.string(U.t.ZwWruY),
                            maxLength: 120,
                            value: J,
                            autoComplete: "off",
                            inputRef: eb,
                        }),
                        ej && ep ? (0, l.jsx)(X, { stageChannelsInGuild: eC, channel: i, onSelectChannel: b }) : null,
                        ee &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(v.A, {
                                        className: H.kz,
                                        onScheduleChange: en,
                                        onRecurrenceChange: function (e) {
                                            let t = et.startDate;
                                            null == t || eh((0, p.nG)(e, t));
                                        },
                                        schedule: et,
                                        recurrenceRule: eg,
                                        timeSelected: el,
                                        onTimeChange: ea,
                                    }),
                                    null != et.startDate && et.startDate < s()()
                                        ? (0, l.jsx)(g.E, {
                                              color: "text-feedback-critical",
                                              variant: "body-xs/normal",
                                              className: H.$e,
                                              children: U.intl.string(U.t.AXR5Ss),
                                          })
                                        : null,
                                ],
                            }),
                        _ &&
                            (0, l.jsx)("div", {
                                className: H.kz,
                                children: (0, l.jsx)(h.f, {
                                    label: U.intl.string(U.t["+gRCC7"]),
                                    placeholder: U.intl.string(U.t["kWO/E8"]),
                                    value: K,
                                    onChange: (e) => $(e),
                                    maxLength: 1e3,
                                }),
                            }),
                        ej && !ep
                            ? (0, l.jsx)(g.E, {
                                  color: "text-default",
                                  variant: "body-xs/normal",
                                  className: H.Qw,
                                  children: U.intl.format(U.t["S+9O7g"], {
                                      stageName: eA,
                                      stageHook: function (e, t) {
                                          return (0, l.jsx)("span", { className: H.HA, children: eA }, t);
                                      },
                                  }),
                              })
                            : null,
                        (0, l.jsx)(B.A, { className: H.XI, channelId: i.id }),
                    ],
                }),
            ],
        }),
        eN = {
            onClose: d,
            title: null == Z ? U.intl.string(U.t.DDF0cJ) : U.intl.string(U.t.YPdQOp),
            subtitle: null == Z ? U.intl.string(U.t.bqQIwa) : U.intl.string((0, C.dU)(U.t["I+9bLx"], q.default.Igz4Uk)),
            transitionState: E,
            actions: [
                { variant: "secondary", text: U.intl.string(U.t["ETE/oC"]), onClick: () => d() },
                {
                    variant: "primary",
                    text: ee
                        ? U.intl.string(U.t["60lJ0C"])
                        : null == Z
                          ? U.intl.string(U.t.s8mM8A)
                          : U.intl.string(U.t.K344S7),
                    onClick: ev,
                    disabled: "" === J || null == eo || (_ && !eE),
                    loading: D,
                },
            ],
            actionBarInput: er
                ? (0, l.jsxs)(x.D, {
                      onClick: () => ec(!eu),
                      className: H.Qy,
                      children: [
                          (0, l.jsx)(f.P, { checked: eu }),
                          (0, l.jsx)(g.E, {
                              color: "text-default",
                              variant: "body-sm/normal",
                              children: U.intl.string(U.t["Pe+Pwp"]),
                          }),
                      ],
                  })
                : void 0,
        };
    return null == Z
        ? (0, l.jsx)(m.k, { graphic: { type: "image", src: Y.A }, ...eN, children: e_ })
        : (0, l.jsx)(u.a, { ...eN, children: e_ });
}
