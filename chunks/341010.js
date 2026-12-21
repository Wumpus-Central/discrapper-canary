(n.r(t), n.d(t, { default: () => s5 }));
var i,
    l,
    s,
    r,
    a,
    o,
    u = n(477900),
    c = n(582128),
    d = n(492462),
    h = n(613412),
    m = n(607399),
    g = n(470562),
    f = n(855986),
    p = n(830215),
    _ = n(869038),
    E = n(287912),
    x = n(620632),
    A = n(73153),
    j = n(6981),
    I = n(376943),
    N = n(718446),
    v = n(746080),
    C = n(355097),
    S =
        (((i = {}).ROLE_SUBSCRIPTION = "role_subscription"),
        (i.ROLE_SUBSCRIPTION_SETTING = "role_subscription_setting"),
        (i.GUILD_ANALYTICS_SETTING = "guild_analytics_setting"),
        (i.GAME_CLAIM = "game_claim"),
        i);
function y(e) {
    let t = decodeURIComponent(e),
        n = (0, I.vu)(t);
    return null != n && n.channelId === v.VV.ROLE_SUBSCRIPTIONS
        ? "role_subscription"
        : t.toLowerCase() === (0, N.T)(C.od.SUBSCRIPTIONS_ROLE_SUBSCRIPTIONS)
          ? "role_subscription_setting"
          : void 0;
}
var T = n(115036),
    b = n(129230),
    R = n(272355),
    L = n(652215);
function O(e, t) {
    b.default.track(L.HAw.BROWSER_HANDOFF_SUCCEEDED, { authenticated: e, handoff_source: t });
}
class k extends R.A {
    _initialize() {
        (A.h.subscribe("BROWSER_HANDOFF_END", this.handleEnd),
            A.h.subscribe("BROWSER_HANDOFF_FROM_APP", this.handleHandoff));
    }
    _terminate() {
        (A.h.unsubscribe("BROWSER_HANDOFF_END", this.handleEnd),
            A.h.unsubscribe("BROWSER_HANDOFF_FROM_APP", this.handleHandoff));
    }
    handleHandoff(e) {
        let { handoffKey: t, handoffToken: n, fingerprint: i, handoffSource: l } = e;
        null != n
            ? x.Bo.post({ url: L.Rsh.HANDOFF_EXCHANGE, body: { key: t, handoff_token: n }, rejectWithError: !1 }).then(
                  (e) => {
                      let { body: t } = e;
                      ((0, j.uA)(t.user), p.A.loginToken(t.token, !1), O(!0, l));
                  },
                  (e) => {
                      (null != i && O(!1, l),
                          p.A.setFingerprint(i),
                          (0, j.mZ)(),
                          l === S.ROLE_SUBSCRIPTION &&
                              b.default.track(L.HAw.MOBILE_WEB_HANDOFF_FAILURE, {
                                  reason: e.message ?? e.text,
                                  handoff_source: l,
                              }));
                  },
              )
            : null != i
              ? (p.A.setFingerprint(i), O(!1, l), (0, j.mZ)())
              : (p.A.setFingerprint(i), (0, j.J0)());
    }
    handleEnd = (e) => {
        let { handoffToken: t, fingerprint: n } = e,
            i = T.A.key;
        null != i && T.A.isHandoffAvailable()
            ? this.handleHandoff({ handoffKey: i, handoffToken: t, fingerprint: n, handoffSource: void 0 })
            : (p.A.setFingerprint(null), (0, j.J0)());
    };
}
let D = new k();
var w = n(854378),
    G = n(210714),
    P = n(430690),
    U = n(503698),
    B = n.n(U),
    F = n(834730),
    V = n(43990),
    M = n(181658),
    H = n(203982),
    W = n(499785),
    Q = (((l = {}).START = "start"), (l.PASSWORD = "password"), (l.SUCCESS = "success"), (l.FAILED = "failed"), l),
    K = n(146587),
    q = n(652989),
    X = n(221851);
function z(e) {
    let { setOriginalEmail: t, setSlide: i, ready: l, token: s } = e,
        [r, a] = c.useState(!1),
        [o, d] = c.useState(null),
        [m, g] = c.useState(null),
        [f, p] = c.useState(""),
        _ = c.useRef(null);
    return (
        c.useEffect(() => {
            l && _.current?.focus();
        }, [l]),
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)(w._V, { src: null == m ? n(79418) : n(579656), className: B()(X.SX, X.Ot) }),
                (0, u.jsx)(w.hE, { children: K.intl.string(K.t.IfBQ56) }),
                null != m && "" !== m
                    ? (0, u.jsx)(F.E, { variant: "body-sm/normal", color: "text-feedback-critical", children: m })
                    : null,
                (0, u.jsxs)(w.eB, {
                    className: B()(X.SX, X.QX),
                    children: [
                        (0, u.jsx)(w.pd, {
                            name: "password",
                            type: "password",
                            revealable: !0,
                            label: K.intl.string(K.t["8dM4FO"]),
                            setRef: _,
                            className: X.SX,
                            value: f,
                            onChange: p,
                            error: o,
                            autoComplete: "new-password",
                            maxLength: 72,
                            placeholder: K.intl.string(K.t["yY/PXY"]),
                        }),
                        (0, u.jsx)("div", {
                            className: X.Ot,
                            children: (0, u.jsx)(V.$, {
                                text: K.intl.string(K.t.ezv91b),
                                fullWidth: !0,
                                onClick: function () {
                                    if (!r) {
                                        if (0 === f.length) {
                                            (d(K.intl.string(K.t.R98xD5)), H._.dispatch(L.jej.WAVE_EMPHASIZE));
                                            return;
                                        }
                                        return (
                                            null != m && g(null),
                                            null != o && d(null),
                                            t(""),
                                            a(!0),
                                            W.A.post({
                                                url: L.Rsh.ACCOUNT_REVERT,
                                                body: { token: s, password: f },
                                                trackedActionData: { event: h.NetworkActionNames.ACCOUNT_REVERT },
                                                rejectWithError: !1,
                                            })
                                                .then((e) => {
                                                    let {
                                                        body: { email: n },
                                                    } = e;
                                                    (p(""), t(n), i(Q.SUCCESS));
                                                })
                                                .catch((e) => {
                                                    if (e instanceof Error)
                                                        g(
                                                            K.intl.formatToPlainString(K.t.aTVNes, {
                                                                statusPageURL: L.qF7.STATUS,
                                                            }),
                                                        );
                                                    else {
                                                        let t = new M.A(e);
                                                        t.hasFieldErrors()
                                                            ? d(t.getAnyErrorMessage())
                                                            : g(
                                                                  (function (e) {
                                                                      switch (e) {
                                                                          case L.t02.ACCOUNT_REVERT_INVALID_TOKEN:
                                                                              return K.intl.string(K.t["11zzGR"]);
                                                                          case L.t02.ACCOUNT_REVERT_EMAIL_ALREADY_TAKEN:
                                                                              return K.intl.string(K.t["6qmgaI"]);
                                                                          case L.t02.ACCOUNT_REVERT_ACCOUNT_NOT_FOUND:
                                                                              return K.intl.string(K.t.bChnKs);
                                                                          default:
                                                                              return K.intl.format(K.t.aTVNes, {
                                                                                  statusPageURL: L.qF7.STATUS,
                                                                              });
                                                                      }
                                                                  })(t.code).toString(),
                                                              );
                                                    }
                                                    H._.dispatch(L.jej.WAVE_EMPHASIZE);
                                                })
                                                .finally(() => {
                                                    a(!1);
                                                })
                                        );
                                    }
                                },
                                loading: r,
                                disabled: r,
                            }),
                        }),
                    ],
                }),
                (0, u.jsx)("div", {
                    className: q.UD,
                    children: (0, u.jsx)(V.$, {
                        text: K.intl.string(K.t.rzxnQ8),
                        variant: "secondary",
                        fullWidth: !0,
                        onClick: function () {
                            (p(""), i(Q.START));
                        },
                    }),
                }),
            ],
        })
    );
}
var Y = n(825484),
    $ = n(202501);
function Z(e) {
    let { children: t } = e;
    return (0, u.jsx)("li", {
        className: q.Aw,
        children: (0, u.jsx)(F.E, { variant: "body-sm/medium", color: "text-default", children: t }),
    });
}
function J(e) {
    let { setSlide: t, transitionTo: i } = e;
    return (0, u.jsxs)("div", {
        children: [
            (0, u.jsx)(w._V, { src: n(79418), className: B()(X.SX, X.Ot) }),
            (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t["8UcxI6"]) }),
            (0, u.jsx)(F.E, { variant: "body-md/normal", children: K.intl.string(K.t.O37hMl) }),
            (0, u.jsxs)(w.eB, {
                className: B()(X.SX, X.QX),
                children: [
                    (0, u.jsx)(F.E, { variant: "body-sm/normal" }),
                    (0, u.jsxs)("ul", {
                        className: q.qI,
                        children: [
                            (0, u.jsx)(Z, { children: K.intl.string(K.t.Gj1Zry) }),
                            (0, u.jsx)($.A, {}),
                            (0, u.jsx)(Z, { children: K.intl.string(K.t["8C6t3B"]) }),
                            (0, u.jsx)($.A, {}),
                            (0, u.jsx)(Z, { children: K.intl.string(K.t.mToZMA) }),
                            (0, u.jsx)($.A, {}),
                            (0, u.jsx)(Z, { children: K.intl.string(K.t.TPEvkc) }),
                            (0, u.jsx)($.A, {}),
                            (0, u.jsx)(Z, { children: K.intl.string(K.t.H8Y1Ln) }),
                        ],
                    }),
                ],
            }),
            (0, u.jsxs)(Y.e, {
                direction: "vertical",
                fullWidth: !0,
                className: q.UD,
                children: [
                    (0, u.jsx)(V.$, { text: K.intl.string(K.t.GgCRqR), onClick: () => t(Q.PASSWORD) }),
                    (0, u.jsx)(V.$, {
                        text: K.intl.string(K.t["B/yHcQ"]),
                        variant: "secondary",
                        onClick: () => i(L.BVt.LOGIN, { source: "account_revert" }),
                    }),
                ],
            }),
        ],
    });
}
function ee(e) {
    let { email: t } = e;
    return (0, u.jsxs)("div", {
        children: [
            (0, u.jsx)(w._V, { src: n(79418), className: B()(X.SX, X.Ot) }),
            (0, u.jsx)(w.hE, { children: K.intl.string(K.t.ailkVG) }),
            (0, u.jsx)(w.tK, { children: K.intl.format(K.t["4ZMVCI"], { email: t }) }),
            (0, u.jsx)(F.E, {
                className: B()(X.QB, X.QX),
                variant: "body-md/normal",
                children: K.intl.string(K.t["dpAn+8"]),
            }),
        ],
    });
}
function et(e) {
    let { transitionTo: t, token: n, width: i } = e,
        [l, s] = c.useState(Q.START),
        [r, a] = c.useState(null),
        [o, d] = c.useState(""),
        m = { impression_group: h.ImpressionGroups.ACCOUNT_REVERT_FLOW };
    return (0, u.jsx)("div", {
        style: { margin: "8px" },
        children: (0, u.jsxs)(P.t, {
            activeSlide: l,
            width: i,
            onSlideReady: a,
            children: [
                (0, u.jsx)(P.q, {
                    id: Q.START,
                    impressionProperties: m,
                    impressionName: h.ImpressionNames.ACCOUNT_REVERT_EXPLAINER,
                    children: (0, u.jsx)(J, { setSlide: s, transitionTo: t }),
                }),
                (0, u.jsx)(P.q, {
                    id: Q.PASSWORD,
                    impressionProperties: m,
                    impressionName: h.ImpressionNames.ACCOUNT_REVERT_CHANGE_PASSWORD,
                    children: (0, u.jsx)(z, {
                        setOriginalEmail: d,
                        setSlide: s,
                        transitionTo: t,
                        ready: r === Q.PASSWORD,
                        token: n,
                    }),
                }),
                (0, u.jsx)(P.q, {
                    id: Q.SUCCESS,
                    impressionProperties: m,
                    impressionName: h.ImpressionNames.ACCOUNT_REVERT_SUCCESS,
                    children: (0, u.jsx)(ee, { email: o }),
                }),
            ],
        }),
    });
}
f.Ay.initialize();
class en extends c.PureComponent {
    componentDidMount() {
        (0, G.d0)("account_revert");
    }
    render() {
        let e = this.props.match.params.token ?? "";
        return (0, u.jsx)(w.Ay, {
            style: { padding: 0 },
            children: (0, u.jsx)(et, { width: 464, token: e, ...this.props }),
        });
    }
}
var ei = n(549711);
function el(e) {
    A.h.dispatch({ type: "AUTH_INVITE_UPDATE", invite: e });
}
(n(323874), n(14289), n(35956));
var es = n(115560),
    er = n(611599);
let ea = [window.GLOBAL_ENV.ADS_MANAGER_ENDPOINT].filter(Boolean);
function eo(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : window.location.href,
        n = new URL(e, t);
    return ("127.0.0.1" === n.hostname && (n.hostname = "localhost"), n.href);
}
function eu(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : window.location.href,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ea;
    try {
        let { origin: i } = new URL(eo(e, t));
        return n
            .map((e) => eo(e, t))
            .some((e) => {
                let { origin: t } = new URL(e);
                return i === t;
            });
    } catch (e) {
        return (new er.Vy("Auth").error("Failed to check external redirect", e), !1);
    }
}
var ec = n(123292),
    ed = n(650048),
    eh = n(537975),
    em = n(396681);
f.Ay.initialize();
class eg extends c.PureComponent {
    static defaultProps = { transitionTo: (e) => n.g.location.assign(e) };
    state = { busy: !0, success: !1, guild: null };
    componentDidMount() {
        let e = (0, em.A)(this.props.location),
            t = (0, d.qg)(this.props.location.search);
        (x.Bo.post({
            url: L.Rsh.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS,
            body: { token: e, pixel_uuid: t.hash, guild_id: t.guild_id },
            oldFormErrors: !0,
            rejectWithError: !0,
        }).then(
            (e) => {
                let {
                        body: { guild: t },
                    } = e,
                    n = (0, eh.dangerouslyConstructGuildRecordFromUntypedObject)(t);
                this.setState({ success: !0, busy: !1, guild: n });
            },
            () => this.setState({ success: !1, busy: !1 }),
        ),
            (0, G.d0)("disable_server_highlight_notifications"));
    }
    renderBusy() {
        return (0, u.jsx)(w.Ay, { children: (0, u.jsx)(w.CK, {}) });
    }
    renderSuccess() {
        let { defaultRoute: e, transitionTo: t } = this.props,
            { guild: n } = this.state;
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.Z33eiP) }),
                (0, u.jsx)(w.tK, { children: K.intl.format(K.t.NRWtfC, { guildName: n.name }) }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.fIv16B), fullWidth: !0, onClick: () => t(e) }),
                }),
                (0, u.jsx)("div", {
                    className: X.Ot,
                    children: (0, u.jsx)(ec.Q, {
                        text: K.intl.string(K.t["cGmT/J"]),
                        onClick: () => {
                            t(L.BVt.USER_GUILD_NOTIFICATION_SETTINGS(n.id));
                        },
                    }),
                }),
            ],
        });
    }
    renderError() {
        let { defaultRoute: e, transitionTo: t } = this.props;
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w._V, { src: n(37772), className: X.SX }),
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.ox9hIS) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t["/dcuR5"]) }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.fIv16B), fullWidth: !0, onClick: () => t(e) }),
                }),
            ],
        });
    }
    render() {
        let { busy: e, success: t } = this.state;
        return e ? this.renderBusy() : t ? this.renderSuccess() : this.renderError();
    }
}
let ef = f.Ay.connectStores([ed.A], () => ({ defaultRoute: ed.A.defaultRoute }))(eg);
var ep = n(628284),
    e_ = n(557722),
    eE = n(628387),
    ex = n(148864),
    eA = n(916226);
n(53516);
var ej = n(938442),
    eI = n(204477);
let eN = ["loopback-network", "local-network-access"];
async function ev() {
    if ("u" < typeof navigator || null == navigator.permissions) return "unknown";
    for (let e of eN)
        try {
            return (await navigator.permissions.query({ name: e })).state;
        } catch {}
    return "unknown";
}
var eC = n(343446),
    eS = n(620233),
    ey = n(122906),
    eT = n(121623),
    eb = n(62617),
    eR = n(31008);
function eL(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: l, width: s, height: r, className: a, style: o } = e,
        d = c.useMemo(
            () => (0, eb.H)({ width: s, height: r, intrinsicWidth: 288, intrinsicHeight: 162, style: o }),
            [s, r, o],
        );
    return (0, u.jsx)("img", {
        style: d,
        src: eR.A,
        className: (0, eb.Z)(a),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: l ?? "img",
    });
}
eL.asset = { kind: "illustration", width: 288, height: 162 };
var eO = n(154672),
    ek = n(331322),
    eD = n(289873),
    ew = n(534514),
    eG = n(47084);
function eP(e) {
    let { title: t, subtitle: n, buttonText: i, image: l, onButtonClick: s, loading: r } = e;
    return (0, u.jsx)(w.Ay, {
        className: eG.kL,
        children: (0, u.jsxs)(ek.B, {
            align: "center",
            justify: "center",
            gap: 24,
            children: [
                (0, u.jsxs)(ek.B, {
                    gap: 8,
                    align: "center",
                    children: [
                        (0, u.jsxs)(ek.B, {
                            gap: 24,
                            align: "center",
                            children: [
                                null != l &&
                                    (0, u.jsx)(ek.B, {
                                        align: "center",
                                        justify: "center",
                                        className: eG.Sl,
                                        children: l,
                                    }),
                                r && (0, u.jsx)(eD.y, { type: eD.y.Type.SPINNING_CIRCLE }),
                                (0, u.jsx)(ew.D, { variant: "heading-xl/semibold", color: "text-strong", children: t }),
                            ],
                        }),
                        null != n &&
                            "" !== n &&
                            (0, u.jsx)(F.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                className: eG.VA,
                                children: n,
                            }),
                    ],
                }),
                !r && (0, u.jsx)(V.$, { onClick: s, text: i, variant: "overlay-primary" }),
            ],
        }),
    });
}
var eU = n(976860);
let eB = !1,
    eF = null,
    eV = null;
class eM extends f.Ay.Store {
    static displayName = "HubEmailVerificationStore";
    getState() {
        return { verifySuccess: eB, verifyErrors: eF, redirectGuildId: eV };
    }
}
let eH = new eM(A.h, {
    HUB_VERIFY_EMAIL_SUCCESS: function (e) {
        let { guildId: t } = e;
        ((eB = !0), (eF = null), (eV = t));
    },
    HUB_VERIFY_EMAIL_FAILURE: function (e) {
        let { errors: t } = e;
        ((eB = !1), (eF = t));
    },
});
var eW = n(284009),
    eQ = n.n(eW),
    eK = n(481613),
    eq = n.n(eK),
    eX = n(400253),
    ez = n(869733),
    eY = n(80703),
    e$ = n(46653),
    eZ = n(877062);
f.Ay.initialize();
var eJ = n(21599),
    e0 = n(534798),
    e1 = n(717421),
    e2 = n(646514),
    e3 = n(993077),
    e8 = n(235986),
    e7 = n(408738);
function e4(e) {
    let { text: t, buttonCta: i, onClick: l } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(w._V, { src: n(431979) }),
            (0, u.jsx)(w.hE, { className: B()(X.QX, X.QB, ej.tR), children: K.intl.string(K.t.eL5z0i) }),
            (0, u.jsx)(w.tK, { className: X.C2, children: K.intl.string(K.t.poAv63) }),
            (0, u.jsxs)(e3.Z, {
                className: e7.Nr,
                type: e3.Z.Types.CUSTOM,
                children: [
                    (0, u.jsx)("img", { alt: "", className: e7.q8, src: n(133531) }),
                    (0, u.jsx)("img", { alt: "", className: e7.dw, src: n(610925) }),
                    (0, u.jsxs)(e8.A, {
                        className: e7.p_,
                        direction: e8.A.Direction.VERTICAL,
                        align: e8.A.Align.STRETCH,
                        grow: 0,
                        children: [
                            (0, u.jsx)(F.E, {
                                tag: "strong",
                                className: e7.p8,
                                variant: "body-md/normal",
                                style: { color: e2.A.unsafe_rawColors.PRIMARY_300.css },
                                children: t,
                            }),
                            (0, u.jsx)("div", {
                                className: e7.x6,
                                children: (0, u.jsx)(V.$, { text: i, fullWidth: !0, onClick: l }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function e6(e) {
    let { text: t, buttonCta: n, theme: i = L.NJ8.DARK, onClick: l } = e;
    return (0, u.jsx)(w.Ay, { theme: i, children: (0, u.jsx)(e4, { text: t, buttonCta: n, onClick: l }) });
}
var e5 = n(765671),
    e9 = n(71393),
    te = n(299091),
    tt = n(486020),
    tn = n(403362),
    ti = n(294630),
    tl = n(778712),
    ts = n(47167),
    tr = n(769015),
    ta = n(714991),
    to = n(427262),
    tu = n(330936),
    tc = n(622625);
function td(e) {
    let t = { onlineCount: e.approximate_presence_count ?? 0, memberCount: e.approximate_member_count ?? 0 };
    return 0 === t.memberCount ? null : t;
}
function th(e) {
    return e.target_type === ti.y.STREAM && null != e.target_user;
}
function tm(e) {
    return e.channel?.type === L.rbe.GROUP_DM;
}
function tg(e) {
    return null == e.channel && null == e.guild && null != e.inviter;
}
function tf(e) {
    return e.state === L.elq.ACCEPTED;
}
function tp(e) {
    let { guild_scheduled_event: t } = e;
    return null != t;
}
function t_(e) {
    let t;
    return !tp(e) && (!!tg(e) || (null != e.inviter && !tf(e) && ((t = td(e)), !((t?.memberCount ?? 0) > 100))));
}
function tE(e) {
    let { guild: t, user: n, application: i } = e;
    return null != i
        ? (0, u.jsx)(tr.A, { className: tc.Z2, game: i, size: tc.q6 })
        : null != n
          ? (0, u.jsx)(w.eu, { src: n.getAvatarURL(void 0, 100), size: tl._3.DEPRECATED_SIZE_100, className: tc.my })
          : null != t
            ? (0, u.jsx)(w.$v, { guild: t, size: w.$v.Sizes.LARGER, className: tc.$f, animate: !0 })
            : null;
}
function tx(e) {
    let { invite: t, textClassName: n, className: i } = e,
        l = td(t);
    return null == l || t_(t) || t?.guild?.id === tu.TA
        ? null
        : (0, u.jsx)(w.R1, {
              className: B()(tc.He, i),
              online: l.onlineCount,
              total: l.memberCount,
              textClassName: n,
              flat: !0,
          });
}
function tA(e) {
    let { invite: t, showBigUserIcon: n } = e,
        i = c.useMemo(
            () =>
                n
                    ? null
                    : th(t) && null != t.target_user
                      ? tt.Ay.getUserAvatarURL(t.target_user)
                      : t_(t) && null != t.inviter
                        ? tt.Ay.getUserAvatarURL(t.inviter)
                        : null,
            [t, n],
        ),
        l = K.intl.string(K.t["3rE1P8"]);
    return (
        tm(t)
            ? (l =
                  t.channel?.name != null && t.inviter?.username != null
                      ? K.intl.format(K.t.Lu4h18, { username: t.inviter.username })
                      : K.intl.string(K.t.OsdY8B))
            : th(t) && null != t.target_user
              ? (l = K.intl.formatToPlainString(K.t.x2L32Q, { username: t.target_user.username }))
              : tf(t)
                ? (l = K.intl.string(K.t["FDsl+J"]))
                : t_(t) &&
                  null != t.inviter &&
                  (l = K.intl.format(K.t.spU2mI, { username: to.Ay.getFormattedName(t.inviter) })),
        (0, u.jsxs)("div", {
            className: tc.JB,
            children: [
                null != i &&
                    (0, u.jsx)("div", {
                        className: tc._t,
                        children: (0, u.jsx)(w.eu, { src: i, size: tl._3.SIZE_24 }),
                    }),
                (0, u.jsx)(w.tK, { className: tc.__invalid_inviteJoinSubTitle, children: l }),
            ],
        })
    );
}
function tj(e) {
    let t,
        n,
        i,
        { user: l, guild: s, channel: r, application: a, showBigUserIcon: o } = e,
        c = (0, ts.Ay)(r);
    if (null != s)
        (o && null == a && (t = (0, u.jsx)(w.$v, { guild: s, size: w.$v.Sizes.SMALL })),
            (n = s.name),
            null != a &&
                ((n = a.name),
                (i = (0, u.jsxs)("div", {
                    className: tc.JB,
                    children: [
                        (0, u.jsx)(w.tK, { className: tc.R9, children: K.intl.string(K.t["3gg9fF"]) }),
                        (0, u.jsxs)("div", {
                            className: tc.bo,
                            children: [
                                (0, u.jsx)(w.$v, { guild: s, size: w.$v.Sizes.SMALL }),
                                (0, u.jsx)(ew.D, {
                                    color: "text-strong",
                                    variant: "heading-xl/semibold",
                                    children: s.name,
                                }),
                            ],
                        }),
                    ],
                }))));
    else if (null != r) {
        if (null == l) throw Error("no inviter in group DM invite");
        let e = to.Ay.getFormattedName(l);
        null != c && "" !== c
            ? ((n = c), null != r.icon && (t = (0, u.jsx)(w.F4, { channel: r, size: tl._3.SIZE_32 })))
            : (n = e);
    } else if (null != l) {
        let e = to.Ay.getFormattedName(l);
        ((n = K.intl.formatToPlainString(K.t["4aF92R"], { username: e })),
            (i = (0, u.jsx)(w.tK, { className: tc.b$, children: K.intl.format(K.t.Quj7HX, { username: e }) })));
    }
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)(w.hE, {
                className: tc.DD,
                children: [
                    null != s ? (0, u.jsx)(ta.A, { guild: s, className: tc.n2, tooltipPosition: "left" }) : null,
                    t,
                    n,
                ],
            }),
            i,
        ],
    });
}
var tI = n(327891),
    tN = n(95701),
    tv = n(619019),
    tC = n(945810),
    tS = n(172799);
let ty = (0, tC.mj)({
    name: "2026-09-silp-cta-copy-tests",
    kind: "user",
    defaultConfig: { variant: null },
    variations: { 1: { variant: "clarity" }, 2: { variant: "clarity_softer" }, 3: { variant: "low_commitment" } },
});
function tT(e) {
    return null != e && null != e.guild && (null == e.type || e.type === tS.Xd.GUILD);
}
function tb(e) {
    return ty.useConfig({ location: e }).variant;
}
function tR(e) {
    switch (e) {
        case "clarity":
            return K.intl.string(K.t.OqHiIt);
        case "clarity_softer":
            return K.intl.string(K.t["1RFJ5Q"]);
        case "low_commitment":
            return K.intl.string(K.t.JMWqry);
        default:
            return K.intl.string(K.t.ohMvm1);
    }
}
var tL = n(682163),
    tO = n(557582),
    tk = n(167630),
    tD = n(424547);
function tw(e) {
    let { guildScheduledEvent: t, channel: n, onAcceptInvite: i, isSubmitting: l } = e;
    return (0, u.jsxs)("div", {
        className: tD.s4,
        children: [
            (0, u.jsx)(tO.Ay, {
                name: t.name,
                description: t.description ?? void 0,
                headerVariant: "heading-sm/medium",
                descriptionClassName: tD.__invalid_channelDescription,
                guildId: t.guild_id,
                guildEvent: t,
                eventPreview: t,
            }),
            null != n &&
                (0, u.jsx)("div", {
                    className: tD.yW,
                    children: (0, u.jsx)(tk.A, { guildScheduledEvent: t, channel: n }),
                }),
            (0, u.jsx)("div", {
                className: tD.xG,
                children: (0, u.jsx)(V.$, {
                    variant: "active",
                    size: "md",
                    text: K.intl.string(K.t.riu2R5),
                    onClick: i,
                    loading: l,
                    fullWidth: !0,
                }),
            }),
        ],
    });
}
function tG(e) {
    let { invite: t } = e,
        n = null != t.guild ? (0, eh.DY)(t.guild) : null;
    if (null == n) return null;
    let i = n.description ?? "";
    return (0, u.jsxs)("div", {
        className: tD.kQ,
        children: [
            (0, u.jsx)(ew.D, { className: tD.s7, variant: "body-sm/medium", children: K.intl.string(K.t.Eabu1z) }),
            (0, u.jsxs)("div", {
                className: tD.bo,
                children: [
                    (0, u.jsx)(tL.Ay, { guild: n, active: !0, size: tL.Ay.Sizes.MEDIUM }),
                    (0, u.jsxs)("div", {
                        className: tD.bW,
                        children: [
                            (0, u.jsxs)(F.E, {
                                className: tD.J5,
                                color: "text-strong",
                                variant: "body-sm/medium",
                                tag: "span",
                                children: [
                                    n.name,
                                    (0, u.jsx)(ta.A, { guild: n, className: tD.n2, tooltipPosition: "left" }),
                                ],
                            }),
                            (0, u.jsx)(tx, { invite: t, textClassName: tD.kS, className: tD.pe }),
                        ],
                    }),
                ],
            }),
            i.length > 0 &&
                (0, u.jsx)("details", {
                    className: tD.x_,
                    children: (0, u.jsx)(F.E, { color: "text-default", variant: "body-sm/normal", children: i }),
                }),
        ],
    });
}
function tP(e) {
    let { invite: t, channel: n, isSubmitting: i, onAcceptInvite: l } = e,
        { guild_scheduled_event: s } = t;
    return null != s
        ? (0, u.jsx)(tw, { guildScheduledEvent: s, channel: n, isSubmitting: i, onAcceptInvite: l })
        : null;
}
var tU = n(578564);
function tB(e) {
    let { text: t, onClick: n, loading: i } = e;
    return (0, u.jsx)(V.$, { variant: "primary", size: "md", text: t, onClick: n, loading: i, fullWidth: !0 });
}
function tF(e) {
    let t = tb("InviteAcceptMobile");
    return (0, u.jsx)(tB, { ...e, text: tR(t) });
}
function tV(e) {
    let { invite: t, onAcceptInvite: n, disableUser: i = !1 } = e;
    if (null == t) return null;
    let l = null != t.guild ? (0, eh.DY)(t.guild) : null,
        s = null != t.channel ? (0, tN.OY)(t.channel) : null,
        r = null != t.target_application ? new tI.Ay(t.target_application) : null,
        a = i || null == t.inviter ? null : new tv.A(t.inviter),
        o =
            !(
                (null != t.approximate_member_count && t.approximate_member_count > 100) ||
                (null != l && l.features.has(L.GuildFeatures.COMMUNITY))
            ) &&
            null != a &&
            tm(t),
        c = (function (e) {
            let { state: t } = e;
            switch (t) {
                case L.elq.ACCEPTING:
                case L.elq.APP_OPENING:
                    return !0;
                default:
                    return !1;
            }
        })(t),
        d = { invite: t, user: a, guild: l, channel: s, application: r };
    return tp(t)
        ? (0, u.jsx)(tP, { invite: t, channel: s, isSubmitting: c, onAcceptInvite: n })
        : (0, u.jsxs)("div", {
              className: tU.kL,
              children: [
                  (0, u.jsx)(tE, { application: r, guild: l, user: o || tg(t) ? a : null }),
                  tg(t) ? null : (0, u.jsx)(tA, { ...d, showBigUserIcon: o }),
                  (0, u.jsx)(tj, { ...d, showBigUserIcon: o }),
                  (0, u.jsx)(tx, { ...d }),
                  (0, u.jsx)("div", {
                      className: tU.xG,
                      children: tT(t)
                          ? (0, u.jsx)(tF, { onClick: n, loading: c })
                          : (0, u.jsx)(tB, { text: tR(null), onClick: n, loading: c }),
                  }),
              ],
          });
}
var tM = n(821609),
    tH = n(241524),
    tW = n(573435),
    tQ = n(260509),
    tK = n(370953);
function tq(e) {
    let { guild: t, outline: n } = e,
        i = (0, tH.A)("(max-width: 600px), (max-height: 600px)") ? tL.DN.LARGER : tL.DN.XLARGE,
        l = tL.iu[i],
        s = tL.s[i],
        r = c.useMemo(() => tt.Ay.getGuildIconURL({ id: t.id, icon: t.icon, size: l }), [t.icon, t.id, l]),
        a = (0, tQ.Rb)(t),
        o =
            null != r
                ? (0, u.jsx)("img", { src: r, alt: "", className: tK.OV })
                : (0, u.jsx)("div", {
                      className: tK.ef,
                      style: { fontSize: s[a.length] ?? s[s.length - 1] },
                      children: a,
                  });
    return n
        ? (0, u.jsx)("div", {
              className: B()(tK._C, tK.AY),
              children: (0, u.jsx)(tW.Ay, {
                  mask: tW.Ay.Masks.SQUIRCLE,
                  width: l + 8,
                  height: l + 8,
                  children: (0, u.jsx)("div", {
                      className: tK.$d,
                      children: (0, u.jsx)(tW.Ay, { mask: tW.Ay.Masks.SQUIRCLE, width: l, height: l, children: o }),
                  }),
              }),
          })
        : (0, u.jsx)("div", {
              className: tK._C,
              children: (0, u.jsx)(tW.Ay, { mask: tW.Ay.Masks.SQUIRCLE, width: l, height: l, children: o }),
          });
}
var tX = n(927813);
let tz = /\.$/;
function tY(e) {
    return Array.isArray(e)
        ? e
              .map((e) => e.replace(tz, ""))
              .join(". ")
              .trim()
        : e;
}
function t$(e) {
    let [t, n] = c.useState(() => null != e && !e),
        [i, l] = c.useState(e);
    return (null == i && null != e ? (l(e), n(!e)) : i !== e && l(e), [t, n]);
}
function tZ() {
    let [e, t] = c.useState(!1),
        n = c.useRef(null);
    return (
        c.useEffect(
            () => () => {
                null != n.current && clearTimeout(n.current);
            },
            [],
        ),
        [
            e,
            c.useCallback((e) => {
                (null != n.current && clearTimeout(n.current),
                    t(!0),
                    (n.current = setTimeout(() => {
                        (t(!1), (n.current = null));
                    }, e * tX.A.Millis.SECOND)));
            }, []),
        ]
    );
}
var tJ = n(153488),
    t0 = n(4274),
    t1 = n(95477),
    t2 = n(866665),
    t3 = n(627784),
    t8 = n(934337),
    t7 = n(15552),
    t4 = n(536637),
    t6 = n.n(t4),
    t5 = n(955437),
    t9 = n(295562),
    ne = n(831167);
n(861807);
var nt = n(569717),
    nn = n(204925);
function ni(e) {
    let {
        email: t,
        phoneToken: n,
        username: i,
        globalName: l,
        consent: s,
        password: r,
        guildTemplateCode: a,
        birthday: o,
        invite: u = null,
        giftCodeSKUId: c = null,
        promoEmailConsent: d = null,
        usedUsernameSuggestion: m = null,
    } = e;
    if ((A.h.dispatch({ type: "REGISTER" }), null != o)) {
        let e;
        ((0, nt.A)(o, L.JJy.REGISTER),
            b.default.track(L.HAw.AGE_GATE_ACTION, { source: nn.w_.REGISTER, action: nn.AM.AGE_GATE_SUBMITTED }),
            (e = t6()().diff(o, "years")) < 13 ||
                b.default.track(L.HAw.USER_AGE_SUBMITTED, {
                    age_bucket: e >= 13 && e <= 17 ? "13-17" : e >= 18 && e <= 22 ? "18-22" : "23+",
                }));
    }
    return W.A.post({
        url: L.Rsh.REGISTER,
        body: {
            fingerprint: e$.default.getFingerprint(),
            email: t,
            username: i,
            global_name: l,
            password: r,
            invite: u,
            consent: s,
            phone_token: n,
            date_of_birth: null != o ? (0, ne.A)(o) : void 0,
            gift_code_sku_id: c,
            guild_template_code: a,
            promotional_email_opt_in: d?.checked,
        },
        trackedActionData: {
            event: h.NetworkActionNames.USER_REGISTER,
            properties: {
                invite_code: u,
                used_username_suggestion: m,
                promotional_email_opt_in: d?.checked,
                promotional_email_pre_checked: d?.preChecked,
                was_unique_username: !0,
            },
        },
        rejectWithError: !1,
    }).then(
        (e) => (
            A.h.dispatch({ type: "REGISTER_SUCCESS", token: e.body.token }),
            A.h.dispatch({
                type: "GUARDIAN_CONNECT_REQUIRED",
                shouldShowGuardianConnect: !0 === e.body.show_guardian_connect,
            }),
            b.default.track(L.HAw.AGE_GATE_ACTION, { source: nn.w_.REGISTER, action: nn.AM.AGE_GATE_SUCCESS }),
            e.body
        ),
        (e) => {
            if (e instanceof t9.CaptchaCancelError) throw e;
            let t = new M.A(e);
            throw (
                null != t.getFieldErrors("date_of_birth") && t5.Xv(nn.w_.REGISTER),
                b.default.track(L.HAw.REGISTER_SUBMIT_ERRORED, {
                    is_unique_username_registration: !0,
                    email_error_reason: t.getFirstFieldErrorMessage("email"),
                    phone_error_reason: t.getFirstFieldErrorMessage("phone_token"),
                    password_error_reason: t.getFirstFieldErrorMessage("password"),
                    username_error_reason: t.getFirstFieldErrorMessage("username"),
                    global_name_error_reason: t.getFirstFieldErrorMessage("global_name"),
                    date_of_birth_error_reason: t.getFirstFieldErrorMessage("date_of_birth"),
                    promotional_email_opt_in_error_reason: t.getFirstFieldErrorMessage("promotional_email_opt_in"),
                    fingerprint_error_reason: t.getFirstFieldErrorMessage("fingerprint"),
                    invite_error_reason: t.getFirstFieldErrorMessage("invite"),
                    gift_code_sku_id_error_reason: t.getFirstFieldErrorMessage("gift_code_sku_id"),
                    guild_template_code_error_reason: t.getFirstFieldErrorMessage("guild_template_code"),
                    consent_error_reason: t.getFirstFieldErrorMessage("consent"),
                    generic_error_reason: t.getAnyErrorMessage(),
                }),
                t
            );
        },
    );
}
var nl = n(568385),
    ns = n(975639);
function nr(e) {
    let { consent: t, consentRequired: n, onConsentChange: i } = e;
    return n
        ? (0, u.jsx)("div", {
              className: ns.IQ,
              children: (0, u.jsx)(nl.J, {
                  label: K.intl.format(K.t.qMDAP0, { termsURL: L.X7G.TERMS, privacyURL: L.X7G.PRIVACY }),
                  checked: t,
                  onChange: i,
                  labelType: "secondary",
              }),
          })
        : (0, u.jsx)(F.E, {
              variant: "body-sm/normal",
              color: "text-subtle",
              className: B()(X.Ot, ns.E2),
              children: K.intl.format(K.t["KI+BSb"], { termsURL: L.X7G.TERMS, privacyURL: L.X7G.PRIVACY }),
          });
}
let na = (0, tC.mj)({
    kind: "installation",
    name: "2026-09-registration-email-opt-in-copy",
    defaultConfig: { trackingCopy: !1 },
    variations: { 1: { trackingCopy: !0 } },
});
function no() {
    let { required: e, checked: t } = (0, t8.mZ)(),
        n = (function (e, t) {
            let { trackingCopy: n } = na.useConfig({ location: t });
            return K.intl.string(n ? K.t.LSoXK5 : e);
        })(K.t["0p3R0+"], "REGISTER_PROMO_EMAIL_CHECKBOX_WEB");
    return e
        ? (0, u.jsx)("div", {
              className: X.Ot,
              children: (0, u.jsx)(nl.J, { label: n, checked: t, onChange: t8.Bw, labelType: "secondary" }),
          })
        : null;
}
var nu = n(942614),
    nc = n(771016),
    nd = n(890251);
function nh(e) {
    let {
            invite: t,
            username: n,
            parsedDateOfBirth: i,
            email: l,
            password: s,
            consent: r,
            consentRequired: a,
            apiErrors: o,
            onEmailChange: d,
            onPasswordChange: h,
            onConsentChange: m,
            onApiErrors: g,
            onOpenApp: f,
            onRegister: p,
        } = e,
        [_, E] = c.useState(!1),
        [x, A] = tZ(),
        j = null != a && r,
        I = c.useRef(null),
        N = c.useRef(null);
    function v(e) {
        b.default.track(L.HAw.REGISTER_INPUT_FOCUS, { field: e });
    }
    function C(e) {
        b.default.track(L.HAw.REGISTER_INPUT_BLUR, { field: e });
    }
    c.useEffect(() => {
        I.current?.focus();
    }, []);
    let S = l.length > 0 && s.length > 0,
        y = c.useCallback(async () => {
            let e = t8.mZ.getState();
            (E(!0), g({}));
            try {
                let a = await ni({
                    email: l,
                    username: n,
                    consent: r,
                    password: s,
                    invite: t.code,
                    birthday: i,
                    promoEmailConsent: e.required ? e : null,
                });
                (a?.invite_join_deferred_code != null && (0, nu.C)(nc.zY.INVITE_UNCLAIMED),
                    p(a?.invite_join_deferred_code));
            } catch (t) {
                if ((E(!1), !(t instanceof t3.LG))) return;
                let e = (0, t7.W)(t);
                (g(e),
                    null != e.email || null != e.phone ? I.current?.focus() : null != e.password && N.current?.focus(),
                    "number" == typeof e.retry_after && A(e.retry_after));
            }
        }, [t, l, n, s, i, r, g, p, A]),
        T = c.useCallback(
            (e) => {
                (e.preventDefault(), null != a && S && y());
            },
            [a, S, y],
        ),
        { message: R } = o;
    return (0, u.jsxs)("form", {
        onSubmit: T,
        children: [
            (0, u.jsx)("div", {
                className: X.SX,
                children: (0, u.jsx)(t1.k, {
                    label: K.intl.string(K.t.dI4d4S),
                    name: "email",
                    value: l,
                    onChange: d,
                    error: tY(o.email),
                    type: "email",
                    autoComplete: "username",
                    inputRef: I,
                    onFocus: () => v("email"),
                    onBlur: () => C("email"),
                }),
            }),
            (0, u.jsx)(t1.k, {
                label: K.intl.string(K.t["CIGa+7"]),
                name: "password",
                value: s,
                onChange: h,
                error: tY(o.password),
                type: "password",
                revealable: !0,
                autoComplete: "new-password",
                inputRef: N,
                onFocus: () => v("password"),
                onBlur: () => C("password"),
            }),
            (0, u.jsx)(no, {}),
            (0, u.jsx)(nr, { consent: r, consentRequired: a, onConsentChange: m }),
            (0, u.jsx)(t2.m, {
                text: !r && a ? K.intl.string(K.t.AY4IVA) : null,
                children: (0, u.jsx)("div", {
                    className: X.QX,
                    children: (0, u.jsx)(V.$, {
                        text: K.intl.string(K.t["825cFy"]),
                        variant: "primary",
                        fullWidth: !0,
                        type: "submit",
                        loading: _,
                        disabled: !j || x || !S,
                    }),
                }),
            }),
            "string" == typeof R ? (0, u.jsx)(w.ME, { className: B()(X.QX, ns.gJ), children: R }) : null,
            (0, u.jsx)("div", {
                className: nd.o3,
                children: (0, u.jsx)(ec.Q, {
                    text: K.intl.string(K.t.renMUD),
                    textVariant: "body-sm/normal",
                    onClick: f,
                }),
            }),
        ],
    });
}
function nm(e) {
    let { guild: t } = e,
        n =
            tt.Ay.getGuildBannerURL(t) ??
            (null != t.splash ? tt.Ay.getGuildSplashURL({ id: t.id, splash: t.splash, size: 640 }) : null);
    return (0, u.jsx)("div", { className: nd.ZK, style: null != n ? { backgroundImage: `url(${n})` } : void 0 });
}
function ng(e) {
    let { invite: t, kicker: n } = e,
        i = null != t.guild ? (0, eh.DY)(t.guild) : null;
    return null == i
        ? null
        : (0, u.jsxs)("header", {
              children: [
                  (0, u.jsx)(nm, { guild: i }),
                  (0, u.jsxs)("div", {
                      className: nd.lu,
                      children: [
                          (0, u.jsx)("div", { className: nd.LJ, children: (0, u.jsx)(tq, { guild: i, outline: !0 }) }),
                          (0, u.jsx)(F.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              children: n ?? K.intl.string(K.t["3rE1P8"]),
                          }),
                          (0, u.jsxs)("div", {
                              className: nd.G1,
                              children: [
                                  (0, u.jsx)(ew.D, {
                                      variant: "heading-lg/semibold",
                                      color: "text-strong",
                                      className: nd.qd,
                                      children: i.name,
                                  }),
                                  (0, u.jsx)(ta.A, { guild: i, tooltipPosition: "left" }),
                              ],
                          }),
                          (0, u.jsx)(tx, { invite: t }),
                      ],
                  }),
                  (0, u.jsx)("div", { className: nd.yF }),
              ],
          });
}
var nf = n(201505);
n(801541);
var np = n(889137),
    n_ = n(546727),
    nE = n(576326),
    nx = n(643580);
let nA = window.ResizeObserver ?? nx.t;
function nj(e) {
    let { show: t, children: n, top: i = 0, bottom: l = 0 } = e,
        { ref: s, height: r } = (function () {
            let e = c.useRef(null),
                [t, n] = c.useState(0),
                i = c.useMemo(
                    () =>
                        new nA((e) => {
                            let [t] = e;
                            return n(t.contentRect.height);
                        }),
                    [],
                );
            return (
                c.useLayoutEffect(() => (null != e.current && i.observe(e.current), () => i.disconnect()), [i]),
                { ref: e, height: t }
            );
        })(),
        a = (0, e1.z)({
            from: { height: 0, paddingBottom: "0px", marginTop: "0px" },
            to: { height: t ? r : 0, paddingBottom: t ? `${l}px` : "0px", marginTop: t ? `${i}px` : "0px" },
            config: { tension: 170, friction: 26 },
        }),
        o = (0, e1.z)({
            from: { opacity: 0 },
            to: { opacity: +!!t },
            config: {
                duration: 200,
                easing: t
                    ? function (e) {
                          return e ** 4;
                      }
                    : function (e) {
                          return e * (2 - e);
                      },
            },
        });
    return (0, u.jsx)(e0.animated.div, {
        style: { overflow: "hidden", height: a.height, paddingBottom: a.paddingBottom, marginTop: a.marginTop },
        children: (0, u.jsx)(e0.animated.div, { style: { opacity: o.opacity }, ref: s, children: n }),
    });
}
function nI(e) {
    let t,
        { username: n, suggestion: i, globalName: l, isUsernameFocused: s, onClickSuggestion: r } = e,
        a = (0, nE.i)(n, !0, !0),
        o = n.length > 0;
    return (
        (t = o
            ? (0, np.YW)(a)
                  .with({ type: n_.q.ERROR, message: np.P.select() }, (e) =>
                      (0, u.jsx)(F.E, { className: ns.vU, variant: "body-sm/normal", children: e }),
                  )
                  .with({ type: n_.q.AVAILABLE, message: np.P.select() }, (e) =>
                      (0, u.jsx)(F.E, { className: ns.vq, variant: "body-sm/normal", children: e }),
                  )
                  .otherwise(() =>
                      (0, u.jsx)(F.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          children: K.intl.string(K.t.z7c4bP),
                      }),
                  )
            : null != i && i.length > 0 && l.length > 0
              ? (0, u.jsx)(F.E, {
                    variant: "body-sm/normal",
                    color: "text-default",
                    children: K.intl.format(K.t.nDGqqq, { suggestion: i, nameOnClick: r }),
                })
              : (0, u.jsx)(F.E, {
                    variant: "body-sm/normal",
                    color: "text-default",
                    children: K.intl.string(K.t.z7c4bP),
                })),
        (0, u.jsx)(nj, { show: (o && a?.type === n_.q.ERROR) || s, top: -12, bottom: 20, children: t })
    );
}
function nN(e) {
    let {
            username: t,
            parsedDateOfBirth: n,
            apiErrors: i,
            onUsernameChange: l,
            onDateOfBirthChange: s,
            onNext: r,
            onOpenApp: a,
        } = e,
        [o, d] = c.useState(!1),
        h = c.useRef(null);
    function m(e) {
        b.default.track(L.HAw.REGISTER_INPUT_FOCUS, { field: e });
    }
    function g(e) {
        b.default.track(L.HAw.REGISTER_INPUT_BLUR, { field: e });
    }
    c.useEffect(() => {
        null != i.username && h.current?.focus();
    }, []);
    let f = t.length > 0 && null != n;
    return (0, u.jsxs)("form", {
        onSubmit: function (e) {
            (e.preventDefault(), f && r());
        },
        children: [
            (0, u.jsxs)("div", {
                onBlur: () => d(!1),
                onFocus: () => d(!0),
                tabIndex: -1,
                children: [
                    (0, u.jsx)("div", {
                        className: X.SX,
                        children: (0, u.jsx)(t1.k, {
                            label: K.intl.string(K.t.TWzdWj),
                            name: "username",
                            value: t,
                            onChange: (e) => l(e.toLocaleLowerCase()),
                            error: tY(i.username),
                            autoComplete: "off",
                            inputRef: h,
                            onFocus: () => m("username"),
                            onBlur: () => g("username"),
                        }),
                    }),
                    (0, u.jsx)(nI, {
                        username: t,
                        suggestion: null,
                        globalName: "",
                        isUsernameFocused: o,
                        onClickSuggestion: () => {},
                    }),
                ],
            }),
            (0, u.jsx)(nf.A, {
                label: K.intl.string(K.t.rhBeKe),
                name: "date_of_birth",
                onChange: s,
                error: tY(i.date_of_birth),
                value: n,
                onFocus: m,
                onBlur: g,
            }),
            (0, u.jsx)("div", {
                className: X.QX,
                children: (0, u.jsx)(V.$, {
                    text: K.intl.string(K.t.PDTjLN),
                    variant: "primary",
                    fullWidth: !0,
                    type: "submit",
                    disabled: !f,
                }),
            }),
            (0, u.jsx)("div", {
                className: nd.o3,
                children: (0, u.jsx)(ec.Q, {
                    text: K.intl.string(K.t.renMUD),
                    textVariant: "body-sm/normal",
                    onClick: a,
                }),
            }),
        ],
    });
}
function nv(e) {
    let { invite: t, onOpenApp: n, deferredJoinErrorCode: i } = e,
        l = null != t.guild ? (0, eh.DY)(t.guild) : null;
    if (null == l) return null;
    let s = null != i ? (0, t0.g3)(i) : null;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            null != l ? (0, u.jsx)(nm, { guild: l }) : null,
            (0, u.jsxs)("div", {
                className: nd.zY,
                children: [
                    (0, u.jsxs)("div", {
                        className: nd.rL,
                        children: [
                            (0, u.jsx)(tq, { guild: l }),
                            (0, u.jsx)(ew.D, {
                                variant: "heading-lg/semibold",
                                color: "text-strong",
                                className: nd.Rw,
                                children: s?.title ?? K.intl.format(K.t["33M5bg"], { guildName: l?.name ?? "" }),
                            }),
                            (0, u.jsx)(F.E, {
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                className: nd.Ap,
                                children: s?.description ?? K.intl.string(K.t["7N4JkE"]),
                            }),
                            (0, u.jsx)("div", {
                                className: nd.S7,
                                children: (0, u.jsx)(V.$, {
                                    variant: "primary",
                                    size: "md",
                                    text: K.intl.string(K.t["n+VrqG"]),
                                    onClick: n,
                                }),
                            }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: nd.NG,
                        children: (0, u.jsx)("img", {
                            alt: "",
                            src: "https://cdn.discordapp.com/assets/content/55b848b6c57bf51009a1bdaa4465a9e8d79026b8b92889b0ea90a00475f19257.webp",
                        }),
                    }),
                ],
            }),
        ],
    });
}
function nC(e) {
    let { invite: t, onOpenApp: n, onOpenAppAfterRegistration: i } = e,
        [l, s] = c.useState(0),
        [r, a] = c.useState(""),
        [o, d] = c.useState(null),
        [h, m] = c.useState(""),
        [g, _] = c.useState(""),
        [E, x] = c.useState({}),
        A = (0, f.bG)([tJ.A], () => tJ.A.getAuthenticationConsentRequired()),
        [j, I] = t$(A),
        [N, v] = c.useState(!1),
        [C, S] = c.useState(null),
        y = c.useRef(null);
    function T(e) {
        (s(e), y.current?.scrollTo(0, 0));
    }
    function b(e) {
        (x(e), (null != e.username || null != e.date_of_birth) && T(0));
    }
    function R(e) {
        x((t) => {
            if (null == t[e]) return t;
            let n = { ...t };
            return (delete n[e], n);
        });
    }
    function O(e) {
        (a(e), R("username"));
    }
    function k(e) {
        let t = e === o || (null != e && null != o && e.isSame(o, "day"));
        (d(e), t || R("date_of_birth"));
    }
    function D(e) {
        (m(e), R("email"));
    }
    function w(e) {
        (_(e), R("password"));
    }
    return (
        c.useEffect(() => {
            p.A.getLocationMetadata();
        }, []),
        (0, u.jsx)(tM.N, {
            theme: L.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) =>
                (0, u.jsx)("div", {
                    ref: y,
                    "data-theme": L.NJ8.DARK,
                    className: B()(nd.MY, e),
                    children: N
                        ? (0, u.jsx)(nv, { invite: t, onOpenApp: i, deferredJoinErrorCode: C })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(ng, { invite: t, kicker: 1 === l ? K.intl.string(K.t.dzGILG) : void 0 }),
                                  (0, u.jsx)("div", {
                                      className: nd.rf,
                                      children:
                                          0 === l
                                              ? (0, u.jsx)(nN, {
                                                    username: r,
                                                    parsedDateOfBirth: o,
                                                    apiErrors: E,
                                                    onUsernameChange: O,
                                                    onDateOfBirthChange: k,
                                                    onNext: () => T(1),
                                                    onOpenApp: n,
                                                })
                                              : (0, u.jsx)(nh, {
                                                    invite: t,
                                                    username: r,
                                                    parsedDateOfBirth: o,
                                                    email: h,
                                                    password: g,
                                                    consent: j,
                                                    consentRequired: A,
                                                    apiErrors: E,
                                                    onEmailChange: D,
                                                    onPasswordChange: w,
                                                    onConsentChange: I,
                                                    onApiErrors: b,
                                                    onOpenApp: n,
                                                    onRegister: (e) => {
                                                        (S(e ?? null), v(!0));
                                                    },
                                                }),
                                  }),
                              ],
                          }),
                }),
        })
    );
}
var nS = n(127982);
function ny(e, t, n, i) {
    (e?.preventDefault(),
        b.default.track(
            L.HAw.INVITE_APP_OPENED,
            {
                invite_code: (0, eJ.m0)(t),
                guild_id: n?.guild?.id,
                channel_id: n?.channel?.id,
                inviter_id: n?.inviter?.id,
                invite_type: null != n && n?.type != null ? tS.Xd[n?.type] : void 0,
                user_is_member: null != n && null != n.guild && null != e9.A.getGuild(n.guild.id),
                size_total: n?.approximate_member_count,
                time_to_click_ms: Math.round(performance.now()),
            },
            { flush: !0 },
        ));
    let l = null != n && n.state !== L.elq.EXPIRED && n.state !== L.elq.BANNED ? t : void 0,
        s = e$.default.getFingerprint(),
        r = null != s ? s : e$.default.getId(),
        a = null != n && n?.type != null ? Number(n?.type) : void 0;
    E.Ay.openApp(l, void 0, r, void 0, { inviteType: a, didRegister: i?.didRegister });
}
function nT() {
    return (0, u.jsx)("div", { className: nS.$k, children: (0, u.jsx)(eD.y, {}) });
}
function nb(e) {
    let t = e?.state == null && e?.channel == null;
    if (null == e || null == e.state || t) return 0;
    let n = e.state;
    switch (n) {
        case L.elq.RESOLVED:
        case L.elq.ACCEPTED:
        case L.elq.APP_NOT_OPENED:
        case L.elq.APP_OPENED:
        case L.elq.ACCEPTING:
        case L.elq.APP_OPENING:
            return 1;
        case L.elq.EXPIRED:
        case L.elq.BANNED:
        case L.elq.ERROR:
            return 2;
        case L.elq.RESOLVING:
            return 0;
        default:
            (0, tn.xb)(n);
    }
}
function nR(e) {
    let { invite: t, onAcceptInvite: n } = e;
    return t?.state === L.elq.BANNED
        ? (0, u.jsx)(e4, { text: K.intl.string(K.t["5AkWAd"]), buttonCta: K.intl.string(K.t["8osdkn"]), onClick: n })
        : (0, u.jsx)(e4, { text: K.intl.string(K.t["usP+Mb"]), buttonCta: K.intl.string(K.t["8osdkn"]), onClick: n });
}
function nL(e) {
    let { children: t, cardChildren: n, startAnimHeightPx: i, sectionClassName: l, inviteCardClassName: s = nS.qF } = e,
        { ref: r, height: a } = (0, e5.Ay)(),
        o = (0, e1.z)({ height: null != a && 0 !== a ? `${a}px` : `${i}px`, config: e0.config.stiff });
    return (0, u.jsxs)(e0.animated.div, {
        className: s,
        style: o,
        children: [
            (0, u.jsx)(e0.animated.div, {
                className: nS.NS,
                style: o,
                children: (0, u.jsx)("section", { ref: r, className: l, children: t }),
            }),
            n,
        ],
    });
}
function nO(e) {
    let { invite: t } = e;
    if (null == t || !tp(t)) return null;
    let n = nb(t);
    return (0, u.jsx)(nL, {
        startAnimHeightPx: 0,
        sectionClassName: nS.ui,
        children: 1 === n ? (0, u.jsx)(tG, { invite: t }) : null,
    });
}
let nk = { 1: nS._r, 2: nS.Gm, 0: nS.Kt };
function nD(e) {
    let t,
        { invite: n } = e,
        i = nb(n),
        l = c.useRef(!1);
    if (
        (c.useEffect(() => {
            l.current ||
                (null != n &&
                    1 === i &&
                    ((l.current = !0),
                    b.default.track(L.HAw.INVITE_ACCEPT_BUTTON_RENDERED, {
                        invite_code: n.code,
                        guild_id: n.guild?.id,
                        duration_ms_since_page_load: Math.round(performance.now()),
                    })));
        }, [n, i]),
        null == n)
    )
        t = (0, u.jsx)(nT, {});
    else
        switch (i) {
            case 1:
                t = (0, u.jsx)(tV, { ...e, invite: n });
                break;
            case 2:
                t = (0, u.jsx)(nR, { ...e, invite: n });
                break;
            default:
                t = (0, u.jsx)(nT, {});
        }
    return (0, u.jsx)(nL, { startAnimHeightPx: 200, sectionClassName: nk[i], inviteCardClassName: nS.qF, children: t });
}
function nw(e) {
    let { invite: t } = e,
        [n, i] = c.useState(null);
    return (c.useLayoutEffect(() => {
        let e;
        null == n &&
            null != t &&
            1 === nb(t) &&
            i(
                ((e = t.guild_experiments?.["2026-08-mweb-invite-registration"]),
                e?.variation === 1 && !e$.default.isAuthenticated() && null != t.guild && null == t.target_application),
            );
    }, [t, n]),
    !0 === n)
        ? (0, u.jsx)(nC, {
              invite: t,
              onOpenApp: e.onAcceptInvite,
              onOpenAppAfterRegistration: e.onOpenAppAfterRegistration,
          })
        : (0, u.jsx)(nG, { ...e });
}
function nG(e) {
    let { invite: t, onAcceptInvite: n } = e,
        { guild: i } = t ?? {},
        l = {};
    if (i?.splash != null) {
        let e = tt.Ay.getGuildSplashURL({ id: i.id, splash: i.splash });
        null != e && ((l.backgroundImage = `url(${e})`), (l.backgroundSize = "cover"));
    }
    return (0, u.jsxs)(w.Ay, {
        theme: L.NJ8.DARK,
        className: nS.G3,
        style: l,
        contentClassName: nS.__,
        children: [(0, u.jsx)(nD, { ...e, onAcceptInvite: n }), (0, u.jsx)(nO, { ...e })],
    });
}
var nP = n(723702);
function nU(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: l, width: s, height: r, className: a, style: o } = e,
        d = c.useMemo(
            () => (0, eb.H)({ width: s, height: r, intrinsicWidth: 288, intrinsicHeight: 192, style: o }),
            [s, r, o],
        );
    return (0, u.jsx)("img", {
        style: d,
        src: "https://cdn.discordapp.com/assets/content/575199861cc3c18cdeb6745807591de54ce1ce9ddad5bae636a5737664545aa0.svg",
        className: (0, eb.Z)(a),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: l ?? "img",
    });
}
nU.asset = { kind: "illustration", width: 288, height: 192 };
var nB = n(474545),
    nF = n(604880);
function nV(e) {
    let { token: t, hasError: n, errorReason: i } = e;
    return n
        ? (0, u.jsxs)("div", {
              className: nB.MY,
              children: [
                  (0, u.jsx)("div", { className: nB.r$, children: (0, u.jsx)("img", { src: nF, alt: "" }) }),
                  (0, u.jsxs)("div", {
                      className: nB.Qs,
                      children: [
                          (0, u.jsx)(nU, { alt: "" }),
                          (0, u.jsx)(ew.D, {
                              variant: "heading-lg/semibold",
                              className: nB.ky,
                              children: K.intl.string(K.t.RtCSr1),
                          }),
                          (0, u.jsx)(F.E, {
                              variant: "body-md/normal",
                              className: nB.G3,
                              children: K.intl.string(K.t["S+YjYJ"]),
                          }),
                          (0, u.jsx)(V.$, {
                              variant: "primary",
                              text: K.intl.string(K.t.j3cG2p),
                              fullWidth: !0,
                              onClick: () => {
                                  (b.default.track(L.HAw.ONE_TIME_LOGIN_BACK_TO_LOGIN_CLICKED, { error_reason: i }),
                                      (0, eU.pX)(L.BVt.LOGIN));
                              },
                          }),
                      ],
                  }),
              ],
          })
        : (0, u.jsxs)("div", {
              className: nB.MY,
              children: [
                  (0, u.jsx)("div", { className: nB.r$, children: (0, u.jsx)("img", { src: nF, alt: "" }) }),
                  (0, u.jsxs)("div", {
                      className: nB.Qs,
                      children: [
                          (0, u.jsx)(nU, { alt: "" }),
                          (0, u.jsx)(ew.D, {
                              variant: "heading-lg/semibold",
                              className: nB.ky,
                              children: K.intl.string(K.t["9h/0Rl"]),
                          }),
                          (0, u.jsx)(F.E, {
                              variant: "body-md/normal",
                              className: nB.G3,
                              children: K.intl.string(K.t.Wgm7Om),
                          }),
                          (0, u.jsx)(V.$, {
                              variant: "primary",
                              text: K.intl.string(K.t.NydsTd),
                              fullWidth: !0,
                              onClick: () => {
                                  let e, n;
                                  ((e = (function (e) {
                                      let t = platform.os?.family;
                                      if ("Android" === t || "iOS" === t) {
                                          let t = e$.default.getFingerprint(),
                                              n = (0, ez.I_)(),
                                              i = `${location.protocol}//${window.GLOBAL_ENV.WEBAPP_ENDPOINT}/login/one-time?token=${e}`;
                                          return (0, ez.Ay)(i, {
                                              utmSource: "one-time-login",
                                              fingerprint: t,
                                              attemptId: n,
                                          });
                                      }
                                      return "discord://";
                                  })(t)),
                                      (n = (0, ez.X7)(e)),
                                      b.default.track(L.HAw.ONE_TIME_LOGIN_APP_DETECTION_ATTEMPTED, {
                                          detection_type: "mobile_button_clicked",
                                          device_type: m.Fr ? "mobile" : "tablet",
                                          platform: b.default.getSuperProperties()?.os,
                                      }),
                                      null != n &&
                                          b.default.track(L.HAw.DEEP_LINK_CLICKED, {
                                              fingerprint: (0, eY.v)(n.fingerprint),
                                              attempt_id: n.attemptId,
                                              source: n.utmSource,
                                          }),
                                      eZ.A.launch(e, (e) => {
                                          e || (0, eU.bG)({ pathname: L.BVt.LOGIN });
                                      }));
                              },
                          }),
                      ],
                  }),
              ],
          });
}
var nM = n(613057);
function nH(e) {
    let { title: t, subtitle: n, buttonText: i, buttonOnClick: l } = e;
    return (0, u.jsx)(w.Ay, {
        children: (0, u.jsxs)(ek.B, {
            gap: 24,
            children: [
                (0, u.jsxs)(ek.B, {
                    gap: 8,
                    children: [(0, u.jsx)(w.hE, { children: t }), (0, u.jsx)(w.tK, { children: n })],
                }),
                (0, u.jsx)(V.$, { onClick: l, text: i, fullWidth: !0 }),
            ],
        }),
    });
}
var nW = n(463347),
    nQ = n(404938),
    nK = n(192308),
    nq = n(673705),
    nX = n(803306),
    nz = n(17372),
    nY = n(369053),
    n$ = n(975571),
    nZ = n(928658);
async function nJ(e, t) {
    try {
        await (0, nY.TP)(e, t);
    } catch (e) {
        if (null != e && "object" == typeof e && 429 === e.status)
            throw { status: 429, body: { message: K.intl.string(K.t.Z2hIUf) } };
        throw e;
    }
}
function n0(e, t) {
    let i = !1;
    function l() {
        i || t?.();
    }
    function s(s) {
        function r() {
            return nJ(e, s);
        }
        async function a(t) {
            return await (0, nY.G_)(e, s, t);
        }
        function o(n) {
            ((i = !0),
                setTimeout(() => {
                    i = !1;
                }, 0));
            let l = n?.token;
            switch (e) {
                case nz.tY.MESSAGE:
                    (0, nZ.bM)(l, t);
                    break;
                case nz.tY.USER:
                    (0, nZ.nQ)(l, t);
                    break;
                case nz.tY.GUILD:
                    (0, nZ.V3)(l, t);
                    break;
                case nz.tY.MEDIA_TAKEDOWN:
                    (0, nZ._Y)(l, t);
            }
        }
        ((i = !0),
            setTimeout(() => {
                i = !1;
            }, 0),
            (0, nK.mM)(
                async () => {
                    let { default: e } = await Promise.all([n.e(932606), n.e(919840)]).then(n.bind(n, 79779));
                    return (t) =>
                        (0, u.jsx)(e, {
                            ...t,
                            onFormSubmit: a,
                            onResend: r,
                            onSuccess: o,
                            headerText: K.intl.string(K.t.H3Q7U8),
                            confirmButtonText: K.intl.string(K.t["13ofGu"]),
                            impression: { impressionName: h.ImpressionNames.URF_CONFIRM_EMAIL_CODE },
                        });
                },
                { onCloseCallback: l, dismissable: !1 },
            ));
    }
    return function () {
        function t(t) {
            return nJ(e, t);
        }
        ((0, nK.s7)(),
            (0, nK.mM)(
                async () => {
                    let { default: i } = await n.e(429232).then(n.bind(n, 180275));
                    return (n) =>
                        (0, u.jsx)(i, {
                            ...n,
                            onFormSubmit: t,
                            onSuccess: s,
                            headerText: K.intl.string(K.t.ZLRYGU),
                            confirmButtonText: K.intl.string(K.t.PDTjLN),
                            subtitle: e === nz.tY.MEDIA_TAKEDOWN ? K.intl.string(K.t.jt3z8f) : void 0,
                        });
                },
                { onCloseCallback: l, dismissable: !1 },
            ));
    };
}
var n1 = n(939249),
    n2 = n(921853),
    n3 = n(43008);
let n8 = { [nz.tY.MESSAGE]: K.t.fuqnBC, [nz.tY.USER]: K.t.F4jrRW, [nz.tY.GUILD]: K.t.gH3aMs },
    n7 = (e) => {
        let { title: t, menuType: n, onReopen: i } = e,
            l = c.useCallback(() => {
                n0(n, i)();
            }, [n, i]);
        return (0, u.jsxs)(n1.D, {
            className: n3.b0,
            onClick: l,
            children: [
                (0, u.jsx)(F.E, { variant: "body-md/medium", children: t }),
                (0, u.jsx)(n2.ChevronSmallLeftIcon, { size: "sm", style: { transform: "rotate(180deg)" } }),
            ],
        });
    },
    n4 = (e) => {
        let { dsaCapabilities: t, onReopen: n } = e;
        return (0, u.jsx)(ek.B, {
            gap: 16,
            children: (0, u.jsx)("div", {
                className: n3.kL,
                children: t.map((e) =>
                    e === nz.tY.MEDIA_TAKEDOWN || null == n8[e]
                        ? null
                        : (0, u.jsx)(n7, { title: K.intl.string(n8[e]), menuType: e, onReopen: n }, e),
                ),
            }),
        });
    };
var n6 = n(347704),
    n5 = n(881636);
let n9 = "https://stopncii.org/partners/global-network-of-partners/",
    ie = {
        [nz.sl.TIDA]: {
            selectionLabel: K.t.jMSjZL,
            selectionDescription: K.t.qEaUPS,
            helpBody: K.t.R2Q57u,
            supportOrgURL: n9,
        },
        [nz.sl.UK_STOPNCII]: {
            selectionLabel: K.t.jMSjZL,
            selectionDescription: K.t.J0tNny,
            helpBody: K.t.R2Q57u,
            supportOrgURL: n9,
        },
        [nz.sl.BRAZIL_ONLINE_SAFETY_OF_WOMEN]: {
            selectionLabel: K.t.jMSjZL,
            selectionDescription: K.t.nYb8xq,
            helpBody: K.t.rtm4DR,
            supportOrgURL: "https://discord.findahelpline.com/countries/br",
        },
    };
function it(e) {
    return (0, nz.c7)(e) ? ie[e] : ie[nz.sl.TIDA];
}
var ii = (((s = {}).SELECTION = "selection"), (s.DSA = "dsa"), (s.TIDA = "tida"), s),
    il = n(138658);
let is = (e) => {
    let { mediaTakedownRegulation: t } = e,
        { goToStep: n } = (0, n6.n)(),
        { selectionLabel: i, selectionDescription: l } = it(t),
        s = c.useCallback(() => {
            n(ii.DSA);
        }, [n]),
        r = c.useCallback(() => {
            n(ii.TIDA);
        }, [n]);
    return (0, u.jsxs)(ek.B, {
        gap: 8,
        children: [
            (0, u.jsx)(F.E, { variant: "body-md/normal", children: K.intl.string(K.t.bd1h5T) }),
            (0, u.jsxs)("div", {
                className: il.k,
                children: [
                    (0, u.jsxs)(n1.D, {
                        className: il.b,
                        onClick: s,
                        children: [
                            (0, u.jsxs)("div", {
                                children: [
                                    (0, u.jsx)(F.E, {
                                        variant: "body-md/medium",
                                        children: K.intl.string(K.t["AszWL/"]),
                                    }),
                                    (0, u.jsx)(F.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: K.intl.string(K.t["0Jikui"]),
                                    }),
                                ],
                            }),
                            (0, u.jsx)(n5.ChevronLargeRightIcon, { size: "sm" }),
                        ],
                    }),
                    (0, u.jsxs)(n1.D, {
                        className: il.b,
                        onClick: r,
                        children: [
                            (0, u.jsxs)("div", {
                                children: [
                                    (0, u.jsx)(F.E, { variant: "body-md/medium", children: K.intl.string(i) }),
                                    (0, u.jsx)(F.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: K.intl.string(l),
                                    }),
                                ],
                            }),
                            (0, u.jsx)(n5.ChevronLargeRightIcon, { size: "sm" }),
                        ],
                    }),
                ],
            }),
        ],
    });
};
var ir = n(108124);
let ia = (e) => {
    let { helpBody: t, supportOrgURL: n } = e;
    return (0, u.jsxs)(ek.B, {
        gap: 24,
        children: [
            (0, u.jsx)(F.E, {
                variant: "body-md/normal",
                color: "text-subtle",
                children: K.intl.string(K.t["3zG2Y9"]),
            }),
            (0, u.jsxs)(ek.B, {
                gap: 16,
                children: [
                    (0, u.jsxs)(ek.B, {
                        gap: 8,
                        children: [
                            (0, u.jsx)(F.E, { variant: "body-md/semibold", children: K.intl.string(K.t.CfBo0z) }),
                            (0, u.jsxs)("ul", {
                                className: ir.T,
                                children: [
                                    (0, u.jsx)("li", {
                                        children: (0, u.jsx)(F.E, {
                                            variant: "body-md/normal",
                                            color: "text-subtle",
                                            children: K.intl.string(K.t.ofQnNQ),
                                        }),
                                    }),
                                    (0, u.jsx)("li", {
                                        children: (0, u.jsx)(F.E, {
                                            variant: "body-md/normal",
                                            color: "text-subtle",
                                            children: K.intl.string(K.t.dFaQGn),
                                        }),
                                    }),
                                    (0, u.jsx)("li", {
                                        children: (0, u.jsx)(F.E, {
                                            variant: "body-md/normal",
                                            color: "text-subtle",
                                            children: K.intl.string(K.t.RVNwXh),
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, u.jsx)(F.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: K.intl.string(K.t.o5azXJ),
                    }),
                    (0, u.jsx)(F.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: K.intl.format(K.t.YETtaY, {
                            policyURL: "https://discord.com/safety/non-consensual-intimate-media-policy-explainer",
                        }),
                    }),
                ],
            }),
            (0, u.jsxs)(ek.B, {
                gap: 8,
                children: [
                    (0, u.jsx)(F.E, { variant: "body-md/semibold", children: K.intl.string(K.t.FJh2zi) }),
                    (0, u.jsx)(F.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: K.intl.format(t, {
                            supportOrgURL: n,
                            wellbeingURL: "https://discord.com/safety-wellbeing",
                            helpCenterURL: "https://support.discord.com/hc/articles/38675715591831",
                        }),
                    }),
                ],
            }),
        ],
    });
};
var io = n(379492);
f.Ay.initialize();
let iu = (e) => {
        let { transitionState: t, onClose: n } = e,
            [i, l] = c.useState(!0),
            [s, r] = c.useState([]),
            [a, o] = c.useState(null),
            [d, h] = c.useState(null),
            m = (0, f.bG)([e$.default], () => e$.default.isAuthenticated()),
            g = (0, f.bG)([eC.A], () => eC.A.hasLoadedExperiments),
            _ = c.useCallback(() => {
                (0, nY.OY)()
                    .then((e) => {
                        let { capabilities: t, media_takedown_regulation: n } = e;
                        (l(!1), r(t), o(n));
                    })
                    .catch(() => {
                        (l(!1), r([]), o(null));
                    });
            }, []);
        (c.useEffect(() => {
            m
                ? (l(!0),
                  nX
                      .rQ({ withAnalyticsToken: !0 })
                      .then(() => _())
                      .catch(() => l(!1)))
                : _();
        }, [m, _]),
            c.useEffect(() => {
                !(async function () {
                    g || (await p.A.getLocationMetadata(), p.A.getExperiments());
                })();
            }, [g]));
        let { helpBody: E, supportOrgURL: x } = it(a),
            A = s.filter((e) => e !== nz.tY.MEDIA_TAKEDOWN),
            j = s.includes(nz.tY.MEDIA_TAKEDOWN),
            I = A.length > 0,
            N = I && j,
            v = i || !g;
        c.useEffect(() => {
            v || I || j || n();
        }, [v, I, j, n]);
        let C = c.useCallback(() => {
                (0, nK.mM)(() => Promise.resolve((e) => (0, u.jsx)(iu, { ...e })), { dismissable: !1 });
            }, []),
            S = c.useCallback((e, t) => {
                t !== ii.SELECTION && e !== ii.SELECTION ? h(ii.SELECTION) : h(e);
            }, []),
            y = c.useMemo(() => n0(nz.tY.MEDIA_TAKEDOWN, C), [C]),
            T = d ?? (N ? ii.SELECTION : I ? ii.DSA : ii.TIDA);
        if (v || (!I && !j))
            return (0, u.jsx)(nQ.a, {
                title: "",
                actions: [],
                transitionState: t,
                onClose: n,
                dismissable: !1,
                children: (0, u.jsx)(ek.B, {
                    gap: 16,
                    align: "center",
                    justify: "center",
                    style: { minHeight: "200px" },
                    children: (0, u.jsx)(eD.y, {}),
                }),
            });
        if (!N) {
            if (I)
                return (0, u.jsx)(nQ.a, {
                    title: K.intl.string(K.t.Z11w18),
                    subtitle: K.intl.format(K.t["532l+q"], {
                        supportURL: n$.A.getArticleURL(L.MVz.COPYRIGHT_AND_IP_POLICY),
                    }),
                    actions: [],
                    transitionState: t,
                    onClose: n,
                    dismissable: !1,
                    children: (0, u.jsx)(n4, { dsaCapabilities: A, onReopen: C }),
                });
            if (j)
                return (0, u.jsx)(nQ.a, {
                    title: K.intl.string(K.t.YignUm),
                    actions: [{ text: K.intl.string(K.t.D5Czbu), variant: "primary", onClick: y }],
                    transitionState: t,
                    onClose: n,
                    dismissable: !1,
                    children: (0, u.jsx)(ia, { helpBody: E, supportOrgURL: x }),
                });
        }
        let b = [
            {
                stepKey: ii.SELECTION,
                modalProps: { title: K.intl.string(K.t.Z11w18) },
                body: (0, u.jsx)(is, { mediaTakedownRegulation: a }),
            },
            {
                stepKey: ii.DSA,
                modalProps: {
                    title: K.intl.string(K.t.Z11w18),
                    subtitle: K.intl.format(K.t["532l+q"], {
                        supportURL: n$.A.getArticleURL(L.MVz.COPYRIGHT_AND_IP_POLICY),
                    }),
                },
                body: (0, u.jsx)(n4, { dsaCapabilities: A, onReopen: C }),
            },
            {
                stepKey: ii.TIDA,
                modalProps: { title: K.intl.string(K.t.YignUm) },
                body: (0, u.jsx)(ia, { helpBody: E, supportOrgURL: x }),
                nextButtonProps: { text: K.intl.string(K.t.D5Czbu) },
                onNext: () => (y(), !1),
            },
        ];
        return (0, u.jsx)("div", {
            className: { [ii.SELECTION]: io.a, [ii.DSA]: io.q, [ii.TIDA]: void 0 }[T],
            children: (0, u.jsx)(nq.t, {
                steps: b,
                currentStepKey: T,
                onStepChange: S,
                onClose: n,
                transitionState: t,
                dismissable: !1,
            }),
        });
    },
    ic = () => (
        c.useEffect(() => {
            (0, nK.mM)(() => Promise.resolve((e) => (0, u.jsx)(iu, { ...e })), { dismissable: !1 });
        }, []),
        null
    );
var id = n(30793),
    ih = n(913659),
    im = n(162252);
let ig = {
    dump(e) {
        let t;
        (null != performance.memory &&
            (t = {
                jsHeapSizeLimit: performance.memory.jsHeapSizeLimit,
                totalJSHeapSize: performance.memory.totalJSHeapSize,
                usedJSHeapSize: performance.memory.usedJSHeapSize,
            }),
            e({
                browser: { name: eq().name, version: eq().version },
                os: { name: eq().os?.family, version: eq().os?.version },
                memory: t,
            }));
    },
    getTimeSinceNavigationStart: () => Date.now() - im.fL,
};
var ip = n(732787),
    i_ = n.n(ip),
    iE = n(615300),
    ix = n(319060),
    iA = n(844222),
    ij = n(240248),
    iI = n(706192);
let iN = (0, ij.xI)(ix.A.WAVE_SPLASH_RESPONSIVE_WIDTH_MOBILE),
    iv = { friction: 10, tension: 130 },
    iC = function (e) {
        return class extends c.Component {
            timeout;
            anim = new iE.A.Value(0);
            state = { shouldAnimate: !m.Fr };
            componentDidMount() {
                m.Fr || (window.addEventListener("resize", this.handleResizeDebounced), this.handleResize());
            }
            handleResize = () => {
                let e = window.innerWidth > iN;
                (!this.state.shouldAnimate && e && this.anim.setValue(1), this.setState({ shouldAnimate: e }));
            };
            handleResizeDebounced = i_()(this.handleResize, 60);
            componentWillUnmount() {
                (clearTimeout(this.timeout), window.removeEventListener("resize", this.handleResizeDebounced));
            }
            componentWillAppear(e) {
                this.state.shouldAnimate ? this.animateTo(1, e) : e();
            }
            componentWillEnter(e) {
                this.state.shouldAnimate
                    ? (clearTimeout(this.timeout), (this.timeout = setTimeout(() => this.animateTo(1, e), 40)))
                    : e();
            }
            componentWillLeave(e) {
                this.state.shouldAnimate ? this.animateTo(0, e) : e();
            }
            animateTo(e, t) {
                iE.A.spring(this.anim, { toValue: e, ...iv }).start(t);
            }
            getAnimatedStyle(e) {
                return this.state.shouldAnimate
                    ? {
                          opacity: this.anim,
                          transform: e
                              ? void 0
                              : [
                                    { scale: this.anim.interpolate({ inputRange: [0, 1], outputRange: [1.05, 1] }) },
                                    {
                                        translateY: this.anim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: ["-70px", "0px"],
                                        }),
                                    },
                                    { translateZ: 0 },
                                ],
                      }
                    : null;
            }
            render() {
                return (0, u.jsx)("div", {
                    className: iI.i,
                    children: (0, u.jsx)(iA.C.Consumer, {
                        children: (t) => {
                            let { reducedMotion: n } = t;
                            return (0, u.jsx)(iE.A.div, {
                                className: iI.l,
                                style: this.getAnimatedStyle(n.enabled),
                                children: (0, u.jsx)(e, { ...this.props }),
                            });
                        },
                    }),
                });
            }
        };
    };
var iS = n(603647),
    iy = n(970672),
    iT = n(129014),
    ib = n(642277);
let iR = function (e) {
    let { match: t, location: n, attemptDeepLink: i } = e,
        [l, s] = c.useState(0);
    (c.useEffect(() => {
        (iT.default.once("connected", () => {
            s(1);
        }),
            iT.default.once("disconnected", () => {
                (0, eU.pX)((0, ib.W)());
            }),
            iT.default.connect());
    }, []),
        c.useEffect(() => {
            if (0 !== l) return;
            let e = setTimeout(() => (0, eU.pX)((0, ib.W)()), 3e3);
            return () => clearTimeout(e);
        }, [l]));
    let r = c.useCallback(
        async (e, t) => {
            try {
                (s(2), await i(e, t), s(3));
            } catch (e) {
                console.error("Error opening deeplink", e);
            }
        },
        [i],
    );
    if ((0, eU.MX)()) return null;
    switch (l) {
        case 1:
            return (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.qllnGm) }),
                    (0, u.jsx)(w.tK, { children: K.intl.string(K.t.SXCxye) }),
                    (0, u.jsx)("div", {
                        className: X.eT,
                        children: (0, u.jsx)(V.$, {
                            text: K.intl.string(K.t.UQvCf7),
                            fullWidth: !0,
                            onClick: () => r(t, n),
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: B()(X.Ot, X.F1),
                        children: (0, u.jsx)(ec.Q, {
                            text: K.intl.string(K.t["2ixEBi"]),
                            textVariant: "body-sm/normal",
                            onClick: () => (0, eU.pX)((0, ib.W)()),
                        }),
                    }),
                ],
            });
        case 0:
        case 2:
            return (0, u.jsxs)(w.Ay, {
                children: [(0, u.jsx)(w.hE, { children: K.intl.string(K.t["Z+hCVU"]) }), (0, u.jsx)(w.CK, {})],
            });
        case 3:
            return (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.csrAMJ) }),
                    (0, u.jsx)(w.tK, { children: K.intl.string(K.t.ghBJz9) }),
                ],
            });
    }
};
var iL = n(723923);
f.Ay.initialize();
class iO extends c.PureComponent {
    static defaultProps = { transitionTo: (e) => n.g.location.assign(e) };
    state = { busy: !0, success: !1, user: null, category: null };
    componentDidMount() {
        let e = (0, em.A)(this.props.location),
            t = (0, d.qg)(this.props.location.search);
        (x.Bo.post({
            url: L.Rsh.DISABLE_EMAIL_NOTIFICATIONS,
            body: { token: e, pixel_uuid: t.hash, category: t.category, email_type: t.email_type },
            oldFormErrors: !0,
            rejectWithError: !0,
        }).then(
            (e) => {
                let {
                        body: { user: n },
                    } = e,
                    i = new tv.A(n);
                this.setState({ success: !0, busy: !1, user: i, category: t.category });
            },
            () => this.setState({ success: !1, busy: !1 }),
        ),
            (0, G.d0)("disable_email_notifications"));
    }
    renderBusy() {
        return (0, u.jsx)(w.Ay, { children: (0, u.jsx)(w.CK, {}) });
    }
    renderCategorySuccess(e, t) {
        let { defaultRoute: n, transitionTo: i } = this.props,
            l = K.intl.formatToPlainString(K.t.YDAohB, { category: t });
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.f6rdLg) }),
                (0, u.jsx)(w.tK, { children: l }),
                (0, u.jsx)("div", {
                    className: X.QX,
                    children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.fIv16B), fullWidth: !0, onClick: () => i(n) }),
                }),
                (0, u.jsx)("div", {
                    className: X.Ot,
                    children: (0, u.jsx)(ec.Q, {
                        text: K.intl.string(K.t.YYTirT),
                        textVariant: "body-sm/normal",
                        onClick: () => i((0, N.T)(C.od.NOTIFICATIONS_EMAILS)),
                    }),
                }),
            ],
        });
    }
    renderSuccess() {
        let { defaultRoute: e, transitionTo: t } = this.props,
            { user: n, category: i } = this.state;
        if (null != i) {
            let e = iL.px.find((e) => e.category === i);
            if (null != e) return this.renderCategorySuccess(i, e.label());
        }
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.eu, {
                    src: n?.getAvatarURL(void 0, 100),
                    size: tl._3.DEPRECATED_SIZE_100,
                    className: X.SX,
                }),
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t["6U6OMQ"]) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t["yaDJ4/"]) }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.fIv16B), fullWidth: !0, onClick: () => t(e) }),
                }),
            ],
        });
    }
    renderError() {
        let { defaultRoute: e, transitionTo: t } = this.props;
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w._V, { src: n(37772), className: X.SX }),
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.ox9hIS) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t["/dcuR5"]) }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.fIv16B), fullWidth: !0, onClick: () => t(e) }),
                }),
            ],
        });
    }
    render() {
        let { busy: e, success: t } = this.state;
        return e ? this.renderBusy() : t ? this.renderSuccess() : this.renderError();
    }
}
let ik = f.Ay.connectStores([ed.A], () => ({ defaultRoute: ed.A.defaultRoute }))(iO);
var iD = n(765178),
    iw = n(110782),
    iG = n(10088),
    iP = n(153626),
    iU = n(84740),
    iB = n(352532),
    iF = n(871123),
    iV = n(189081),
    iM = n(97352),
    iH = n(67480),
    iW = n(45938),
    iQ = n(587895),
    iK = n(242874),
    iq = n(635676),
    iX = n(287809),
    iz = n(615396),
    iY = n(682901),
    i$ = n(716592);
function iZ() {
    return (0, u.jsxs)(c.Fragment, {
        children: [
            (0, u.jsx)(w.eu, { src: null, size: tl._3.DEPRECATED_SIZE_100, className: X.SX }),
            (0, u.jsx)(w.tK, { children: K.intl.string(K.t.lTGZAl) }),
            (0, u.jsx)(w.hE, { className: B()(X.Ot, ej.tR), children: K.intl.string(K.t.ZTNur7) }),
        ],
    });
}
let iJ = f.Ay.connectStores([iH.A, iQ.A, iM.A, iX.default], (e) => {
    let { giftCode: t } = e,
        n = iH.A.get(t.skuId),
        { subscriptionPlanId: i } = t;
    return {
        sku: n,
        subscriptionPlan: null != i ? (0, iz.c9)(i) : null,
        application: null != n ? iQ.A.getApplication(n.applicationId) : null,
        gifter: iX.default.getUser(t.userId),
    };
})(function (e) {
    let { error: t, giftCode: n, gifter: i, sku: l, application: s, subscriptionPlan: r } = e,
        a = null == i ? K.intl.string(K.t.lTGZAl) : K.intl.formatToPlainString(K.t.TjWdPc, { username: i.username });
    if (null == l) return (0, u.jsx)(iZ, {});
    let o = l.name;
    return (
        null != r &&
            (o = K.intl.formatToPlainString(r.interval === iY.WT.MONTH ? K.t.CTpcCZ : K.t["rgPWG/"], {
                skuName: l.name,
                intervalCount: r.intervalCount,
            })),
        (0, u.jsxs)(c.Fragment, {
            children: [
                null != n.giftStyle
                    ? (0, u.jsx)(iq.A, { defaultAnimationState: iK.oA.LOOP, giftStyle: n.giftStyle, className: i$.e })
                    : (0, u.jsx)(w.eu, {
                          src: null != i ? i.getAvatarURL(void 0, 100) : null,
                          size: tl._3.DEPRECATED_SIZE_100,
                          className: X.SX,
                      }),
                null != t
                    ? (0, u.jsxs)(c.Fragment, {
                          children: [
                              (0, u.jsx)(w.tK, { children: K.intl.string(K.t.mDFGFj) }),
                              (0, u.jsx)(w.hE, { children: t }),
                          ],
                      })
                    : (0, u.jsxs)(c.Fragment, {
                          children: [
                              (0, u.jsx)(w.tK, { children: a }),
                              (0, u.jsxs)(w.hE, {
                                  className: B()(X.Ot, ej.tR),
                                  children: [
                                      l.productLine !== L.EZt.COLLECTIBLES &&
                                          (0, u.jsx)(tr.A, {
                                              size: tr.M.MEDIUM,
                                              className: i$.I,
                                              game: s,
                                              skuId: l.id,
                                          }),
                                      o,
                                  ],
                              }),
                          ],
                      }),
            ],
        })
    );
});
var i0 = n(935399),
    i1 = n(475743),
    i2 = n(707554),
    i3 = n(68281);
function i8(e) {
    let { loginStatus: t, authBoxClassName: n, transparent: i = !1, onSubmit: l, onCancelAccountDeletion: s } = e,
        r = t === L.aUe.ACCOUNT_DISABLED,
        a = r ? K.intl.string(K.t["j3rC+U"]) : K.intl.string(K.t.ZFWofo),
        o = r ? K.intl.string(K.t["6eNTWe"]) : K.intl.string(K.t["pCBti+"]);
    return (0, u.jsx)(w.Ay, {
        tag: "form",
        onSubmit: l,
        className: n,
        transparent: i,
        children: (0, u.jsxs)(i2.F, {
            component: (0, u.jsx)(w.hE, { className: X.QB, children: a }),
            children: [
                (0, u.jsx)(w.tK, { className: X.SX, children: o }),
                (0, u.jsxs)(w.eB, {
                    children: [
                        (0, u.jsx)(V.$, { text: K.intl.string(K.t.JhDw5o), fullWidth: !0, type: "submit" }),
                        (0, u.jsx)("div", {
                            className: B()(X.Ot, i3.Qt),
                            children: K.intl.format(K.t.js2rr5, { onClick: s }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var i7 = n(700156),
    i4 = n(785161),
    i6 = n(228916);
function i5(e) {
    let { children: t, className: n, ...i } = e,
        l = t();
    return (0, u.jsx)(w.Ay, {
        ...i,
        className: B()(n, i6.kL),
        contentClassName: i6.Qs,
        children: l.map((e, t) =>
            (0, u.jsx)("div", { className: i6.fi, style: { flexBasis: `${100 / l.length}%` }, children: e }, t),
        ),
    });
}
var i9 = n(895600),
    le = n(506774),
    lt = n(104798),
    ln = n(991512);
let li = "mweb_handoff_nonce",
    ll = "mweb_handoff_nonce_expiration",
    ls = +tX.A.Millis.MINUTE,
    lr = new Set(["nonce_missing", "nonce_expired", "handoff_exchange"]),
    la = new Set(["deep_link_failed"]);
function lo() {
    (le.w.remove(li), le.w.remove(ll));
}
let lu = () => {
    let e = (0, f.bG)([e$.default], () => e$.default.getFingerprint()),
        { fingerprint: t, handoff_token: n } = (0, d.qg)(window.location.search),
        i = Array.isArray(t) ? (t.length > 1 ? t[0] : null) : t,
        l = i ?? (null !== e ? e : void 0);
    c.useEffect(() => {
        null !== i && e !== i && A.h.dispatch({ type: "FINGERPRINT", fingerprint: i });
    }, [i, e]);
    let [s, r] = c.useState(null),
        a = c.useCallback(
            (e) => {
                (r(e),
                    b.default.track(
                        L.HAw.MOBILE_WEB_HANDOFF_FAILURE,
                        { reason: e, fingerprint: (0, eY.v)(l) },
                        { fingerprint: l },
                    ));
            },
            [r, l],
        ),
        o = le.w.get(li);
    if (
        ("null" === n && null === s && a("deep_link_failed"),
        null != n && "null" !== n && null == o && null === s && a("nonce_missing"),
        c.useEffect(() => {
            if (null != o) {
                let e = le.w.get(ll);
                (null == e || Date.now() >= e) && (a("nonce_expired"), lo());
            }
        }, [o, a]),
        c.useEffect(() => {
            null != n &&
                "null" !== n &&
                null != o &&
                null == s &&
                x.Bo.post({ url: L.Rsh.HANDOFF_EXCHANGE, body: { key: o, handoff_token: n }, rejectWithError: !0 })
                    .then((e) => p.A.loginToken(e.body.token, !1))
                    .then(() => {
                        b.default.track(L.HAw.LOGIN_SUCCESSFUL, {
                            source: L.mdB.MOBILE_WEB_HANDOFF,
                            is_new_user: !1,
                            fingerprint: (0, eY.v)(l),
                        });
                        let e = new URL(window.location.href),
                            t = new URLSearchParams(e.search);
                        (t.delete("handoff_token"),
                            t.delete("fingerprint"),
                            (e.search = t.toString()),
                            window.history.pushState(null, "", e));
                    })
                    .catch(() => {
                        a("handoff_exchange");
                    })
                    .finally(() => {
                        lo();
                    });
        }, [n, o, s, l, a]),
        null == l)
    )
        return null;
    let h =
        null == s
            ? (0, u.jsxs)(u.Fragment, {
                  children: [K.intl.string(K.t.uJ1JsY), (0, u.jsx)("br", {}), K.intl.string(K.t.GHVWAs)],
              })
            : la.has(s)
              ? K.intl.string(K.t.EPt55r)
              : lr.has(s)
                ? K.intl.string(K.t.g87kTp)
                : void 0;
    return null != s && la.has(s)
        ? (0, u.jsx)("div", {
              className: ln.Un,
              children: (0, u.jsx)(F.E, {
                  color: "interactive-text-default",
                  variant: "body-sm/semibold",
                  children: h,
              }),
          })
        : (0, u.jsxs)("div", {
              className: ln.kL,
              children: [
                  (0, u.jsx)(F.E, { variant: "body-sm/semibold", children: h }),
                  (0, u.jsx)(V.$, {
                      variant: "overlay-primary",
                      text: K.intl.string(K.t.NcC759),
                      onClick: function () {
                          let e = lt.A.generateNonce();
                          (le.w.set(li, e), le.w.set(ll, Date.now() + ls));
                          let t = new URL(L.J$u),
                              n = new URLSearchParams(window.location.search);
                          (n.delete("fingerprint"), n.delete("handoff_token"));
                          let i = new URLSearchParams();
                          (i.set("redirect", encodeURIComponent(window.location.pathname + n.toString())),
                              i.set("key", e),
                              i.set("fingerprint", l),
                              (t.search = i.toString()),
                              b.default.track(
                                  L.HAw.DEEP_LINK_CLICKED,
                                  { fingerprint: (0, eY.v)(l), source: "mobile_web_handoff", destination: L.J$u },
                                  { fingerprint: l, flush: !0 },
                              ),
                              (window.location.href = t.toString()));
                      },
                  }),
              ],
          });
};
var lc = n(274303),
    ld = n(139286),
    lh = n(970573),
    lm = n(491919);
function lg(e) {
    let { onDismiss: t, embedded: n = !1 } = e;
    return (
        (0, ld.A)({ type: h.ImpressionTypes.MODAL, name: h.ImpressionNames.MULTI_ACCOUNT_SWITCH_LANDING }),
        (0, u.jsxs)(w.Ay, {
            className: lm.ci,
            transparent: n,
            children: [
                !n && (0, u.jsx)(w.hE, { children: K.intl.string(K.t.bVbB63) }),
                (0, u.jsx)(F.E, {
                    className: lm.PK,
                    variant: "body-md/normal",
                    color: "text-default",
                    children: K.intl.string(K.t["0M5fN7"]),
                }),
                (0, u.jsx)(lh.A, {
                    actionText: K.intl.string(K.t["DSN+hw"]),
                    onAction: (e) => {
                        e === lh.X.LOGIN_REQUIRED && t();
                    },
                }),
                (0, u.jsx)("div", {
                    className: lm.o1,
                    children: (0, u.jsx)(ec.Q, {
                        variant: "secondary",
                        size: "md",
                        textVariant: "body-sm/medium",
                        text: K.intl.string(K.t["9g2mqT"]),
                        onClick: t,
                    }),
                }),
            ],
        })
    );
}
function lf(e) {
    let {
        authBoxClassName: t,
        country: n,
        login: i,
        password: l,
        onLoginChange: s,
        onPasswordChange: r,
        loginRef: a,
        passwordRef: o,
    } = e;
    return (0, u.jsxs)(w.Ay, {
        className: t,
        children: [
            (0, u.jsx)(i7.M, {}),
            (0, u.jsxs)(w.eB, {
                className: X.QX,
                children: [
                    (0, u.jsx)(eA.A, {
                        className: X.SX,
                        alpha2: n.alpha2,
                        countryCode: n.code.split(" ")[0],
                        label: K.intl.string(K.t.tUjnxr),
                        onChange: s,
                        setRef: a,
                        autoCapitalize: "none",
                        autoComplete: "username webauthn",
                        autoCorrect: "off",
                        spellCheck: "false",
                        value: i,
                        autoFocus: !0,
                        required: !0,
                    }),
                    (0, u.jsx)(w.pd, {
                        className: X.SX,
                        label: K.intl.string(K.t["CIGa+7"]),
                        onChange: r,
                        type: "password",
                        revealable: !0,
                        setRef: o,
                        autoComplete: "current-password",
                        spellCheck: "false",
                        value: l,
                        required: !0,
                    }),
                    (0, u.jsx)("div", {
                        className: X.QB,
                        children: (0, u.jsx)(V.$, {
                            text: K.intl.string(K.t.dKhVQN),
                            fullWidth: !0,
                            type: "submit",
                            disabled: !0,
                        }),
                    }),
                    (0, u.jsx)(ec.Q, { text: K.intl.string(K.t.wWIufs), textVariant: "body-sm/normal", disabled: !0 }),
                    (0, u.jsx)("div", {
                        className: X.a5,
                        children: (0, u.jsx)(ec.Q, {
                            text: K.intl.string(K.t.tmE73r),
                            textVariant: "body-sm/normal",
                            disabled: !0,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var lp = n(401755);
function l_(e, t) {
    if (null == t[e]) return null;
    {
        let n = t[e];
        return Array.isArray(n) ? n[0] : n;
    }
}
function lE(e) {
    let t,
        {
            invite: n,
            guildTemplate: i,
            giftCode: l,
            authBoxClassName: s,
            isEmbedded: r = !1,
            disableAutofocusOnDefaultForm: a,
            login: o,
            password: h,
            errors: g,
            loginSource: p,
            dismissedChooseAccount: _,
            setDismissedChooseAccount: E,
            conditionalMediationAbortController: x,
            onLoginChange: A,
            onPasswordChange: j,
            handleLogin: I,
            handleForgotPassword: N,
            handleGotoRegister: v,
            showPasswordResetNotice: C = !1,
        } = e,
        S = (0, f.bG)([ex.A], () => ex.A.getCountryCode()),
        y = (0, f.bG)([e$.default], () => e$.default.getLoginStatus()),
        T = (0, f.bG)([e$.default], () => e$.default.getIsPasswordlessActive()),
        R = (0, f.bG)([lc.A], () => lc.A.getHasLoggedInAccounts()),
        O = c.useCallback(
            (e) => {
                b.default.track(L.HAw.LOGIN_SUCCESSFUL, {
                    source: L.mdB.QR_CODE,
                    login_source: p,
                    gift_code_sku_id: l?.skuId ?? null,
                    is_new_user: !1,
                    login_method: "remote_auth",
                    login_instance_id: e ?? null,
                });
            },
            [p, l],
        ),
        { handoff_token: k } = (0, d.qg)(window.location.search),
        D = m.Fr && m.KY && null != k,
        G = null == g.email && null != g.password,
        P = c.useRef(null),
        U = c.useRef(null),
        F = (0, i1.Ay)(g);
    if (
        (c.useEffect(() => {
            function e(e) {
                return null != g[e];
            }
            null != F &&
                F !== g &&
                (e("password") ? U.current?.focus() : (e("email") || e("login")) && P.current?.focus());
        }, [g, P, U, F]),
        r)
    )
        t = null;
    else if (null != n) t = (0, u.jsx)("div", { className: X.S3, children: (0, u.jsx)(i7.A, { invite: n }) });
    else if (null != l) t = (0, u.jsx)(iJ, { giftCode: l });
    else {
        let e = null;
        if (!1 === (0, nP.Ct)()) {
            let t = C ? K.t["N9U/9X"] : K.t.euS7r4;
            e = (0, u.jsx)(w.tK, { children: K.intl.string(t) }, "subtitle");
        }
        t = (0, u.jsxs)("div", {
            className: i3.wx,
            children: [(0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t["7fNJgA"]) }, "title"), e],
        });
    }
    let M = (0, u.jsxs)("div", {
        className: i3.Eh,
        children: [
            R &&
                _ &&
                (0, u.jsx)("div", {
                    className: i3.AX,
                    children: (0, u.jsx)(V.$, {
                        onClick: () => E(!1),
                        variant: "secondary",
                        text: K.intl.string(K.t["1MrpWO"]),
                        icon: n2.ChevronSmallLeftIcon,
                    }),
                }),
            t,
            (0, u.jsx)(i2.F, {
                children: (0, u.jsxs)(w.eB, {
                    className: X.QX,
                    children: [
                        (0, u.jsx)(eA.A, {
                            alpha2: S.alpha2,
                            countryCode: S.code.split(" ")[0],
                            className: X.SX,
                            label: K.intl.string(K.t.tUjnxr),
                            error: l_("login", g) ?? l_("email", g),
                            onChange: A,
                            setRef: P,
                            autoCapitalize: "none",
                            autoComplete: "username webauthn",
                            autoCorrect: "off",
                            spellCheck: "false",
                            value: o,
                            autoFocus: !G && !D && !a,
                            required: !0,
                        }),
                        (0, u.jsx)(w.pd, {
                            label: K.intl.string(K.t["CIGa+7"]),
                            error: l_("password", g),
                            onChange: j,
                            name: "password",
                            type: "password",
                            revealable: !0,
                            setRef: U,
                            autoComplete: "current-password",
                            spellCheck: "false",
                            autoFocus: G && !D && !a,
                            value: h,
                            required: !0,
                        }),
                        (0, u.jsx)("div", {
                            className: B()(X.SX, X.a5),
                            children: (0, u.jsx)(ec.Q, {
                                text: K.intl.string(K.t.wWIufs),
                                textVariant: "body-sm/normal",
                                onClick: () => {
                                    (null != P.current && P.current.focus(), N());
                                },
                            }),
                        }),
                        (0, u.jsx)("div", {
                            className: X.QB,
                            children: (0, u.jsx)(V.$, {
                                text: K.intl.string(K.t.dKhVQN),
                                fullWidth: !0,
                                type: "submit",
                                loading: y === L.aUe.LOGGING_IN,
                            }),
                        }),
                        !r &&
                            (0, u.jsx)("div", {
                                className: i3.Td,
                                children: (0, u.jsx)(ec.Q, {
                                    text: K.intl.string(K.t["/kpMDt"]),
                                    textVariant: "body-sm/normal",
                                    onClick: () => (0, i4.w)(x),
                                    disabled: T,
                                }),
                            }),
                        (0, u.jsxs)("div", {
                            className: X.a5,
                            children: [
                                (0, u.jsx)("span", { className: i3.Qt, children: K.intl.string(K.t.tmE73r) }),
                                (0, u.jsx)("span", {
                                    className: i3.Z8,
                                    children: (0, u.jsx)(ec.Q, {
                                        text: K.intl.string(K.t.pV8xeR),
                                        textVariant: "body-sm/normal",
                                        onClick: v,
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
    return null != n && n.state === L.elq.RESOLVING
        ? (0, u.jsx)(lf, {
              authBoxClassName: s,
              country: S,
              login: o,
              password: h,
              onLoginChange: A,
              onPasswordChange: j,
              loginRef: P,
              passwordRef: U,
          })
        : null != i
          ? i.state === lp.QB.RESOLVING
              ? (0, u.jsx)(lf, {
                    authBoxClassName: s,
                    country: S,
                    login: o,
                    password: h,
                    onLoginChange: A,
                    onPasswordChange: j,
                    loginRef: P,
                    passwordRef: U,
                })
              : (0, u.jsx)(i5, {
                    onSubmit: I,
                    tag: "form",
                    className: B()(s, i3.Sy),
                    children: () => [
                        (0, u.jsx)(i9.A, { guildTemplate: i }, "template"),
                        (0, u.jsx)(c.Fragment, { children: M }, "form-wrapper"),
                    ],
                })
          : R && !_
            ? (0, u.jsx)(lg, { onDismiss: () => E(!0), embedded: r })
            : (0, u.jsxs)("div", {
                  children: [
                      (0, u.jsx)(w.Ay, {
                          onSubmit: I,
                          tag: "form",
                          className: B()(s, { [i3.M0]: D }),
                          transparent: r,
                          expanded: !0,
                          children: (0, u.jsxs)(ek.B, {
                              direction: r ? "vertical" : "horizontal",
                              align: r ? "stretch" : "center",
                              gap: r ? 24 : 64,
                              children: [
                                  M,
                                  (0, u.jsx)(i4.A, {
                                      horizontal: r,
                                      onAuthenticateSuccess: O,
                                      conditionalMediationAbortController: x,
                                  }),
                              ],
                          }),
                      }),
                      D && (0, u.jsx)(lu, {}),
                  ],
              });
}
var lx = n(397404);
function lA(e) {
    let { loginSource: t, giftCodeSKUId: n, isEmbedded: i = !1 } = e,
        l = (0, f.cf)(
            [e$.default],
            () => ({ ticket: e$.default.getMFATicket(), methods: e$.default.getMFAMethods() }),
            [],
        ),
        s = c.useCallback(
            (e) => {
                let { mfaType: i, data: l, ticket: s } = e;
                return (
                    H._.dispatch(L.jej.WAVE_EMPHASIZE),
                    p.A.loginMFAv2({ code: l, ticket: s, mfaType: i, source: t, giftCodeSKUId: n })
                );
            },
            [t, n],
        );
    return (0, u.jsx)(w.Ay, {
        transparent: i,
        style: { padding: 0 },
        children: (0, u.jsx)(lx.t, {
            mfaFinish: s,
            mfaChallenge: l,
            onEarlyClose: () => {
                A.h.dispatch({ type: "LOGIN_RESET" });
            },
            embedded: i,
        }),
    });
}
var lj = n(511815),
    lI = n(139033),
    lN = n(884529),
    lv = n(952116),
    lC = n(491509),
    lS = n(913612),
    ly = n(933924);
function lT(e) {
    let {
        invite: t,
        guildTemplate: n,
        giftCode: i,
        location: l,
        redirectTo: s,
        transitionTo: r,
        authBoxClassName: a,
        isEmbedded: o = !1,
        loginSource: h,
        disableAutofocusOnDefaultForm: m,
    } = e;
    (0, lS.K)();
    let g = (0, f.bG)([e$.default], () => e$.default.isAuthenticated()),
        _ = (0, f.bG)([T.A], () => T.A.isHandoffAvailable()),
        E = (0, f.bG)([e$.default], () => e$.default.getLoginStatus()),
        A = i?.skuId ?? null,
        I = (0, f.bG)([iH.A], () => (null != A ? iH.A.get(A) : null)),
        {
            checkingHandoff: N,
            redirecting: v,
            login: C,
            password: S,
            phoneVerifyError: R,
            dismissedChooseAccount: O,
            setDismissedChooseAccount: k,
            errors: D,
            conditionalMediationAbortController: P,
            loginSource: U,
            loginOrSSO: B,
            handleLogin: V,
            handleIPAuthorize: M,
            handlePasswordReset: W,
            handleForgotPassword: Q,
            handleResendCode: q,
            handleReset: z,
            handleCancelAccountDeletion: Y,
            handleGotoRegister: $,
            loginReset: Z,
            onLoginChange: J,
            onPasswordChange: ee,
        } = (function (e) {
            let {
                    invite: t,
                    guildTemplate: n,
                    giftCode: i,
                    handoffAvailable: l,
                    authenticated: s,
                    transitionTo: r = eU.pX,
                    redirectTo: a,
                    location: o,
                    loginSource: h,
                } = e,
                [m, g] = c.useState(() => l),
                [f, _] = c.useState(() => s),
                [E, A] = c.useState(""),
                [j, I] = c.useState(() => {
                    let e = null != o ? (0, d.qg)(o.search) : {};
                    return e.email ?? e.login ?? "";
                }),
                [N, v] = c.useState(""),
                [C, S] = c.useState(!1),
                [T, b] = c.useState(null),
                [R, O] = c.useState(!1),
                [k] = c.useState(() => new AbortController()),
                [D, w] = c.useState({});
            ((0, lN.A)(w), !m || l || s || g(!1));
            let G = c.useMemo(() => {
                    if (null != h) return h;
                    if (null != i) return "gift";
                    if (null != n) return "guild_template";
                    if (null != t) {
                        if (null != t.guild) return "guild_invite";
                        if (null != t.channel) return "dm_invite";
                        if (null != t.inviter) return "friend_invite";
                    }
                    return null != a ? y(a) : null;
                }, [h, i, n, t, a]),
                P = null != i ? i.skuId : null,
                U = c.useCallback(
                    (e) => {
                        let t = null != e ? (0, d.qg)(e.search) : {};
                        if ((delete t.redirect_to, null != a)) {
                            if (eu(a))
                                return void (async function (e) {
                                    let t = (0, es.A)();
                                    try {
                                        var n;
                                        let i,
                                            l,
                                            s = (
                                                await x.Bo.post({
                                                    url: L.Rsh.HANDOFF,
                                                    body: { key: t },
                                                    oldFormErrors: !0,
                                                    rejectWithError: !0,
                                                })
                                            ).body.handoff_token,
                                            r =
                                                ((n = { urlString: e, handoffKey: t, handoffToken: s }),
                                                (i = new URL(n.urlString)),
                                                (l = `handoff_key=${encodeURIComponent(n.handoffKey)}&handoff_token=${encodeURIComponent(n.handoffToken)}`),
                                                "" !== i.hash ? (i.hash += `&${l}`) : (i.hash = `#${l}`),
                                                i.href);
                                        window.location.href = r;
                                    } catch (t) {
                                        window.location.href = e;
                                    }
                                })(a);
                            r(a);
                        } else if (null == t.service) r(L.BVt.APP);
                        else {
                            let e = window.location.protocol + window.GLOBAL_ENV.API_ENDPOINT + L.Rsh.SSO,
                                n = { ...t, token: e$.default.getToken() };
                            window.location.href = `${e}?${(0, d.As)(n)}`;
                        }
                    },
                    [a, r],
                ),
                B = c.useCallback(
                    function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                        e &&
                            null != t &&
                            (_(!0),
                            n
                                ? p.A.verifySSOToken("login", null).then(
                                      (e) => {
                                          e ? U(t) : _(!1);
                                      },
                                      () => U(t),
                                  )
                                : U(t));
                    },
                    [U],
                ),
                V = c.useCallback(() => {
                    (k.abort("Login state reset"), w({}), p.A.loginReset());
                }, [k]),
                M = c.useCallback(
                    async function (e) {
                        let { undelete: n } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        (e?.preventDefault(),
                            k.abort("Starting password login"),
                            H._.dispatch(L.jej.WAVE_EMPHASIZE),
                            w({}));
                        try {
                            await p.A.login({
                                login: E + j,
                                password: N,
                                undelete: n ?? C,
                                source: G,
                                giftCodeSKUId: P,
                                invite: t,
                            });
                        } catch (e) {
                            w((0, t7.p)(e));
                        }
                    },
                    [k, j, E, N, C, G, P, t],
                ),
                W = c.useCallback(
                    async (e) => {
                        let t = E + j;
                        w({});
                        try {
                            let { token: n } = await e_.A.verifyPhone(t, e, !1);
                            (await p.A.authorizeIPAddress(n), M());
                        } catch (e) {
                            null != e.body && null != e.body.message && b(e.body.message);
                        }
                    },
                    [E, j, M],
                ),
                Q = c.useCallback(
                    async (e) => {
                        b(null);
                        try {
                            let { token: t } = await e_.A.verifyPhone(E + j, e, !1);
                            r(L.BVt.RESET, { search: (0, d.As)({ token: t, from_login: "true" }) });
                        } catch (e) {
                            null != e.body && null != e.body.message && b(e.body.message);
                        }
                    },
                    [E, j, r],
                ),
                q = c.useCallback(
                    async (e) => {
                        null != e && e.preventDefault();
                        let t = E + j;
                        w({});
                        try {
                            H._.dispatch(L.jej.WAVE_EMPHASIZE);
                            let e = await p.A.forgotPassword(t);
                            if (!1 === e) return;
                            e === lj.D.ONE_TIME_LOGIN
                                ? (0, nK.qf)((e) => {
                                      let t = [
                                          {
                                              variant: "primary",
                                              text: K.intl.string(K.t.BddRzS),
                                              onClick: e.onClose,
                                              fullWidth: !0,
                                          },
                                      ];
                                      return (0, u.jsx)(nQ.a, {
                                          title: K.intl.string(K.t["6Ecyts"]),
                                          actions: t,
                                          ...e,
                                          children: (0, u.jsx)(F.E, {
                                              variant: "body-md/normal",
                                              children: K.intl.string(K.t.iAcrqV),
                                          }),
                                      });
                                  })
                                : (0, lI.A)({
                                      title: K.intl.string(K.t.f5Pi7A),
                                      subtitle: K.intl.format(K.t["6u5hQ9"], { email: t }),
                                  });
                        } catch (e) {
                            w((0, t7.p)(e));
                        }
                    },
                    [E, j],
                ),
                X = c.useCallback(() => {
                    e_.A.resendCode(E + j);
                }, [E, j]),
                z = c.useCallback((e) => {
                    (null != e && e.preventDefault(),
                        p.A.loginReset(),
                        v(""),
                        A(""),
                        I(""),
                        S(!1),
                        g(!1),
                        _(!1),
                        w({}));
                }, []),
                Y = c.useCallback(() => {
                    (S(!0), M(void 0, { undelete: !0 }));
                }, [M]),
                $ = c.useCallback(() => {
                    let e,
                        l = null != o ? (0, d.qg)(o.search) : {};
                    ("" !== j && (l.email = j),
                        null != t
                            ? ((l.mode = "register"), (e = L.BVt.INVITE(t.code)))
                            : null != i
                              ? ((l.mode = "register"), (e = L.BVt.GIFT_CODE(i.code)))
                              : null != n
                                ? (e = L.BVt.GUILD_TEMPLATE(n.code))
                                : null != a
                                  ? ((e = L.BVt.REGISTER), (l.redirect_to = a))
                                  : (e = L.BVt.REGISTER),
                        V(),
                        r(e, { search: (0, d.As)(l) }),
                        H._.dispatch(L.jej.WAVE_EMPHASIZE));
                }, [j, t, i, n, a, o, V, r]);
            return {
                checkingHandoff: m,
                redirecting: f,
                login: j,
                password: N,
                phoneVerifyError: T,
                dismissedChooseAccount: R,
                setDismissedChooseAccount: O,
                errors: D,
                conditionalMediationAbortController: k,
                loginSource: G,
                loginOrSSO: B,
                handleLogin: M,
                handleIPAuthorize: W,
                handlePasswordReset: Q,
                handleForgotPassword: q,
                handleResendCode: X,
                handleReset: z,
                handleCancelAccountDeletion: Y,
                handleGotoRegister: $,
                loginReset: V,
                onLoginChange: c.useCallback((e, t) => {
                    (I(e), A(t));
                }, []),
                onPasswordChange: c.useCallback((e) => {
                    v(e);
                }, []),
            };
        })({
            invite: t,
            guildTemplate: n,
            giftCode: i,
            handoffAvailable: _,
            authenticated: g,
            transitionTo: r,
            redirectTo: s,
            location: l,
            loginSource: h,
        });
    (0, i0.Ay)(() => {
        (_ && !g ? (0, j.ST)() : g && B(g, l, !0),
            b.default.track(
                L.HAw.LOGIN_VIEWED,
                {
                    location: null != t ? "Invite Login Page" : "Non-Invite Login Page",
                    login_source: U,
                    authenticated: g,
                    ...(null != I ? (0, lC.A)(I, !1, !1) : {}),
                    source: (0, eU.PR)(),
                },
                { flush: !0 },
            ),
            g || (0, ly.a)({ abortController: P, loginSource: U, giftCodeSKUId: A }),
            p.A.getLocationMetadata(),
            (0, G.d0)("login"));
    });
    let et = (0, i1.Ay)(g);
    c.useEffect(() => {
        let e = N && (_ || v);
        g && !1 === et && !e && (P.abort("Transitioning to authenticated state"), B(g, l));
    }, [g, _, et, v, N, P, B, l]);
    let en = l?.state?.passwordReset === !0;
    if (v || N) return (0, u.jsx)(w.Ay, { transparent: o, children: (0, u.jsx)(eD.y, {}) });
    if (_)
        return (0, u.jsxs)(w.Ay, {
            className: a,
            transparent: o,
            children: [
                (0, u.jsx)(w.CK, {}),
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.S6RMNA) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t.YZiJbh) }),
            ],
        });
    switch (E) {
        case L.aUe.LOGGING_IN_MFA_SMS:
        case L.aUe.MFA_SMS_STEP:
        case L.aUe.LOGGING_IN_MFA:
        case L.aUe.MFA_STEP:
            return (0, u.jsx)(lA, { loginSource: U, giftCodeSKUId: A, isEmbedded: o });
        case L.aUe.ACCOUNT_SCHEDULED_FOR_DELETION:
        case L.aUe.ACCOUNT_DISABLED:
            return (0, u.jsx)(i8, {
                loginStatus: E,
                authBoxClassName: a,
                transparent: o,
                onSubmit: z,
                onCancelAccountDeletion: Y,
            });
        case L.aUe.PHONE_IP_AUTHORIZATION:
            return (0, u.jsx)(w.Ay, {
                tag: "form",
                className: a,
                transparent: o,
                children: (0, u.jsx)(lv.A, {
                    title: K.intl.string(K.t.w55Oco),
                    subtitle: K.intl.format(K.t.CfRZBj, { onResendClick: q }),
                    error: R,
                    onSubmit: M,
                    onCancel: Z,
                }),
            });
        case L.aUe.PASSWORD_RECOVERY_PHONE_VERIFICATION:
            return (0, u.jsx)(w.Ay, {
                tag: "form",
                className: a,
                transparent: o,
                children: (0, u.jsx)(lv.A, {
                    title: K.intl.string(K.t["+xqy3d"]),
                    subtitle: K.intl.format(K.t.ef4uZ7, { onResendClick: q }),
                    error: R,
                    onSubmit: W,
                    onCancel: Z,
                }),
            });
        case L.aUe.LOGGING_IN:
        case L.aUe.NONE:
        default:
            return (0, u.jsx)(lE, {
                invite: t,
                guildTemplate: n,
                giftCode: i,
                authBoxClassName: a,
                isEmbedded: o,
                disableAutofocusOnDefaultForm: m,
                login: C,
                password: S,
                errors: D,
                loginSource: U,
                dismissedChooseAccount: O,
                setDismissedChooseAccount: k,
                conditionalMediationAbortController: P,
                onLoginChange: J,
                onPasswordChange: ee,
                handleLogin: V,
                handleForgotPassword: Q,
                handleGotoRegister: $,
                showPasswordResetNotice: en,
            });
    }
}
var lb = n(664294);
let lR = null,
    lL = "underage";
class lO extends f.Ay.Store {
    static displayName = "AgeGateStore";
    isUnderageAnonymous() {
        if (nP.isPlatformEmbedded && 1) {
            if (null != lR && lR + nn.bm > Date.now()) return !0;
        } else if (1) return null != lb.q(document.cookie)[lL];
        return !1;
    }
}
let lk = new lO(A.h, {
    AGE_GATE_PREVENT_UNDERAGE_REGISTRATION: function () {
        ((lR = Date.now()), (document.cookie = `${lL}=1;path=/`));
    },
    LOGIN_SUCCESS: function () {
        ((lR = null), (document.cookie = `${lL}=1;path=/;max-age=0`));
    },
});
var lD = n(509434),
    lw = n(121780),
    lG = n(970116);
let lP = function () {
    let e,
        t =
            null != (e = (0, f.bG)([lw.A], () => lw.A.getMinimumAge()))
                ? K.intl.formatToPlainString(K.t.Sn7icL, { minAge: e })
                : K.intl.string(K.t.r2AEw1);
    return (0, u.jsx)(w.Ay, {
        children: (0, u.jsxs)("div", {
            className: lG.hQ,
            children: [
                (0, u.jsx)(w.hE, { className: lG.DD, children: K.intl.string(K.t.nCB6Ga) }),
                (0, u.jsx)(w.tK, { className: lG.VA, children: K.intl.format(K.t.KQgoxG, { underageMessage: t }) }),
                (0, u.jsx)(V.$, {
                    icon: lD.LinkExternalSmallIcon,
                    text: K.intl.string(K.t.hvVgAZ),
                    onClick: () => window.open(n$.A.getArticleURL(L.MVz.AGE_GATE), "_blank"),
                    iconPosition: "end",
                }),
            ],
        }),
    });
};
(n(572520), n(827343), n(792251), n(253400), n(945041));
var lU = n(143133),
    lB = n(493527),
    lF = n(544395);
n(436317);
var lV = n(664490);
function lM(e) {
    let {
            initialEmail: t,
            invite: n,
            giftCode: i,
            guildTemplate: l,
            onApiErrors: s,
            onEmailChange: r,
            onGotoLogin: a,
            onRegister: o,
        } = e,
        [d, h] = c.useState(!1),
        [m, g] = c.useState(!1);
    function p(e) {
        b.default.track(L.HAw.REGISTER_INPUT_FOCUS, { field: e });
    }
    function _(e) {
        b.default.track(L.HAw.REGISTER_INPUT_BLUR, { field: e });
    }
    let E = (0, f.bG)([tJ.A], () => tJ.A.getAuthenticationConsentRequired()),
        x = (0, f.bG)([lF.A], () => lF.A.registrationUsernameSuggestion()),
        A = c.useRef(null),
        j = c.useRef(null),
        I = c.useRef(null),
        N = c.useRef(null),
        [v, C] = c.useState(t),
        [S, y] = c.useState(""),
        [T, R] = c.useState(""),
        [O, k] = c.useState(""),
        [D, G] = c.useState(null),
        [P, U] = t$(E),
        [M, W] = c.useState(!1),
        [Q, q] = tZ(),
        [z, Y] = c.useState({}),
        { message: $, email: Z, username: J, global_name: ee, password: et, date_of_birth: en } = z,
        [ei, el] = c.useState(null),
        [es, er] = c.useState(null),
        [ea, eo] = c.useState(null),
        [eu, ed] = c.useState(null),
        eh = null != E && P;
    !(function (e) {
        let { apiErrors: t, emailRef: n, usernameRef: i, globalNameRef: l, passwordRef: s } = e,
            r = (0, i1.Ay)(t);
        c.useEffect(() => {
            null == r ||
                (r !== t &&
                    (null != t.email || null != t.phone
                        ? n.current?.focus()
                        : null != t.username
                          ? i.current?.focus()
                          : null != t.global_name
                            ? l.current?.focus()
                            : null != t.password && s.current?.focus()));
        }, [t, r, n, i, l, s]);
    })({ apiErrors: z, emailRef: A, usernameRef: j, globalNameRef: I, passwordRef: N });
    let em = c.useCallback(async () => {
            let e = null != i ? i.skuId : null,
                t = t8.mZ.getState(),
                r = (0, ij.uJ)(x) ? null : T === x;
            (H._.dispatch(L.jej.WAVE_EMPHASIZE), W(!0), Y({}));
            try {
                (await ni({
                    email: v,
                    username: T,
                    globalName: S,
                    consent: P,
                    password: O,
                    invite: n?.code,
                    usedUsernameSuggestion: r,
                    guildTemplateCode: l?.code,
                    giftCodeSKUId: e,
                    birthday: D,
                    promoEmailConsent: t.required ? t : null,
                }),
                    o?.());
            } catch (t) {
                if ((W(!1), !(t instanceof t3.LG))) return;
                let e = (0, t7.W)(t);
                (Y(e), s?.(e), "number" == typeof e.retry_after && q(e.retry_after));
            }
        }, [i, l, n, v, s, o, x, T, S, O, D, P, q]),
        eg = c.useCallback(
            (e) => {
                if ((e?.preventDefault(), null == E)) return;
                let t = !1;
                (0 === v.length && (el(K.intl.string(K.t.EkokLy)), (t = !0)),
                    0 === T.length && (er(K.intl.string(K.t.EkokLy)), (t = !0)),
                    0 === O.length && (eo(K.intl.string(K.t.EkokLy)), (t = !0)),
                    null == D && (ed(K.intl.string(K.t.EkokLy)), (t = !0)),
                    t || em());
            },
            [v, T, O, D, E, em],
        ),
        ef = null;
    return (
        "string" == typeof $ && (ef = (0, u.jsx)(w.ME, { className: B()(X.QX, ns.gJ), children: $ })),
        (0, u.jsx)("form", {
            onSubmit: eg,
            children: (0, u.jsxs)(w.eB, {
                className: X.QX,
                children: [
                    (0, u.jsx)(w.pd, {
                        autoFocus: !0,
                        className: X.SX,
                        label: K.intl.string(K.t.dI4d4S),
                        name: "email",
                        value: v,
                        onChange: (e) => {
                            (C(e), r?.(e), el(0 === e.length ? K.intl.string(K.t.EkokLy) : null));
                        },
                        error: ei ?? tY(Z),
                        type: "email",
                        autoComplete: "username",
                        setRef: A,
                        required: !0,
                        onFocus: () => p("email"),
                        onBlur: () => _("email"),
                    }),
                    (0, u.jsx)(w.pd, {
                        label: K.intl.string((0, lU.dU)(K.t["9AjdkD"], lV.default.rbfW2g)),
                        className: X.SX,
                        name: "global_name",
                        value: S,
                        onChange: y,
                        error: tY(ee),
                        maxLength: 32,
                        autoComplete: "off",
                        setRef: I,
                        onFocus: () => {
                            (h(!0), p("global_name"));
                        },
                        onBlur: () => {
                            (h(!1), _("global_name"));
                        },
                    }),
                    (0, u.jsx)(nj, {
                        show: d,
                        top: -12,
                        bottom: 20,
                        children: (0, u.jsx)(F.E, {
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: K.intl.string(K.t["330TCc"]),
                        }),
                    }),
                    (0, u.jsxs)("div", {
                        onBlur: () => g(!1),
                        onFocus: () => {
                            (g(!0),
                                (async function () {
                                    S.length > 0 &&
                                        !lF.A.wasRegistrationSuggestionFetched(S) &&
                                        (await lB.A.fetchSuggestionsRegistration(S));
                                })());
                        },
                        tabIndex: -1,
                        children: [
                            (0, u.jsx)(w.pd, {
                                label: K.intl.string(K.t.TWzdWj),
                                className: X.SX,
                                name: "username",
                                value: T,
                                onChange: (e) => {
                                    (R(e.toLocaleLowerCase()), er(0 === e.length ? K.intl.string(K.t.EkokLy) : null));
                                },
                                error: es ?? tY(J),
                                autoComplete: "off",
                                setRef: j,
                                required: !0,
                                onFocus: () => p("username"),
                                onBlur: () => _("username"),
                            }),
                            (0, u.jsx)(nI, {
                                username: T,
                                suggestion: x,
                                globalName: S,
                                isUsernameFocused: m,
                                onClickSuggestion: () => {
                                    (j.current?.focus(), null != x && x.length > 0 && (R(x), er(null)));
                                },
                            }),
                        ],
                    }),
                    (0, u.jsx)(w.pd, {
                        label: K.intl.string(K.t["CIGa+7"]),
                        name: "password",
                        value: O,
                        onChange: (e) => {
                            (k(e), eo(0 === e.length ? K.intl.string(K.t.EkokLy) : null));
                        },
                        error: ea ?? tY(et),
                        type: "password",
                        revealable: !0,
                        autoComplete: "new-password",
                        setRef: N,
                        required: !0,
                        onFocus: () => p("password"),
                        onBlur: () => _("password"),
                    }),
                    (0, u.jsx)(nf.A, {
                        label: K.intl.string(K.t.rhBeKe),
                        wrapperClassName: ns.UJ,
                        name: "date_of_birth",
                        onChange: (e) => {
                            (G(e), null != e && ed(null));
                        },
                        error: eu ?? tY(en),
                        value: D,
                        required: !0,
                        onFocus: p,
                        onBlur: _,
                    }),
                    (0, u.jsx)(no, {}),
                    (0, u.jsx)(nr, { consent: P, consentRequired: E, onConsentChange: U }),
                    (0, u.jsx)(t2.m, {
                        text: !P && E ? K.intl.string(K.t.AY4IVA) : null,
                        children: (0, u.jsx)("div", {
                            className: X.QX,
                            children: (0, u.jsx)(V.$, {
                                text: K.intl.string(K.t["825cFy"]),
                                variant: "primary",
                                fullWidth: !0,
                                type: "submit",
                                loading: M,
                                disabled: !eh || Q,
                            }),
                        }),
                    }),
                    ef,
                    (0, u.jsx)("div", {
                        className: X.QX,
                        children: (0, u.jsx)(ec.Q, {
                            text: K.intl.string(K.t["1lWxux"]),
                            textVariant: "body-sm/normal",
                            onClick: a,
                        }),
                    }),
                ],
            }),
        })
    );
}
var lH = n(713654),
    lW = n(331722);
function lQ(e) {
    let { channel: t } = e,
        n = (0, lH._U)(t.type);
    return (0, u.jsxs)("div", {
        className: lW.Nj,
        children: [
            null != n ? (0, u.jsx)(n, { color: "currentColor", size: "custom", width: 20, height: 20 }) : null,
            (0, u.jsx)(F.E, { className: lW.dN, color: "none", variant: "body-sm/semibold", children: t.name }),
        ],
    });
}
function lK(e) {
    let { channel: t, guildScheduledEvent: n } = e;
    return (0, u.jsxs)("div", {
        className: lW.kL,
        children: [
            (0, u.jsx)(tO.Uq, { className: lW.II, guildId: n.guild_id, guildEvent: n, eventPreview: n }),
            (0, u.jsx)(tO.sC, { name: n.name, description: n.description, guildId: n.guild_id }),
            null != t && n.channel_id === t.id ? (0, u.jsx)(lQ, { channel: t }) : null,
        ],
    });
}
var lq = n(231698);
function lX(e) {
    let { guild: t, onlineCount: n } = e;
    if (null == t) return null;
    let i = eh.DY(t),
        { name: l, description: s } = i;
    return (0, u.jsxs)("div", {
        children: [
            (0, u.jsx)(ew.D, {
                variant: "heading-sm/medium",
                color: "text-muted",
                className: lq.CT,
                children: K.intl.string(K.t.Eabu1z),
            }),
            (0, u.jsxs)("div", {
                className: lq.EB,
                children: [
                    (0, u.jsx)(tW.Ay, {
                        mask: tW.Ay.Masks.SQUIRCLE,
                        width: 40,
                        height: 40,
                        children: (0, u.jsx)(tL.Ay, { guild: i, size: tL.Ay.Sizes.MEDIUM, active: !0 }),
                    }),
                    (0, u.jsxs)("div", {
                        className: lq.OA,
                        children: [
                            (0, u.jsx)(ew.D, { variant: "heading-xs/semibold", children: l }),
                            (0, u.jsxs)("div", {
                                className: lq.aH,
                                children: [
                                    (0, u.jsx)("div", { className: lq.Om }),
                                    null != n && n > 0
                                        ? (0, u.jsx)(F.E, {
                                              variant: "body-sm/normal",
                                              children: K.intl.format(K.t["LC+S+m"], { membersOnline: n }),
                                          })
                                        : null,
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != s &&
                "" !== s &&
                (0, u.jsx)(F.E, { color: "text-default", className: lq.CT, variant: "body-sm/normal", children: s }),
        ],
    });
}
function lz(e) {
    let { authBoxClassName: t, name: n, onNameChange: i } = e;
    return (0, u.jsxs)(w.Ay, {
        className: t,
        children: [
            (0, u.jsx)(i7.M, {}),
            (0, u.jsxs)(w.eB, {
                className: ns.y0,
                children: [
                    (0, u.jsx)(t2.m, {
                        text: K.intl.string(K.t["hBB85/"]),
                        position: "right",
                        children: (0, u.jsx)(w.pd, {
                            label: K.intl.string((0, lU.dU)(K.t["9AjdkD"], lV.default.rbfW2g)),
                            autoFocus: !0,
                            className: X.QB,
                            name: "username",
                            value: n,
                            placeholder: K.intl.string(K.t["09Q8yp"]),
                            onChange: i,
                            onFocus: () => {
                                b.default.track(L.HAw.REGISTER_INPUT_FOCUS, { field: "username" });
                            },
                            onBlur: () => {
                                b.default.track(L.HAw.REGISTER_INPUT_BLUR, { field: "username" });
                            },
                        }),
                    }),
                    (0, u.jsx)(F.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        className: B()(X.QX, ns.E2),
                        children: K.intl.format(K.t["KI+BSb"], { termsURL: L.X7G.TERMS, privacyURL: L.X7G.PRIVACY }),
                    }),
                    (0, u.jsx)("div", {
                        className: X.Ot,
                        children: (0, u.jsx)(V.$, {
                            text: K.intl.string(K.t["825cFy"]),
                            variant: "primary",
                            fullWidth: !0,
                            disabled: !0,
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: X.QX,
                        children: (0, u.jsx)(ec.Q, {
                            text: K.intl.string(K.t["1lWxux"]),
                            textVariant: "body-sm/normal",
                            disabled: !0,
                        }),
                    }),
                ],
            }),
        ],
    });
}
function lY(e) {
    let { consentRequired: t, consent: n, registering: i } = e,
        l = c.useMemo(() => null != t && n, [t, n]);
    return (0, u.jsx)(t2.m, {
        text: !n && t ? K.intl.string(K.t.AY4IVA) : null,
        children: (0, u.jsx)("div", {
            className: X.Ot,
            children: (0, u.jsx)(V.$, {
                text: K.intl.string(K.t["825cFy"]),
                variant: "primary",
                fullWidth: !0,
                type: "submit",
                loading: i,
                disabled: !l,
            }),
        }),
    });
}
function l$(e) {
    let { invite: t, authBoxClassName: n, hideInviteHeader: i = !1, onApiErrors: l, onGotoLogin: s, onRegister: r } = e,
        a = (0, f.bG)([tJ.A], () => tJ.A.getAuthenticationConsentRequired()),
        o = t?.guild_scheduled_event != null,
        d = c.useRef(null),
        h = null;
    h = i
        ? null
        : t?.guild_scheduled_event != null
          ? (0, u.jsx)(lK, { channel: t.channel, guildScheduledEvent: t.guild_scheduled_event })
          : (0, u.jsx)("div", { className: X.S3, children: (0, u.jsx)(i7.A, { invite: t, inUnclaimedFlow: !0 }) });
    let [m, g] = c.useState(""),
        [p, _] = c.useState(null),
        [E, x] = t$(a),
        [A, j] = c.useState(!1),
        [I, N] = c.useState({}),
        { username: v, global_name: C, date_of_birth: S } = I,
        [y, T] = tZ();
    c.useEffect(() => {
        null == p && d.current?.focus();
    }, [p, d]);
    let [R, O] = c.useState(null),
        [k, D] = c.useState(null),
        G = c.useCallback(async () => {
            (H._.dispatch(L.jej.WAVE_EMPHASIZE), j(!0), N({}));
            try {
                let e = await (function (e) {
                    let { invite: t = null, giftCodeSKUId: n = null, ...i } = e;
                    return ni({ ...i, invite: t, giftCodeSKUId: n });
                })({ consent: E, invite: t.code, globalName: m, birthday: p });
                r?.(e?.invite_join_deferred_code != null);
            } catch (t) {
                if ((j(!1), !(t instanceof t3.LG))) return;
                let e = (0, t7.W)(t);
                (N(e), l?.(e), "number" == typeof e.retry_after && T(e.retry_after));
            }
        }, [t, m, p, E, l, r, T, N, j]),
        P = c.useCallback(
            (e) => {
                if ((e?.preventDefault(), null === a)) return;
                let t = !1;
                (0 === m.length && (O(K.intl.string(K.t.EkokLy)), (t = !0)),
                    null == p && (D(K.intl.string(K.t.EkokLy)), (t = !0)),
                    t || G());
            },
            [m, p, a, G, O, D],
        );
    return t.state === L.elq.RESOLVING
        ? (0, u.jsx)(lz, { authBoxClassName: n, name: m, onNameChange: g })
        : (0, u.jsxs)("div", {
              children: [
                  (0, u.jsx)(w.Ay, {
                      tag: "section",
                      className: n,
                      children: (0, u.jsxs)("form", {
                          onSubmit: P,
                          children: [
                              h,
                              o ? (0, u.jsx)("div", { className: ns.yF }) : null,
                              (0, u.jsxs)(w.eB, {
                                  className: o ? void 0 : ns.y0,
                                  children: [
                                      (0, u.jsx)(t1.k, {
                                          helperText: K.intl.string(K.t["330TCc"]),
                                          label: K.intl.string((0, lU.dU)(K.t["9AjdkD"], lV.default.rbfW2g)),
                                          error: R ?? tY(C ?? v),
                                          autoFocus: !0,
                                          name: "global_name",
                                          value: m,
                                          placeholder: K.intl.string(K.t["09Q8yp"]),
                                          onChange: g,
                                          onFocus: () => {
                                              b.default.track(L.HAw.REGISTER_INPUT_FOCUS, { field: "global_name" });
                                          },
                                          onBlur: () => {
                                              b.default.track(L.HAw.REGISTER_INPUT_BLUR, { field: "global_name" });
                                          },
                                      }),
                                      (0, u.jsx)(nf.A, {
                                          label: K.intl.string(K.t.rhBeKe),
                                          wrapperClassName: ns.DC,
                                          name: "date_of_birth",
                                          onChange: (e) => {
                                              (_(e), null != e && D(null));
                                          },
                                          error: k ?? tY(S),
                                          value: p,
                                      }),
                                      (0, u.jsx)(nr, { consent: E, consentRequired: a, onConsentChange: x }),
                                      (0, u.jsx)(lY, { consentRequired: a, consent: E, registering: A }),
                                      (0, u.jsx)("div", {
                                          className: X.QX,
                                          children: (0, u.jsx)(ec.Q, {
                                              text: K.intl.string(K.t["1lWxux"]),
                                              textVariant: "body-sm/normal",
                                              onClick: s,
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  }),
                  null != t && o
                      ? (0, u.jsx)(w.Ay, {
                            className: X.QX,
                            children: (0, u.jsx)(lX, { guild: t.guild, onlineCount: t.approximate_presence_count }),
                        })
                      : null,
              ],
          });
}
n(100544);
var lZ =
    (((r = {}).IDENTITY = "identity"),
    (r.DISPLAY_NAME = "display_name"),
    (r.ACCOUNT_INFORMATION = "account_information"),
    (r.FULL = "full"),
    (r.AGE_GATE = "age_gate"),
    (r.INVITE = "invite"),
    (r.SMS_VERIFY = "sms_verify"),
    r);
function lJ(e) {
    let {
            authBoxClassName: t,
            giftCode: n,
            giftCodeSKU: i,
            guildTemplate: l,
            invite: s,
            hideInviteHeader: r = !1,
            location: a,
            redirectTo: o,
            onLoginStart: m,
            onRegister: g,
            transitionTo: _ = eU.pX,
        } = e,
        E = (0, f.bG)([tJ.A], () => tJ.A.getAuthenticationConsentRequired()),
        x = (0, f.bG)([e$.default], () => e$.default.isAuthenticated()),
        A = (0, f.bG)([lk], () => lk.isUnderageAnonymous()),
        j = (0, f.bG)([lc.A], () => lc.A.getHasLoggedInAccounts()),
        I = null != e.location ? (0, d.qg)(e.location.search) : {},
        [N, v] = c.useState(I.email ?? ""),
        [C, S] = c.useState({}),
        y = (0, i1.Ay)(x),
        T = (function (e, t, n) {
            if (null != e) return "gift";
            if (null != t) return "guild_template";
            if (null != n) {
                if (null != n.guild) return "guild_invite";
                else if (null != n.channel) return "dm_invite";
                else if (null != n.inviter) return "friend_invite";
            }
            return null;
        })(n, l, s),
        R = null != s && (null != s.guild || null != s.channel),
        O = null != s && null == s.guild && null == s.channel && null != s.inviter,
        k = c.useCallback(() => {
            x && (null != o ? _(o) : _(ed.A.defaultRoute));
        }, [x, o, _]);
    ((0, i0.Ay)(() => {
        (k(),
            b.default.track(
                L.HAw.REGISTER_VIEWED,
                {
                    location: null != s ? "Invite Register Page" : "Non-Invite Register Page",
                    registration_source: T,
                    ...(null != i ? (0, lC.A)(i, !1, !1) : {}),
                },
                { flush: !0 },
            ),
            null == E && p.A.getLocationMetadata(),
            (0, G.d0)("register"));
    }),
        c.useEffect(() => {
            x && !1 === y && ((0, nu.C)(nc.zY.ORGANIC_REGISTERED), k());
        }, [x, y, k]));
    let D = lZ.FULL;
    (A || null != C.date_of_birth ? (D = lZ.AGE_GATE) : R && (D = lZ.INVITE),
        (0, ld.A)(
            {
                type: h.ImpressionTypes.VIEW,
                name: h.ImpressionNames.USER_REGISTRATION,
                properties: { impression_group: h.ImpressionGroups.USER_REGISTRATION_FLOW, step: D },
            },
            {},
            [D],
        ));
    let P = c.useCallback(
        (e) => {
            let t,
                i = null != a ? (0, d.qg)(a.search) : {};
            (null != s
                ? (t = L.BVt.INVITE_LOGIN(s.code))
                : null != n
                  ? (t = L.BVt.GIFT_CODE_LOGIN(n.code))
                  : null != l
                    ? (t = L.BVt.GUILD_TEMPLATE_LOGIN(l.code))
                    : null != o
                      ? ((t = L.BVt.LOGIN), (i.redirect_to = o))
                      : ((t = L.BVt.LOGIN), "" !== N && (i = { email: N })),
                p.A.loginReset(),
                _(t, { search: (0, d.As)(i), source: "register" }),
                m?.(e),
                H._.dispatch(L.jej.WAVE_EMPHASIZE));
        },
        [N, s, n, l, o, a, m, _],
    );
    if (A || null != C.date_of_birth) return (0, u.jsx)(lP, {});
    if (null != s && R)
        return (0, u.jsx)(l$, {
            invite: s,
            authBoxClassName: t,
            hideInviteHeader: r,
            onApiErrors: S,
            onGotoLogin: P,
            onRegister: g,
        });
    let U = (0, u.jsx)(w.hE, { children: K.intl.string(K.t.wC4TlR) }, "title"),
        F = !1;
    null != l
        ? ((U = (0, u.jsx)(i9.A, { guildTemplate: l })), (F = !0))
        : null != n
          ? (U = (0, u.jsx)(iJ, { giftCode: n }))
          : !r &&
            null != s &&
            O &&
            s.state === L.elq.RESOLVED &&
            (U = (0, u.jsx)("div", { className: X.S3, children: (0, u.jsx)(i7.A, { invite: s, isRegister: !0 }) }));
    let M = (0, u.jsx)(lM, {
        initialEmail: I.email ?? "",
        invite: s,
        giftCode: n,
        guildTemplate: l,
        onApiErrors: S,
        onEmailChange: v,
        onGotoLogin: P,
        onRegister: g,
    });
    return F
        ? (0, u.jsx)(i5, {
              tag: "section",
              className: B()(t, ns.Sy),
              children: () => [
                  U,
                  (0, u.jsxs)(
                      "div",
                      {
                          className: ns.Uu,
                          children: [(0, u.jsx)(w.hE, { className: ns.lR, children: K.intl.string(K.t.wC4TlR) }), M],
                      },
                      "register-title",
                  ),
              ],
          })
        : (0, u.jsxs)(w.Ay, {
              tag: "section",
              className: t,
              children: [
                  j
                      ? (0, u.jsx)("div", {
                            className: ns.AX,
                            children: (0, u.jsx)(V.$, {
                                onClick: P,
                                variant: "secondary",
                                text: K.intl.string(K.t["1MrpWO"]),
                                icon: n2.ChevronSmallLeftIcon,
                                iconPosition: "start",
                            }),
                        })
                      : null,
                  U,
                  M,
              ],
          });
}
(f.Ay.initialize(), f.Ay.initialize());
class l0 extends c.PureComponent {
    state = { error: null, continueOnWeb: !1, currentUser: null, sentVerification: !1, fetchingUser: !1 };
    componentDidMount() {
        let { authenticated: e, isResolved: t } = this.props;
        (e && this.handleAuthenticated(), t || this.resolveGiftCode(), (0, G.d0)("gift_code"));
    }
    componentDidUpdate(e) {
        let { authenticated: t, isResolved: n } = this.props;
        (n || this.resolveGiftCode(),
            t && !e.authenticated && this.handleAuthenticated(),
            !t && e.authenticated && this.setState({ currentUser: null }));
    }
    handleAuthenticated() {
        let { currentUser: e } = this.state;
        (iw.Yq(), null == e && this.refreshUser());
    }
    refreshUser = () => {
        (this.setState({ fetchingUser: !0 }),
            nX
                .rQ({ withAnalyticsToken: !0 })
                .then((e) => this.setState({ currentUser: e, fetchingUser: !1 }))
                .catch(() => this.setState({ fetchingUser: !1 })));
    };
    get requiresVerification() {
        let { currentUser: e } = this.state;
        return null != e && !e.verified;
    }
    getCode() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props;
        return e.match.params.giftCode ?? "";
    }
    getMode() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props;
        return e.login ? "login" : "register";
    }
    getErrorMessage(e) {
        let { libraryApplication: t, sku: n } = this.props,
            { error: i } = this.state,
            l = null != i ? i.code : null;
        return l === L.t02.INVALID_GIFT_SELF_REDEMPTION || l === L.t02.INVALID_GIFT_SUBSCRIPTION_SELF_REDEMPTION
            ? K.intl.string(K.t.wa9h7F)
            : l === L.t02.INVALID_GIFT_REDEMPTION_OWNED && n?.productLine === L.EZt.COLLECTIBLES
              ? K.intl.string(K.t.mdLtb5)
              : null != t || l === L.t02.INVALID_GIFT_REDEMPTION_OWNED
                ? K.intl.format(K.t.PIdmg3, { libraryLink: L.BVt.APPLICATION_LIBRARY })
                : e.isClaimed || l === L.t02.INVALID_GIFT_REDEMPTION_EXHAUSTED
                  ? K.intl.string(K.t.ilcBeX)
                  : l === L.t02.INVALID_GIFT_REDEMPTION_FRAUD_REJECTED
                    ? K.intl.string(K.t.ypuSd8)
                    : void 0;
    }
    handleLogout = () => {
        let e = this.getCode();
        p.A.logout("gift_code", L.BVt.GIFT_CODE_LOGIN(e));
    };
    handleResendVerification = () => {
        (p.A.verifyResend(), this.setState({ sentVerification: !0 }));
    };
    handleAccept = async () => {
        let { transitionTo: e, giftCode: t } = this.props;
        if (null == t) throw Error("Trying to accept gift before resolve");
        let n = this.getCode();
        try {
            (this.setState({ error: null }), await _.Ay.redeemGiftCode({ code: n }), e(L.BVt.APP));
        } catch (e) {
            this.setState({ error: e });
        }
    };
    resolveGiftCode = () => {
        let { transitionTo: e } = this.props,
            t = this.getCode();
        _.Ay.resolveGiftCode(t, { withApplication: !0, withSubscriptionPlan: !0 })
            .then((n) => {
                null != n && null != n.giftCode.promotion && e(L.BVt.BILLING_PROMOTION_REDEMPTION(t));
            })
            .catch(_.Ay.reportUnexpectedGiftCodeError);
    };
    renderSpinner(e) {
        return (0, u.jsxs)(w.Ay, { children: [(0, u.jsx)(w.hE, { children: e }), (0, u.jsx)(w.CK, {})] });
    }
    renderExpiredInvite() {
        let { defaultRoute: e, transitionTo: t } = this.props;
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { className: B()(X.Ot, X.QB), children: K.intl.string(K.t.KPowgn) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t.j8734b) }),
                (0, u.jsx)("div", {
                    className: B()(X.eT, X.QB),
                    children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.fIv16B), fullWidth: !0, onClick: () => t(e) }),
                }),
                (0, u.jsx)(ec.Q, {
                    text: K.intl.string(K.t["/CjuXF"]),
                    textVariant: "body-sm/normal",
                    onClick: () => window.open(n$.A.getArticleURL(L.MVz.GIFTING), "_blank"),
                }),
            ],
        });
    }
    renderAppOpened() {
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.csrAMJ) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t["m1+IBn"]) }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, {
                        text: K.intl.string(K.t["qsI+EH"]),
                        fullWidth: !0,
                        onClick: () => this.setState({ continueOnWeb: !0 }),
                    }),
                }),
            ],
        });
    }
    renderVerification(e) {
        let { sentVerification: t } = this.state;
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w._V, { src: n(792525), className: X.QB }),
                (0, u.jsx)(w.hE, { children: K.intl.format(K.t["ivLUf/"], { username: e.username }) }),
                (0, u.jsx)(w.tK, { className: X.QX, children: K.intl.string(K.t["8Su18+"]) }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, {
                        text: t ? K.intl.string(K.t.CMa9Rv) : K.intl.string(K.t.lm1UKt),
                        fullWidth: !0,
                        disabled: t,
                        onClick: this.handleResendVerification,
                    }),
                }),
                (0, u.jsx)("div", {
                    className: X.Ot,
                    children: (0, u.jsx)(ec.Q, {
                        text: K.intl.string(K.t.Po9eBQ),
                        textVariant: "body-sm/normal",
                        onClick: this.refreshUser,
                    }),
                }),
            ],
        });
    }
    renderAuthenticated(e, t, n) {
        let { transitionTo: i } = this.props,
            { error: l } = this.state,
            s = this.getErrorMessage(e),
            r = null == s && null != l;
        return (0, u.jsx)(l3, {
            sku: n,
            giftCodeCode: e.code,
            transitionTo: i,
            children: (0, u.jsx)(l2, {
                giftCode: e,
                currentUser: t,
                errorMessage: r ? iW.eN(l, t) : s,
                canRetry: r,
                onAccept: this.handleAccept,
                onLogout: this.handleLogout,
            }),
        });
    }
    render() {
        let {
                nativeAppState: e,
                sku: t,
                authenticated: n,
                giftCode: i,
                isResolved: l,
                isAccepting: s,
                transitionTo: r,
                location: a,
            } = this.props,
            { fetchingUser: o, continueOnWeb: c } = this.state;
        if (e === L.fAW.OPEN && !c) return this.renderAppOpened();
        if (e === L.fAW.OPENING) return this.renderSpinner(K.intl.string(K.t["Z+hCVU"]));
        if (s) return this.renderSpinner(K.intl.string(K.t.bhJseN));
        if (null == i) return l ? this.renderExpiredInvite() : this.renderSpinner(K.intl.string(K.t.b3lf1c));
        if (l) {
            if (n) {
                let e = this.state.currentUser;
                return o || null == e
                    ? this.renderSpinner(K.intl.string(K.t.bYb2nS))
                    : this.requiresVerification && null != e
                      ? this.renderVerification(e)
                      : this.renderAuthenticated(i, e, t);
            }
            return "login" === this.getMode()
                ? (0, u.jsx)(lT, { giftCode: i, transitionTo: r, location: a })
                : (0, u.jsx)(lJ, { giftCodeSKU: t, giftCode: i, transitionTo: r, location: a });
        }
        return null;
    }
}
let l1 = f.Ay.connectStores([id.A, iV.A, e$.default, iH.A, ed.A, iG.A], (e) => {
    let t = e.match.params.giftCode ?? "",
        n = id.A.get(t),
        i = null != n ? iH.A.get(n.skuId) : null;
    return {
        giftCode: n,
        sku: i,
        libraryApplication: null != i && n?.entitlementBranches != null ? iW.YI(n.entitlementBranches, i, iV.A) : null,
        authenticated: e$.default.isAuthenticated(),
        defaultRoute: ed.A.defaultRoute,
        isResolved: id.A.getIsResolved(t),
        isAccepting: id.A.getIsAccepting(t),
        libraryApplicationsFetched: iV.A.fetched,
        nativeAppState: iG.A.getState(t),
    };
})(l0);
function l2(e) {
    let { giftCode: t, currentUser: n, errorMessage: i, canRetry: l, onAccept: s, onLogout: r } = e,
        { isResolvingAgreement: a } = (0, iU.A)(t),
        o = (0, f.bG)([iM.A], () => (null != t.subscriptionPlanId ? iM.A.get(t.subscriptionPlanId) : null)),
        d = t.subscriptionPlan ?? o,
        h = null != i && !l;
    return (
        c.useEffect(() => {
            l && "string" == typeof i && iD.O.announce(i);
        }, [l, i]),
        (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(iJ, { giftCode: t }),
                (0, iP.mn)(t) &&
                    null != d &&
                    t.giftSubscriptionAgreement?.renews !== !1 &&
                    (0, u.jsx)(w.ME, {
                        className: X.Ot,
                        children: (0, u.jsx)(iB._, {
                            renews: t.giftSubscriptionAgreement?.renews,
                            interval: d.interval,
                        }),
                    }),
                (0, u.jsx)("div", {
                    className: X.eT,
                    children: (0, u.jsx)(V.$, {
                        text: K.intl.string(K.t.n6I6k4),
                        fullWidth: !0,
                        disabled: h,
                        loading: !h && a,
                        onClick: function () {
                            a || s();
                        },
                    }),
                }),
                null != i && (0, u.jsx)(w.tK, { className: X.QX, children: i }),
                (null == i || l) &&
                    (0, u.jsx)(w.ME, {
                        className: null != i ? X.Ot : X.QX,
                        children: K.intl.format(K.t.NYM08s, { userTag: to.Ay.getUserTag(n), onLogoutClick: r }),
                    }),
            ],
        })
    );
}
function l3(e) {
    let { sku: t, children: n, giftCodeCode: i, transitionTo: l } = e,
        s = (0, iF.bF)(t);
    return (c.useEffect(() => {
        null != i && s && l(L.BVt.APP_WITH_GIFT_CODE(i));
    }, [s, i, l]),
    s)
        ? (0, u.jsxs)(w.Ay, {
              children: [(0, u.jsx)(w.hE, { children: K.intl.string(K.t.b3lf1c) }), (0, u.jsx)(w.CK, {})],
          })
        : n;
}
var l8 = n(584265),
    l7 = n(833397),
    l4 = n(894778),
    l6 = n(315290),
    l5 = n(396574),
    l9 = n(838697);
f.Ay.initialize();
class se extends c.PureComponent {
    componentDidMount() {
        ((0, G.d0)("guildTemplate"),
            l5.VP || eZ.A.launch("discord://" + L.BVt.GUILD_TEMPLATE(this.props.code), () => void 0));
    }
    componentDidUpdate(e) {
        this.props.code !== e.code && eT.A.resolveGuildTemplate(this.props.code);
    }
    handleContinue = () => {
        let { defaultRoute: e, transitionTo: t } = this.props;
        t(e);
    };
    renderButton(e, t) {
        return l5.VP
            ? (0, u.jsx)("div", { className: X.eT, children: (0, u.jsx)(V.$, { text: e, fullWidth: !0, onClick: t }) })
            : (0, u.jsx)(w.KE, { className: X.eT });
    }
    renderSpinner(e) {
        return (0, u.jsxs)(w.Ay, { children: [(0, u.jsx)(w.hE, { children: e }), (0, u.jsx)(w.CK, {})] });
    }
    renderInvalidGuildTemplate() {
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { className: B()(X.Ot, X.QB), children: K.intl.string(K.t.C7ZRNw) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t.A6MwXE) }),
                this.renderButton(K.intl.string(K.t.fIv16B), this.handleContinue),
            ],
        });
    }
    renderAppOpened() {
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.csrAMJ) }),
                (0, u.jsx)(w.tK, { children: K.intl.string(K.t["m1+IBn"]) }),
                this.renderButton(K.intl.string(K.t.fIv16B), this.handleContinue),
            ],
        });
    }
    renderAuthenticatedOrDownload() {
        let { guildTemplate: e } = this.props;
        return (eQ()(null != e, "guild template must not be null"), e.state === lp.QB.RESOLVING)
            ? (0, u.jsx)(w.Ay, { className: l9.sL, children: (0, u.jsx)(l7.A, { guildTemplate: e }) })
            : (0, u.jsx)(st, { guildTemplate: e });
    }
    renderContinue() {
        return (0, u.jsxs)(w.Ay, {
            children: [
                (0, u.jsx)(w.hE, { children: K.intl.string(K.t.fOc4gn) }),
                this.renderButton(K.intl.string(K.t.fIv16B), this.handleContinue),
            ],
        });
    }
    render() {
        let { guildTemplate: e, nativeAppState: t, authenticated: n, transitionTo: i, location: l } = this.props;
        if (null == e) return this.renderSpinner(K.intl.string(K.t.ZTNur7));
        if (t === L.fAW.OPEN) return this.renderAppOpened();
        if (t === L.fAW.OPENING) return this.renderSpinner(K.intl.string(K.t["Z+hCVU"]));
        switch (e.state) {
            case lp.QB.RESOLVING:
                return this.renderSpinner(K.intl.string(K.t["Z+hCVU"]));
            case lp.QB.RESOLVED:
                if (n || !l5.VP) return this.renderAuthenticatedOrDownload();
                if (this.props.login) return (0, u.jsx)(lT, { guildTemplate: e, transitionTo: i, location: l });
                return (0, u.jsx)(lJ, {
                    guildTemplate: e,
                    transitionTo: i,
                    location: l,
                    onRegister: () => {
                        ((0, nu.C)(nc.zY.ORGANIC_REGISTERED_GUILD_TEMPLATE),
                            l4.A.flowStart(l6.do.ORGANIC_GUILD_TEMPLATES, l6.ju.NUF_STARTED));
                    },
                });
            case lp.QB.EXPIRED:
                return this.renderInvalidGuildTemplate();
            default:
                return null;
        }
    }
}
function st(e) {
    let { guildTemplate: t } = e,
        { form: n, handleSubmit: i } = (0, l8.A)(t, !1);
    l4.A.flowStep(l6.do.ORGANIC_GUILD_TEMPLATES, l6.jC.GUILD_CREATE);
    let l = (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(w.hE, { className: l9.wx, children: K.intl.string(K.t.UNFvtM) }),
            n,
            (0, u.jsx)("div", {
                className: l9.Tf,
                children: (0, u.jsx)(V.$, { text: K.intl.string(K.t.xr59t7), fullWidth: !0, onClick: i }),
            }),
        ],
    });
    return (0, u.jsx)(i5, {
        className: l9.sL,
        children: () => [
            (0, u.jsx)(i9.A, { guildTemplate: t }, "template"),
            (0, u.jsx)("div", { className: l9.KJ, children: l }, "contents"),
        ],
    });
}
function sn(e, t, n) {
    (e.preventDefault(),
        b.default.track(L.HAw.GUILD_TEMPLATE_APP_OPENED, {
            guild_template_code: t,
            guild_template_name: n.name,
            guild_template_description: n.description,
            guild_template_guild_id: n.sourceGuildId,
        }));
    let i = e$.default.getFingerprint(),
        l = null != i ? i : e$.default.getId();
    eT.A.openMobileApp(n.state === lp.QB.RESOLVED ? t : void 0, l);
}
function si(e) {
    let { code: t } = e,
        n = (0, f.bG)([ey.A], () => ey.A.getGuildTemplate(t));
    return (c.useEffect(() => {
        (0, G.d0)("guild_template_mobile");
    }, []),
    null == n || n.state === lp.QB.RESOLVING)
        ? (0, u.jsx)(w.Ay, { children: (0, u.jsx)(eD.y, {}) })
        : n.state === lp.QB.RESOLVED
          ? (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)(l7.A, { guildTemplate: n, tall: !0 }),
                    (0, u.jsx)("div", {
                        className: X.QX,
                        children: (0, u.jsx)(V.$, {
                            text: K.intl.string(K.t["a3Gl+e"]),
                            fullWidth: !0,
                            onClick: (e) => sn(e, t, n),
                        }),
                    }),
                ],
            })
          : (0, u.jsx)(e6, {
                text: K.intl.string(K.t["e/rZ2n"]),
                buttonCta: K.intl.string(K.t.HAvYn0),
                onClick: (e) => sn(e, t, n),
            });
}
(f.Ay.initialize(), n(938796));
var sl = n(821418),
    ss = n(665260),
    sr = n(362474),
    sa = n(695366),
    so = n(964486),
    su = n(656),
    sc = n(921037),
    sd = (((a = {}).IN_CONTENT = "in_content"), (a.BELOW_CONTENT = "below_content"), a);
let sh = (0, tC.mj)({
    name: "2026-09-silp-direct-to-discoverable",
    kind: "installation",
    defaultConfig: { placement: null },
    variations: { 0: { placement: null }, 1: { placement: "in_content" }, 2: { placement: "below_content" } },
});
var sm = (((o = {}).IN_CONTENT = "in_content"), (o.BELOW_CONTENT = "below_content"), o);
let sg = (0, tC.mj)({
    name: "2026-09-silp-app-opened-direct-to-discoverable",
    kind: "installation",
    defaultConfig: { placement: null },
    variations: { 0: { placement: null }, 1: { placement: "in_content" }, 2: { placement: "below_content" } },
});
var sf = n(320448),
    sp = n(975807),
    s_ = n(818348),
    sE = n(438865);
function sx(e) {
    let { inviteCode: t, guildId: n, className: i, belowContent: l = !1, location: s } = e;
    function r() {
        (b.default.track(
            L.HAw.INVITE_CTA_CLICKED,
            { action: "browse_other_servers", invite_code: t, guild_id: n, location: s },
            { flush: !0 },
        ),
            (0, sp.A)(s_.Tk.DISCOVER));
    }
    return l
        ? (0, u.jsx)("div", {
              className: B()(i, sE.B),
              children: (0, u.jsx)(V.$, {
                  text: K.intl.string(K.t["7itT3E"]),
                  onClick: r,
                  variant: "overlay-secondary",
                  icon: { type: "icon", asset: sf.ChevronSmallRightIcon },
                  iconPosition: "end",
                  size: "sm",
              }),
          })
        : (0, u.jsx)("div", {
              className: B()(i, X.Ot),
              children: (0, u.jsx)(V.$, {
                  text: K.intl.string(K.t["7itT3E"]),
                  onClick: r,
                  variant: "secondary",
                  fullWidth: !0,
              }),
          });
}
var sA = n(999527);
let sj = (0, tC.mj)({
    name: "2026-09-silp-desktop-app-upsell",
    kind: "user",
    defaultConfig: { label: null },
    variations: { 1: { label: "download_discord_app" }, 2: { label: "download_app" }, 3: { label: "get_discord" } },
});
var sI = n(930839),
    sN = n(53505);
f.Ay.initialize();
let sv = "register",
    sC = "login";
function sS(e) {
    let { message: t, onClick: n, invite: i, className: l, notice: s, secondaryAction: r } = e,
        a = i?.guild_scheduled_event != null,
        o = a ? "active" : "primary";
    return l5.VP
        ? (0, u.jsx)("div", {
              className: l ?? (a ? X.QX : X.eT),
              children: (0, u.jsxs)(ek.B, {
                  gap: 8,
                  children: [
                      s,
                      null == r
                          ? (0, u.jsx)(V.$, { text: t, onClick: n, variant: o, fullWidth: !0 })
                          : (0, u.jsxs)(Y.e, {
                                fullWidth: !0,
                                children: [
                                    (0, u.jsx)(V.$, { text: t, onClick: n, variant: o }),
                                    (0, u.jsx)(V.$, { text: r.text, onClick: r.onClick, variant: "secondary" }),
                                ],
                            }),
                  ],
              }),
          })
        : (0, u.jsx)(w.KE, { className: l ?? X.eT });
}
function sy(e) {
    let t = tb("InviteAccept");
    return (0, u.jsx)(sS, { ...e, message: tR(t) });
}
function sT(e) {
    let { invite: t, inviteKey: n, handleAccept: i, handleDefaultTransition: l, expirationLocation: s } = e,
        r = (0, f.bG)([te.A], () => (t.state === L.elq.ERROR ? te.A.getInviteError(n) : void 0)),
        a = t.guild_scheduled_event,
        o = r?.code === L.t02.INVALID_CANNOT_FRIEND_SELF,
        d = l5.VP && !o && tT(t),
        h = null == a ? (0, u.jsx)(sA.A, { invite: t, location: s }) : null,
        { label: m } = sj.useConfig({ location: "InviteAuthenticated" }),
        g = l5.VP && !nP.isPlatformEmbedded && !o;
    g && sj.getConfig({ location: "InviteAuthenticated.eligible" });
    let p =
        g && null != m
            ? {
                  text: (function (e) {
                      switch (e) {
                          case "download_discord_app":
                              return K.intl.string(K.t.jCQlbu);
                          case "download_app":
                              return K.intl.string(K.t["BK8LK+"]);
                          case "get_discord":
                              return K.intl.string(K.t.BjfDQq);
                      }
                  })(m),
                  onClick: function () {
                      (b.default.track(L.HAw.INVITE_CTA_CLICKED, {
                          action: "download_app",
                          invite_code: t.code,
                          guild_id: t.guild?.id,
                      }),
                          window.open((0, sN.SU)(), "_blank"),
                          b.default.track(L.HAw.DOWNLOAD_APP, {
                              platform: (0, sN.Vf)(),
                              ptb: !1,
                              released: !0,
                              referring_location: "Invite Landing Page",
                              qr_code: !1,
                          }));
                  },
              }
            : void 0;
    return (
        c.useEffect(() => {
            sI.A.requestDrain();
        }, []),
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsxs)(w.Ay, {
                    children: [
                        null != a
                            ? (0, u.jsx)(lK, { channel: t.channel, guildScheduledEvent: a })
                            : (0, u.jsx)(i7.A, { invite: t }),
                        null != r &&
                            (0, u.jsx)("div", {
                                className: X.QX,
                                role: "alert",
                                children: (0, u.jsxs)(F.E, {
                                    variant: "body-sm/medium",
                                    color: "text-feedback-critical",
                                    style: { display: "flex", alignItems: "center", gap: 4 },
                                    children: [
                                        (0, u.jsx)(sa.CircleErrorIcon, {
                                            size: "custom",
                                            width: 14,
                                            height: 14,
                                            color: "currentColor",
                                        }),
                                        " ",
                                        (0, t0.sp)(r.code),
                                    ],
                                }),
                            }),
                        d
                            ? (0, u.jsx)(sy, {
                                  invite: t,
                                  onClick: i,
                                  className: null != r ? X.QX : void 0,
                                  notice: h,
                                  secondaryAction: p,
                              })
                            : (0, u.jsx)(sS, {
                                  invite: t,
                                  message: K.intl.string(o ? K.t.fIv16B : K.t.ohMvm1),
                                  onClick: o ? l : i,
                                  className: null != r ? X.QX : void 0,
                                  notice: h,
                                  secondaryAction: p,
                              }),
                    ],
                }),
                null != a &&
                    null != t.guild &&
                    (0, u.jsx)(w.Ay, {
                        className: X.QX,
                        children: (0, u.jsx)(lX, { guild: t.guild, onlineCount: t.approximate_presence_count }),
                    }),
            ],
        })
    );
}
function sb(e) {
    return l5.VP
        ? (0, u.jsx)(sR, { ...e })
        : (0, u.jsxs)(w.Ay, {
              children: [(0, u.jsx)(i7.A, { invite: e.invite }), (0, u.jsx)(w.KE, { className: X.eT })],
          });
}
function sR(e) {
    let { invite: t, inviteKey: n, rpcConnected: i, onContinue: l } = e,
        s = sg.useConfig({ location: "InviteAppOpened" }).placement;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)(i7.A, { invite: t }),
                    (0, u.jsx)("div", {
                        className: X.QX,
                        children: (0, u.jsx)(V.$, {
                            text: K.intl.string(K.t.UQvCf7),
                            onClick: function () {
                                (b.default.track(L.HAw.INVITE_CTA_CLICKED, {
                                    action: "open_app",
                                    invite_code: t.code,
                                    guild_id: t.guild?.id,
                                }),
                                    i ? E.Ay.openNativeAppModal(n) : E.Ay.openApp(n));
                            },
                            variant: "primary",
                            fullWidth: !0,
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: X.Ot,
                        children:
                            s === sm.IN_CONTENT
                                ? (0, u.jsx)(sx, {
                                      inviteCode: t.code,
                                      guildId: t.guild?.id,
                                      location: "InviteAppOpened",
                                  })
                                : (0, u.jsx)(V.$, {
                                      text: K.intl.string(K.t["2ixEBi"]),
                                      onClick: function () {
                                          (b.default.track(L.HAw.INVITE_CTA_CLICKED, {
                                              action: "continue_in_browser",
                                              invite_code: t.code,
                                              guild_id: t.guild?.id,
                                          }),
                                              l?.());
                                      },
                                      variant: "secondary",
                                      fullWidth: !0,
                                  }),
                    }),
                ],
            }),
            s === sm.BELOW_CONTENT &&
                (0, u.jsx)(sx, {
                    inviteCode: t.code,
                    guildId: t.guild?.id,
                    className: X.QX,
                    belowContent: !0,
                    location: "InviteAppOpened",
                }),
        ],
    });
}
function sL(e) {
    let { title: t } = e;
    return (0, u.jsxs)(w.Ay, { children: [(0, u.jsx)(w.hE, { children: t }), (0, u.jsx)(w.CK, {})] });
}
function sO(e) {
    let { banned: t, invite: n, handleDefaultTransition: i } = e,
        l = sh.useConfig({ location: "InviteInvalid" }).placement;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)(w.hE, { className: B()(X.Ot, X.QB), children: K.intl.string(K.t.kux01N) }),
                    (0, u.jsx)(w.tK, { children: t ? K.intl.string(K.t["5AkWAd"]) : K.intl.string(K.t["+qUJAj"]) }),
                    (0, u.jsx)(sS, { message: K.intl.string(K.t.fIv16B), onClick: i }),
                    l === sd.IN_CONTENT &&
                        (0, u.jsx)(sx, { inviteCode: n.code, guildId: n.guild?.id, location: "ExpiredInvite" }),
                    (0, u.jsx)("div", {
                        className: X.Ot,
                        style: { textAlign: "left" },
                        children: (0, u.jsx)(ec.Q, {
                            size: "sm",
                            textVariant: "body-sm/medium",
                            text: K.intl.string(K.t.urIwn4),
                            onClick: () => window.open(n$.A.getArticleURL(L.MVz.INVALID_INVITES), "_blank"),
                        }),
                    }),
                ],
            }),
            l === sd.BELOW_CONTENT &&
                (0, u.jsx)(sx, {
                    inviteCode: n.code,
                    guildId: n.guild?.id,
                    className: X.QX,
                    belowContent: !0,
                    location: "ExpiredInvite",
                }),
        ],
    });
}
function sk(e) {
    let { handleDefaultTransition: t } = e;
    return (0, u.jsxs)(w.Ay, {
        children: [
            (0, u.jsx)(w.hE, { children: K.intl.string(K.t.fOc4gn) }),
            (0, u.jsx)(sS, { message: K.intl.string(K.t.fIv16B), onClick: t }),
        ],
    });
}
var sD = n(334465);
let sw = (0, n(600975).C)({
    kind: "user",
    id: "2023-09_iar_dsa_webform",
    label: "Safety Experience Unauthenticated Report Form",
    defaultConfig: { enabled: !1 },
    treatments: [
        { id: 1, label: "EU user", config: { enabled: !0 } },
        { id: 2, label: "DSA E2E testing user", config: { enabled: !0 } },
    ],
});
f.Ay.initialize();
var sG = n(163050),
    sP = n(498206);
f.Ay.initialize();
var sU = n(701273);
function sB(e) {
    n.g.location.assign(e);
}
(f.Ay.initialize(), n(426620), f.Ay.initialize());
let sF = iC(lT),
    sV = iC(function (e) {
        let { transitionTo: t } = e,
            n = c.useCallback(
                (e) => {
                    let n;
                    ((n = (0, sD.B)(e, { path: L.BVt.CHANNEL(nW.pv.guildId(), nW.pv.channelId()) })),
                    +(n?.params?.channelId !== v.VV.ROLE_SUBSCRIPTIONS))
                        ? (t ?? eU.pX)(e)
                        : eU.bG(e);
                },
                [t],
            ),
            { isAuthenticated: i, loginStatus: l } = (0, f.cf)([e$.default], () => ({
                isAuthenticated: e$.default.isAuthenticated(),
                loginStatus: e$.default.getLoginStatus(),
            })),
            { location: s, redirectTo: r } = e,
            [a, o] = c.useState(i);
        function h(e) {
            let { handoffKey: t, handoffToken: n, handoffSource: i } = e;
            ((0, j.Qh)({ handoffKey: t, handoffToken: n, handoffSource: i }), o(!1));
        }
        return ((0, so.Ay)(() => {
            if (null != s) {
                let { handoff_key: e, handoff_token: t } = (0, d.qg)(s.search);
                if (null != e && null != t) {
                    let n = null != r ? y(r) : void 0;
                    a
                        ? p.A.logout("handoff", null).finally(() => {
                              h({ handoffKey: e, handoffToken: t, handoffSource: n });
                          })
                        : h({ handoffKey: e, handoffToken: t, handoffSource: n });
                }
            }
        }),
        a || l === L.aUe.LOGGING_IN)
            ? (0, u.jsx)(w.Ay, { children: (0, u.jsx)(eD.y, {}) })
            : (0, u.jsx)(lT, { ...e, transitionTo: n });
    }),
    sM = iC(function (e) {
        let { inviteKey: t, location: n, transitionTo: i, login: l } = e,
            s = c.useMemo(() => (0, eJ.m0)(t), [t]),
            r = (0, f.bG)([te.A], () => te.A.getInvite(t)),
            a = (0, f.bG)([te.A], () => te.A.isTransientResolveFailure(t)),
            o = (0, f.bG)([iG.A], () => iG.A.getState(s)),
            d = (0, f.bG)([e$.default], () => e$.default.isAuthenticated()),
            h = (0, f.bG)([ed.A], () => ed.A.defaultRoute),
            m = (0, f.bG)([lk], () => lk.isUnderageAnonymous()),
            g = (function (e) {
                let [t, n] = c.useState(!1);
                return (
                    c.useEffect(() => {
                        let e = !1;
                        return (
                            ev().then((t) => {
                                e || "denied" !== t || n(!0);
                            }),
                            () => {
                                e = !0;
                            }
                        );
                    }, []),
                    t || e === L.fAW.OPEN_FAIL
                );
            })(o),
            p = (function (e) {
                let [t, n] = c.useState(!1);
                return (
                    c.useEffect(() => {
                        let e = setTimeout(() => n(!0), 500);
                        return () => clearTimeout(e);
                    }, []),
                    !e && !t
                );
            })(g),
            [_, x] = c.useState(!1);
        c.useLayoutEffect(() => {
            (o === L.fAW.OPEN || r?.state === L.elq.APP_OPENED) && x(!0);
        }, [r?.state, o]);
        let j = l ? sC : sv,
            I = c.useCallback((e) => E.Ay.getInviteContext(e, r), [r]),
            N = c.useCallback(
                (e) => {
                    null != r &&
                        (null != r.channel || e?.channel != null) &&
                        (r.guild?.id != null
                            ? E.Ay.transitionToInviteOnboarding(e ?? r, { transitionTo: i })
                            : E.Ay.transitionToInvite(e ?? r, { transitionTo: i }));
                },
                [r, i],
            ),
            v = c.useCallback(() => {
                (b.default.track(L.HAw.INVITE_CTA_CLICKED, {
                    action: "accept_invite",
                    invite_code: r?.code,
                    guild_id: r?.guild?.id,
                }),
                    E.Ay.acceptInvite({
                        inviteKey: t,
                        context: I(L.S3d.INVITE),
                        skipOnboarding: !0,
                        callback: (e) => {
                            (el(e), null != e.channel && (g ? N(e) : E.Ay.openApp(t, e.channel.id)));
                        },
                    }).catch((e) => {
                        (0, su.mX)(e?.code);
                    }));
            }, [t, I, r?.code, r?.guild?.id, g, N]),
            C = c.useCallback(() => {
                i(h);
            }, [h, i]);
        ((0, so.Ay)(() => {
            let e = e$.default.getAnalyticsToken();
            if (
                (null != e
                    ? A.h.dispatch({ type: "SET_ANALYTICS_TOKEN", analyticsToken: e, userId: e$.default.getId() })
                    : e$.default.isAuthenticated() && nX.rQ({ withAnalyticsToken: !0 }).catch(L.tEg),
                b.default.track(L.HAw.INVITE_VIEWED, { invite_code: t }, { flush: !0 }),
                (0, G.d0)("invite"),
                l5.VP || eZ.A.launch("discord://" + L.BVt.INVITE(t), () => void 0),
                !l && m)
            ) {
                let { baseCode: e } = (0, eJ.y$)(t);
                (0, eU.bG)(L.BVt.INVITE_LOGIN(e));
            }
        }),
            c.useEffect(() => {
                r?.state === L.elq.APP_NOT_OPENED && N();
            }, [r?.state, N]));
        let S = c.useRef(!1),
            y = c.useCallback((e) => {
                S.current = !0 === e;
            }, []);
        if (
            (!(function (e) {
                let {
                        invite: t,
                        inviteKey: n,
                        authenticated: i,
                        nativeAppState: l,
                        mode: s,
                        getAcceptInviteContext: r,
                        handleContinue: a,
                        transitionTo: o,
                        joinDeferredRef: u,
                    } = e,
                    d = (0, i1.Ay)(i),
                    h = (0, i1.Ay)(l);
                (c.useEffect(() => {
                    if (s === sC && i && !1 === d) {
                        let e = e$.default.getFingerprint();
                        if (null != e) {
                            let i = (0, eY.d)(e);
                            b.default.track(L.HAw.INVITE_LOGIN_SUCCESSFUL, {
                                invite_code: (0, eJ.m0)(n),
                                guild_id: t?.guild?.id,
                                channel_id: t?.channel?.id,
                                inviter_id: t?.inviter?.id,
                                prev_user_id: i,
                            });
                        }
                        E.Ay.acceptInvite({
                            inviteKey: n,
                            context: r(L.S3d.INVITE),
                            skipOnboarding: !0,
                            callback: a,
                        }).catch((e) => {
                            (0, su.mX)(e?.code);
                        });
                    }
                }, [i, d, s, r, a, t, n]),
                    c.useEffect(() => {
                        if (null != t && s === sv && i && !1 === d) {
                            let { channel: e } = t;
                            if (null != e)
                                if (((0, nu.C)(nc.zY.INVITE_UNCLAIMED), null != t.guild)) {
                                    let e = (0, ss.Lt)(t.flags ?? 0, sl.Q.IS_APPLICATION_BYPASS),
                                        n =
                                            t.guild.features?.includes(
                                                L.GuildFeatures.MEMBER_VERIFICATION_GATE_ENABLED,
                                            ) &&
                                            t.guild.features?.includes(
                                                L.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL,
                                            );
                                    u.current || e || !n
                                        ? E.Ay.transitionToInviteOnboarding(t, { transitionTo: o })
                                        : o(L.BVt.GUILD_MEMBER_VERIFICATION(t.guild.id));
                                } else E.Ay.transitionToInvite(t, { transitionTo: o });
                        }
                    }, [t, i, d, o, s, n, u]),
                    c.useEffect(() => {
                        null == t ||
                            (l !== h &&
                                (l === L.fAW.OPEN
                                    ? b.default.track(
                                          L.HAw.INVITE_APP_INVOKED,
                                          {
                                              invite_code: (0, eJ.m0)(n),
                                              guild_id: t.guild?.id,
                                              channel_id: t.channel?.id,
                                              inviter_id: t.inviter?.id,
                                              user_is_member: null != t.guild && null != e9.A.getGuild(t.guild.id),
                                              size_total: t.approximate_member_count,
                                              invite_type: null != t.type ? tS.Xd[t.type] : void 0,
                                          },
                                          { flush: !0 },
                                      )
                                    : l === L.fAW.OPEN_FAIL &&
                                      b.default.track(L.HAw.INVITE_APP_INVOKE_FAILED, {
                                          invite_code: (0, eJ.m0)(n),
                                          reason: "rpc_failed",
                                          invite_type: null != t.type ? tS.Xd[t.type] : void 0,
                                      })));
                    }, [t, l, h, n]));
            })({
                invite: r,
                inviteKey: t,
                authenticated: d,
                nativeAppState: o,
                mode: j,
                getAcceptInviteContext: I,
                handleContinue: N,
                transitionTo: i,
                joinDeferredRef: S,
            }),
            null == r)
        )
            return null;
        let T = o === L.fAW.OPEN;
        if (_ || T || r.state === L.elq.APP_OPENED)
            return (0, u.jsx)(sb, { invite: r, inviteKey: t, rpcConnected: T, onContinue: N });
        let { state: R } = r;
        if (R === L.elq.APP_NOT_OPENED) return (0, u.jsx)(sk, { handleDefaultTransition: C });
        if ([L.elq.RESOLVING, L.elq.ACCEPTING, L.elq.APP_OPENING].includes(R)) {
            let e =
                R === L.elq.ACCEPTING ? K.intl.string(K.t["6wsY16"]) : (L.elq.RESOLVING, K.intl.string(K.t["Z+hCVU"]));
            return (0, u.jsx)(sL, { title: e });
        }
        if (R === L.elq.EXPIRED) return (0, u.jsx)(sO, { banned: !1, invite: r, handleDefaultTransition: C });
        if (R === L.elq.BANNED) return (0, u.jsx)(sO, { banned: !0, invite: r, handleDefaultTransition: C });
        if (R === L.elq.RESOLVED) {
            if (d && (0, ss.Lt)(r.flags ?? 0, sl.Q.IS_GUEST_INVITE))
                return (
                    E.Ay.openApp(t),
                    sr.u.set(sc.B, t),
                    (0, u.jsx)(sb, { invite: r, inviteKey: t, rpcConnected: T, onContinue: () => i(L.BVt.APP) })
                );
            if (null != r.type && tS.uR.has(r.type) && p)
                return (0, u.jsx)(sL, { title: K.intl.string(K.t["Z+hCVU"]) });
            if (!d && l5.VP)
                return j === sC
                    ? (0, u.jsx)(lT, { invite: r, transitionTo: i, location: n })
                    : (0, u.jsx)(lJ, {
                          invite: r,
                          onLoginStart: function () {
                              b.default.track(L.HAw.INVITE_LOGIN, {
                                  invite_code: r?.code,
                                  guild_id: r?.guild?.id,
                                  channel_id: r?.channel?.id,
                                  inviter_id: r?.inviter?.id,
                              });
                          },
                          onRegister: y,
                          location: n,
                          transitionTo: i,
                      });
        }
        return a
            ? (0, u.jsxs)(w.Ay, {
                  children: [
                      (0, u.jsxs)("div", {
                          role: "alert",
                          children: [
                              (0, u.jsx)(w.hE, { children: K.intl.string(K.t.mDFGFj) }),
                              (0, u.jsx)(w.tK, { children: K.intl.string(K.t.fEptJP) }),
                          ],
                      }),
                      (0, u.jsx)(sS, {
                          message: K.intl.string(K.t["7NqTJn"]),
                          onClick: () => window.location.reload(),
                      }),
                  ],
              })
            : R === L.elq.RESOLVED || R === L.elq.ERROR
              ? (0, u.jsx)(sT, {
                    invite: r,
                    inviteKey: t,
                    handleAccept: v,
                    handleDefaultTransition: C,
                    expirationLocation: d ? "InvitePage" : void 0,
                })
              : null;
    }),
    sH = iC(function (e) {
        let t = {
            guildTemplate: (0, f.bG)([ey.A], () => ey.A.getGuildTemplate(e.code)),
            nativeAppState: (0, f.bG)([iG.A], () => iG.A.getState(e.code)),
            authenticated: (0, f.bG)([e$.default], () => e$.default.isAuthenticated()),
            defaultRoute: (0, f.bG)([ed.A], () => ed.A.defaultRoute),
        };
        return (0, u.jsx)(se, { ...e, ...t });
    }),
    sW = iC(l1),
    sQ = iC(function (e) {
        let { inviteKey: t, transitionTo: n } = e,
            i = (0, f.bG)([te.A], () => te.A.getInvite(t));
        return (
            c.useEffect(() => {
                let e = e$.default.getAnalyticsToken();
                (null != e &&
                    A.h.dispatch({ type: "SET_ANALYTICS_TOKEN", analyticsToken: e, userId: e$.default.getId() }),
                    (0, G.d0)("invite_mobile"),
                    b.default.track(L.HAw.INVITE_VIEWED, { invite_code: t }, { flush: !0 }));
            }, []),
            (0, u.jsx)(nw, {
                invite: i,
                onAcceptInvite: function (e) {
                    ny(e, t, i);
                },
                onOpenAppAfterRegistration: function (e) {
                    ny(e, t, i, { didRegister: !0 });
                },
                transitionTo: n,
            })
        );
    }),
    sK = iC(lJ),
    sq = iC(function (e) {
        let { location: t, transitionTo: i = eU.pX } = e,
            [l, s] = c.useState("submitting");
        function r() {
            return eq().os?.family === "Android" || eq().os?.family === "iOS"
                ? null
                : (0, u.jsx)(V.$, {
                      text: K.intl.string(K.t.dKhVQN),
                      fullWidth: !0,
                      onClick: () => i(L.BVt.LOGIN, { source: "authorizeIPAdress" }),
                  });
        }
        if (
            ((0, so.Ay)(() => {
                (0, G.d0)("authorize_ip");
                let e = (0, em.A)(t);
                null == e
                    ? s("failed")
                    : (async function () {
                          if (null != e)
                              try {
                                  (await p.A.authorizeIPAddress(e), s("succeeded"));
                              } catch (e) {
                                  s("failed");
                              }
                      })();
            }),
            "failed" === l)
        )
            return (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)("img", { alt: "", src: n(792009), className: X.SX }),
                    (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t["f/54az"]) }),
                    (0, u.jsx)(w.tK, { className: X.C2, children: K.intl.string(K.t.i3ehMr) }),
                    r(),
                ],
            });
        if ("succeeded" === l) {
            let e = r();
            return (0, u.jsxs)(w.Ay, {
                contentClassName: sP.oe,
                children: [
                    (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.iG0SlK) }),
                    (0, u.jsxs)(ek.B, {
                        gap: 40,
                        children: [(0, u.jsx)(w.tK, { children: K.intl.string(K.t["Elv+qt"]) }), e],
                    }),
                ],
            });
        }
        return (0, u.jsxs)(w.Ay, {
            children: [(0, u.jsx)(w.CK, {}), (0, u.jsx)(w.hE, { children: K.intl.string(K.t["9exy+V"]) })],
        });
    }),
    sX = iC(function (e) {
        let { location: t } = e,
            [i, l] = c.useState("submitting");
        return (c.useEffect(() => {
            (0, G.d0)("authorize_payment");
            let e = (0, em.A)(t);
            null == e
                ? l("failed")
                : (async function () {
                      if (null != e)
                          try {
                              (await p.A.authorizePayment(e), l("succeeded"));
                          } catch (e) {
                              l("failed");
                          }
                  })();
        }, [t]),
        "failed" === i)
            ? (0, u.jsxs)(w.Ay, {
                  children: [
                      (0, u.jsx)("img", { alt: "", src: n(678985), className: X.SX }),
                      (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.GHRpue) }),
                      (0, u.jsx)(w.tK, { className: X.C2, children: K.intl.string(K.t["1nO55v"]) }),
                  ],
              })
            : "succeeded" === i
              ? (0, u.jsxs)(w.Ay, {
                    children: [
                        (0, u.jsx)("img", { alt: "", src: n(586430), className: X.SX }),
                        (0, u.jsx)(w.hE, { className: X.QB, children: K.intl.string(K.t.ihHX53) }),
                        (0, u.jsx)(w.tK, { className: X.C2, children: K.intl.string(K.t["pGPCv+"]) }),
                    ],
                })
              : (0, u.jsxs)(w.Ay, {
                    children: [(0, u.jsx)(w.CK, {}), (0, u.jsx)(w.hE, { children: K.intl.string(K.t.T3vC7n) })],
                });
    }),
    sz = iC(function (e) {
        let { location: t, transitionTo: n = sB } = e,
            [i, l] = c.useState("submitting"),
            s = c.useRef(void 0);
        (0, so.Ay)(() => {
            (0, G.d0)("verify_email");
            let e = (0, em.A)(t);
            null == e
                ? l("failed")
                : (async function () {
                      if (null != e)
                          try {
                              let t = await p.A.verify(e);
                              (l("succeeded"), (s.current = t));
                          } catch (e) {
                              l("failed");
                          }
                  })();
        });
        let r = c.useCallback(() => {
                n(L.BVt.LOGIN, { source: "verify_email" });
            }, [n]),
            a = c.useCallback(() => {
                (b.default.track(L.HAw.VERIFY_ACCOUNT_APP_OPENED, { verifying_user_id: s.current }),
                    (0, sU.A)("verify_email"));
            }, []);
        return "failed" === i
            ? (0, u.jsx)(eP, {
                  title: K.intl.string(K.t["PCgG3+"]),
                  subtitle: K.intl.string(K.t.tQpeA3),
                  buttonText: K.intl.string(K.t.dKhVQN),
                  onButtonClick: r,
              })
            : "succeeded" === i
              ? (0, u.jsx)(eP, {
                    title: K.intl.string(K.t["dAfGb+"]),
                    buttonText: K.intl.string(K.t["uJWIj/"]),
                    onButtonClick: a,
                    image: (0, u.jsx)(eL, { alt: K.intl.string(K.t["dAfGb+"]) }),
                })
              : (0, u.jsx)(eP, {
                    title: K.intl.string(K.t["0c8+5n"]),
                    subtitle: K.intl.string(K.t.ULTCBE),
                    loading: !0,
                });
    }),
    sY = iC(function () {
        let [e, t] = c.useState(""),
            [i, l] = c.useState(""),
            [s, r] = c.useState(!1),
            [a, o] = c.useState(!1),
            [d, h] = c.useState(null),
            [m, g] = c.useState(null),
            p = (0, f.bG)([ex.A], () => ex.A.getCountryCode()),
            _ = p.code.split(" ")[0],
            E = (0, u.jsxs)(w.Ay, {
                children: [
                    (0, u.jsx)(w._V, { src: n(142041) }),
                    (0, u.jsxs)(w.hE, {
                        className: B()(X.QX, ej.Uu, ej.wq, ej.Hu),
                        children: [
                            K.intl.string(K.t.WWzQta),
                            (0, u.jsx)(ep.CircleCheckIcon, { size: "md", color: "currentColor", className: X.oY }),
                        ],
                    }),
                ],
            });
        return a
            ? E
            : (0, u.jsxs)(w.Ay, {
                  children: [
                      (0, u.jsx)(w.hE, { children: K.intl.string(K.t.o4JNrO) }),
                      (0, u.jsx)(w.tK, { className: X.Ot, children: K.intl.string(K.t.y0tVbq) }),
                      (0, u.jsxs)(w.eB, {
                          className: X.QX,
                          children: [
                              (0, u.jsx)(eA.A, {
                                  label: K.intl.string(K.t["eJnn0+"]),
                                  alpha2: p.alpha2,
                                  countryCode: _,
                                  value: e,
                                  autoComplete: "off",
                                  spellCheck: "false",
                                  onChange: t,
                                  forceMode: eE.Pd.PHONE,
                                  error: d,
                              }),
                              (0, u.jsx)(w.pd, {
                                  className: X.QX,
                                  label: K.intl.string(K.t.OdzNbm),
                                  value: i,
                                  onChange: l,
                                  maxLength: 6,
                                  error: m,
                              }),
                              (0, u.jsx)(ec.Q, {
                                  text: K.intl.string(K.t["5b60gi"]),
                                  onClick: async function () {
                                      try {
                                          await e_.A.resendCode(e);
                                      } catch (e) {
                                          g(e.body.message);
                                      }
                                  },
                              }),
                              (0, u.jsx)("div", {
                                  className: X.QX,
                                  children: (0, u.jsx)(V.$, {
                                      text: K.intl.string(K.t.i4jeWR),
                                      fullWidth: !0,
                                      onClick: async function () {
                                          r(!0);
                                          try {
                                              let { token: t } = await e_.A.verifyPhone(_ + e, i);
                                              (h(null), g(null), o(!0), e_.A.validatePhoneForSupport(t));
                                          } catch (e) {
                                              e.body.message
                                                  ? (h(null), g(e.body.message))
                                                  : (h(e.body.phone), g(e.body.code));
                                          } finally {
                                              r(!1);
                                          }
                                      },
                                      loading: s,
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
    }),
    s$ = iC(sG.A),
    sZ = iC(ik),
    sJ = iC(ef),
    s0 = iC(function (e) {
        let { location: t } = e,
            [n, i] = c.useState(!1),
            { verifySuccess: l, verifyErrors: s, redirectGuildId: r } = (0, f.bG)([eH], () => eH.getState());
        function a() {
            let e, t;
            ((e = (function (e) {
                let t = eq().os?.family;
                if ("Android" === t || "iOS" === t) {
                    let t = e$.default.getFingerprint(),
                        n = (0, ez.I_)();
                    return (
                        eQ()(null != e, "generateAppPath: guildId cannot be null"),
                        (0, ez.Ay)((0, eX.jN)(e), { utmSource: "verify_hub_email", fingerprint: t, attemptId: n })
                    );
                }
                return "discord://";
            })(r)),
                null != (t = (0, ez.X7)(e)) &&
                    b.default.track(L.HAw.DEEP_LINK_CLICKED, {
                        fingerprint: (0, eY.v)(t.fingerprint),
                        attempt_id: t.attemptId,
                        source: t.utmSource,
                    }),
                eZ.A.launch(e, (e) => {
                    e || (0, eU.bG)(ed.A.fallbackRoute);
                }),
                i(!0));
        }
        return (c.useEffect(() => {
            let e = (0, em.A)(t);
            (eO.A.verify(e), (0, G.d0)("verify_hub_email"));
        }, [t]),
        n)
            ? (0, u.jsx)(eP, {
                  title: K.intl.string(K.t.csrAMJ),
                  subtitle: K.intl.string(K.t["m1+IBn"]),
                  buttonText: K.intl.string(K.t.fIv16B),
                  onButtonClick: () => (0, eU.pX)(L.BVt.CHANNEL(r)),
              })
            : l
              ? (0, u.jsx)(eP, {
                    title: K.intl.string(K.t["dAfGb+"]),
                    buttonText: K.intl.string(K.t["uJWIj/"]),
                    onButtonClick: a,
                    image: (0, u.jsx)(eL, { alt: K.intl.string(K.t["dAfGb+"]) }),
                })
              : null != s
                ? (0, u.jsx)(eP, {
                      title: K.intl.string(K.t["PCgG3+"]),
                      subtitle: K.intl.string(K.t.tQpeA3),
                      buttonText: K.intl.string(K.t["uJWIj/"]),
                      onButtonClick: a,
                  })
                : (0, u.jsx)(eP, {
                      title: K.intl.string(K.t["0c8+5n"]),
                      subtitle: K.intl.string(K.t.ULTCBE),
                      loading: !0,
                  });
    }),
    s1 = iC(function (e) {
        let { match: t, location: n } = e;
        return (0, u.jsx)(iR, {
            match: t,
            location: n,
            attemptDeepLink: async function (e, t) {
                await (0, iy.W)(nM.XK.CHANNEL, {
                    guildId: e.params.guildId,
                    channelId: e.params.channelId,
                    messageId: e.params.messageId,
                    search: t.search,
                });
            },
        });
    }),
    s2 = iC(function (e) {
        let { match: t, location: n } = e;
        return (0, u.jsx)(iR, {
            match: t,
            location: n,
            attemptDeepLink: async function (e) {
                await (0, iy.W)(nM.XK.GAME_SHOP, {
                    guildId: e.params.guildId,
                    pageIndex: e.params.pageIndex,
                    skuId: e.params.skuId,
                    slug: e.params.slug,
                });
            },
        });
    }),
    s3 = iC(function (e) {
        let { match: t, location: n } = e;
        return (0, u.jsx)(iR, {
            match: t,
            location: n,
            attemptDeepLink: async function (e, t) {
                await (0, iy.W)(nM.XK.PICK_GUILD_SETTINGS, {
                    section: e.params.section,
                    subsection: e.params.subsection,
                    search: t.search,
                });
            },
        });
    }),
    s8 = iC(function (e) {
        let { location: t } = e,
            n = (0, f.bG)([e$.default], () => e$.default.isAuthenticated()),
            i = (0, f.bG)([eC.A], () => eC.A.hasLoadedExperiments),
            l = sw.useExperiment({ location: "RSL - Landing Page" }, { autoTrackExposure: !0 }).enabled,
            [s, r] = c.useState(!1),
            [a, o] = c.useState(K.intl.string(K.t["9exy+V"])),
            [d, h] = c.useState(!0);
        function m(e) {
            switch (e) {
                case L.t02.INVALID_FORM_BODY:
                case L.t02.DSA_RSL_REPORT_NOT_FOUND:
                    o(K.intl.string(K.t.bzXDfc));
                    break;
                case L.t02.DSA_RSL_ALREADY_REQUESTED:
                    o(K.intl.string(K.t.rV00wq));
                    break;
                case L.t02.DSA_RSL_LIMITED_TIME:
                    o(K.intl.string(K.t["0dI29h"]));
                    break;
                case L.t02.DSA_RSL_REPORT_INELIGIBLE:
                    o(K.intl.string(K.t["RGa/Gb"]));
                    break;
                default:
                    o(K.intl.string(K.t["0QLzfv"]));
            }
        }
        return (
            c.useEffect(() => {
                n
                    ? (h(!0),
                      nX
                          .rQ({ withAnalyticsToken: !0 })
                          .then(() => h(!1))
                          .catch(() => h(!1)))
                    : h(!1);
            }, [n]),
            c.useEffect(() => {
                i || l || p.A.getExperiments();
            }, [i, l]),
            c.useEffect(() => {
                (r(!0),
                    (async function (e) {
                        try {
                            let t = null != e ? await (0, nY.q)(e) : void 0;
                            null != t ? o(K.intl.string(K.t.e6mZMt)) : m(t.body?.code);
                        } catch (e) {
                            m(e.body?.code);
                        } finally {
                            r(!1);
                        }
                    })((0, em.A)(t)),
                    (0, G.d0)("report_second_look"));
            }, [t]),
            l &&
                !d &&
                (0, u.jsxs)(w.Ay, {
                    children: [(0, u.jsx)(w.hE, { className: X.QB, children: a }), s && (0, u.jsx)(eD.y, {})],
                })
        );
    }),
    s7 = iC(en),
    s4 = iC(function (e) {
        let { match: t, location: i } = e,
            l = (0, d.qg)(i.search).token,
            [s, r] = c.useState("loading"),
            a = c.useRef(!1),
            o = c.useCallback(async (e) => {
                try {
                    (b.default.track(L.HAw.ONE_TIME_LOGIN_ATTEMPTED, { source: "web_page" }),
                        await p.A.oneTimeLogin(e),
                        r("login_success"),
                        b.default.track(L.HAw.LOGIN_SUCCESSFUL, { source: "web_page", login_method: "one_time_login" }),
                        n.g.location.assign(L.BVt.APP));
                } catch (t) {
                    let e = t instanceof Error ? t.message : "Unknown error";
                    (b.default.track(L.HAw.ONE_TIME_LOGIN_ERROR, {
                        source: "web_page",
                        error_reason: "api_error",
                        error_message: e,
                    }),
                        r("error"));
                }
            }, []),
            h = c.useCallback((e) => {
                let t = e$.default.getFingerprint() ?? e$.default.getId(),
                    n = `discord://login/one-time?token=${encodeURIComponent(e)}`;
                eZ.A.launch(n, (e) => {
                    e
                        ? (b.default.track(L.HAw.DEEP_LINK_CLICKED, {
                              source: "web_page",
                              destination: "discord://login/one-time",
                              deep_link_provider: "protocol",
                              fingerprint: t,
                          }),
                          r("app_launched"))
                        : r("app_launch_not_supported");
                });
            }, []),
            g = c.useCallback(
                (e) => {
                    let t = e$.default.getFingerprint() ?? e$.default.getId(),
                        i = e$.default.getInstallationForTracking();
                    Promise.resolve()
                        .then(n.bind(n, 129014))
                        .then((n) => {
                            let { default: l } = n;
                            l.request(L.e$_.DEEP_LINK, {
                                type: nM.XK.ONE_TIME_LOGIN,
                                params: { token: e, fingerprint: t, installationId: i },
                            })
                                .then((n) => {
                                    n
                                        ? (b.default.track(L.HAw.DEEP_LINK_CLICKED, {
                                              source: "web_page",
                                              destination: "one_time_login_modal",
                                              deep_link_provider: "rpc",
                                              fingerprint: t,
                                          }),
                                          r("app_launched"))
                                        : h(e);
                                })
                                .catch(() => {
                                    h(e);
                                })
                                .then(() => l.disconnect());
                        });
                },
                [h],
            );
        if (
            (c.useEffect(() => {
                let e = null != l && "string" == typeof l,
                    t = m.Fr ? "mobile" : m.v1 ? "tablet" : (0, nP.xl)() ? "desktop_app" : "web";
                if ((b.default.track(L.HAw.ONE_TIME_LOGIN_PAGE_VIEWED, { has_token: e, device_type: t }), !e))
                    return void r("error");
                if (m.Fr || m.v1) {
                    let e = b.default.getSuperProperties()?.os;
                    b.default.track(L.HAw.ONE_TIME_LOGIN_APP_DETECTION_ATTEMPTED, {
                        detection_type: "mobile_ui_shown",
                        device_type: t,
                        platform: e,
                    });
                    return;
                }
                (0, nP.xl)() ? o(l) : a.current || ((a.current = !0), r("rpc_attempting"), g(l));
            }, [l, i, o, g]),
            m.Fr || m.v1)
        ) {
            let e = null == l || "string" != typeof l ? "missing_token" : "invalid_token";
            return (0, u.jsx)(nV, { token: l, hasError: "error" === s, errorReason: e });
        }
        if ((0, eU.MX)()) return null;
        if ("app_launched" === s)
            return (0, u.jsx)(nH, {
                title: K.intl.string(K.t.RvUUOy),
                subtitle: K.intl.string(K.t["5/lR0g"]),
                buttonText: K.intl.string(K.t["2ixEBi"]),
                buttonOnClick: () => {
                    (b.default.track(L.HAw.ONE_TIME_LOGIN_CONTINUE_IN_BROWSER_CLICKED, { previous_status: s }), o(l));
                },
            });
        if ("app_launch_not_supported" === s)
            return (0, u.jsx)(nH, {
                title: K.intl.string(K.t.qq4tjT),
                subtitle: K.intl.string(K.t.CVxYRo),
                buttonText: K.intl.string(K.t["2ixEBi"]),
                buttonOnClick: () => o(l),
            });
        if ("error" === s) {
            let e = null == l || "string" != typeof l ? "missing_token" : "invalid_token";
            return (0, u.jsx)(nH, {
                title: K.intl.string(K.t.RtCSr1),
                subtitle: K.intl.string(K.t["S+YjYJ"]),
                buttonText: K.intl.string(K.t.j3cG2p),
                buttonOnClick: () => {
                    (b.default.track(L.HAw.ONE_TIME_LOGIN_BACK_TO_LOGIN_CLICKED, { error_reason: e }),
                        (0, eU.pX)(L.BVt.LOGIN));
                },
            });
        }
        return (0, u.jsx)(w.Ay, { children: (0, u.jsx)(w.CK, {}) });
    });
class s6 extends c.PureComponent {
    state = { splash: null, redirectTo: null, backgroundId: null };
    hasTriggeredInviteResolve = !1;
    experimentFallbackTimeout = null;
    static getDerivedStateFromProps(e, t) {
        let { invite: n, location: i } = e,
            { backgroundId: l } = t,
            s = (0, d.qg)(i.search).redirect_to ?? null;
        (null == s || "" === s || s.startsWith(L.BVt.ME) || (!(0, g.e)(s) && !eu(s))) && (s = null);
        let r = null;
        if (null == n) r = (0, eI.u)(s);
        else {
            let { guild: e, target_application: t } = n;
            null != t
                ? null != l && (r = (0, ih.uD)(t.id, l, 1024))
                : null != e &&
                  "string" == typeof e.splash &&
                  (r = tt.Ay.getGuildSplashURL({ id: e.id, splash: e.splash }));
        }
        return { redirectTo: s, splash: r };
    }
    componentDidMount() {
        let { inviteKey: e, hasLoadedExperiments: t, isAuthenticated: n } = this.props;
        (null != e &&
            (!t && n && p.A.getExperiments(!0),
            null != e$.default.getInstallationForTracking() && (0, eS.fetchInstallationExperiments)(null),
            b.default.track(
                L.HAw.INVITE_OPENED,
                { invite_code: (0, eJ.m0)(e), load_time: ig.getTimeSinceNavigationStart() },
                { flush: !0 },
            )),
            t
                ? this.maybeResolveInvite()
                : null != e && (this.experimentFallbackTimeout = setTimeout(this.maybeResolveInvite, 2e3)),
            this.resolveGiftCode(),
            this.resolveGuildTemplate(),
            D.initialize(),
            (0, G.DC)());
    }
    componentDidUpdate(e) {
        (!e.hasLoadedExperiments && this.props.hasLoadedExperiments && this.maybeResolveInvite(),
            e.invite?.state !== this.props.invite?.state && this.maybeFetchApplicationSplash());
    }
    componentWillUnmount() {
        (null != this.experimentFallbackTimeout &&
            (clearTimeout(this.experimentFallbackTimeout), (this.experimentFallbackTimeout = null)),
            D.terminate());
    }
    maybeResolveInvite = () => {
        this.hasTriggeredInviteResolve ||
            null == this.props.inviteKey ||
            ((this.hasTriggeredInviteResolve = !0),
            null != this.experimentFallbackTimeout &&
                (clearTimeout(this.experimentFallbackTimeout), (this.experimentFallbackTimeout = null)),
            this.resolveInvite());
    };
    maybeFetchApplicationSplash() {
        let { invite: e } = this.props;
        if (e?.state === L.elq.RESOLVED) {
            let { target_application: t } = e;
            null != t &&
                (0, ih.RG)(t.id, ["embedded_splash"]).then((e) => {
                    let [t] = e;
                    return this.setState({ backgroundId: t });
                });
        }
    }
    async resolveInvite() {
        let { inviteKey: e } = this.props;
        if (null == e) return;
        let { invite: t } = await E.Ay.resolveInvite(e, L.S3d.INVITE, {
            withGames: !0,
            withGuildExperiments: m.Fr || m.v1,
        });
        if (null != t && (el(t), null != t.type && tS.uR.has(t.type))) {
            if ("denied" === (await ev()))
                return void b.default.track(L.HAw.INVITE_APP_INVOKE_FAILED, {
                    invite_code: (0, eJ.m0)(e),
                    reason: "lna_denied",
                    invite_type: tS.Xd[t.type],
                });
            E.Ay.openNativeAppModal(e);
        }
    }
    resolveGuildTemplate() {
        let { guildTemplateCode: e } = this.props;
        null != e &&
            (b.default.track(
                L.HAw.GUILD_TEMPLATE_OPENED,
                { guild_template_code: e, load_time: ig.getTimeSinceNavigationStart() },
                { flush: !0 },
            ),
            eT.A.resolveGuildTemplate(e),
            eT.A.openNativeAppModal(e));
    }
    resolveGiftCode() {
        let { giftCode: e } = this.props;
        null != e &&
            _.Ay.resolveGiftCode(e, { withApplication: !0, withSubscriptionPlan: !0 })
                .then((t) => {
                    null != t && null == t.giftCode.promotion && _.Ay.openNativeGiftCodeModal(e);
                })
                .catch(_.Ay.reportUnexpectedGiftCodeError);
    }
    render() {
        let { splash: e, redirectTo: t } = this.state,
            { inviteKey: n } = this.props;
        return (0, u.jsxs)(iS.A, {
            splash: e,
            children: [
                (0, u.jsx)(ei.A, { path: L.BVt.LOGIN_HANDOFF, render: (e) => (0, u.jsx)(sV, { ...e, redirectTo: t }) }),
                (0, u.jsx)(ei.A, { path: L.BVt.LOGIN_ONE_TIME, render: (e) => (0, u.jsx)(s4, { ...e }) }),
                (0, u.jsx)(ei.A, {
                    impressionName: h.ImpressionNames.USER_LOGIN,
                    path: L.BVt.LOGIN,
                    render: (e) => (0, u.jsx)(sF, { ...e, redirectTo: t }),
                }),
                (0, u.jsx)(ei.A, {
                    impressionName: h.ImpressionNames.USER_REGISTRATION,
                    path: L.BVt.REGISTER,
                    render: (e) => (0, u.jsx)(sK, { ...e, redirectTo: t }),
                }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.GIFT_CODE_LOGIN(":giftCode"),
                    render: (e) => (0, u.jsx)(sW, { login: !0, ...e, transitionTo: e.transitionTo ?? eU.pX }),
                }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.GIFT_CODE(":giftCode"),
                    render: (e) => (0, u.jsx)(sW, { ...e, transitionTo: e.transitionTo ?? eU.pX }),
                }),
                (0, u.jsx)(ei.A, {
                    path: [L.BVt.INVITE_LOGIN(":inviteCode"), L.BVt.INVITE(":inviteCode")],
                    render: (e) => {
                        let {
                                match: {
                                    params: { inviteCode: t },
                                    path: n,
                                },
                                location: i,
                                transitionTo: l = eU.pX,
                            } = e,
                            s = (0, eJ.fB)(t ?? "", i.search);
                        return m.Fr || m.v1
                            ? (0, u.jsx)(sQ, { inviteKey: s, transitionTo: l }, s)
                            : (0, u.jsx)(
                                  sM,
                                  {
                                      inviteKey: s,
                                      location: i,
                                      transitionTo: l,
                                      login: n === L.BVt.INVITE_LOGIN(":inviteCode"),
                                  },
                                  s,
                              );
                    },
                }),
                (0, u.jsx)(ei.A, {
                    path: [
                        L.BVt.GUILD_TEMPLATE_LOGIN(":guildTemplateCode"),
                        L.BVt.GUILD_TEMPLATE(":guildTemplateCode"),
                    ],
                    render: (e) => {
                        let {
                            match: {
                                params: { guildTemplateCode: t },
                                path: n,
                            },
                            location: i,
                            transitionTo: l = eU.pX,
                        } = e;
                        return m.Fr || m.v1
                            ? (0, u.jsx)(si, { code: t }, t)
                            : (0, u.jsx)(sH, {
                                  code: t ?? "",
                                  location: i,
                                  transitionTo: l,
                                  login: n === L.BVt.GUILD_TEMPLATE_LOGIN(":guildTemplateCode"),
                              });
                    },
                }),
                (0, u.jsx)(ei.A, { path: L.BVt.VERIFY, render: (e) => (0, u.jsx)(sz, { ...e }) }),
                (0, u.jsx)(ei.A, { path: L.BVt.VERIFY_HUB_EMAIL, render: (e) => (0, u.jsx)(s0, { ...e }) }),
                (0, u.jsx)(ei.A, { path: L.BVt.VERIFY_REQUEST, render: (e) => (0, u.jsx)(sY, { ...e }) }),
                (0, u.jsx)(ei.A, { path: L.BVt.DISABLE_EMAIL_NOTIFICATIONS, render: (e) => (0, u.jsx)(sZ, { ...e }) }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS,
                    render: (e) => (0, u.jsx)(sJ, { ...e }),
                }),
                (0, u.jsx)(ei.A, { path: L.BVt.AUTHORIZE_IP, render: (e) => (0, u.jsx)(sq, { ...e }) }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.REJECT_IP,
                    render: (e) => (0, u.jsx)(s$, { source: L.BVt.REJECT_IP, ...e }),
                }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.REJECT_MFA,
                    render: (e) => (0, u.jsx)(s$, { source: L.BVt.REJECT_MFA, ...e }),
                }),
                (0, u.jsx)(ei.A, { path: L.BVt.AUTHORIZE_PAYMENT, render: (e) => (0, u.jsx)(sX, { ...e }) }),
                (0, u.jsx)(ei.A, { path: L.BVt.RESET, render: (e) => (0, u.jsx)(s$, { source: L.BVt.RESET, ...e }) }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.PICK_GUILD_SETTINGS(":section?", ":subsection?"),
                    render: (e) => (0, u.jsx)(s3, { ...e }),
                }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.CHANNELS_GAME_SHOP(nW.pv.guildId(), ":pageIndex", ":skuId", ":slug?"),
                    render: (e) => (0, u.jsx)(s2, { ...e }),
                }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.CHANNEL(nW.pv.guildId(), nW.pv.channelId({ optional: !0 }), ":messageId?"),
                    render: (e) => (0, u.jsx)(s1, { ...e }),
                }),
                (0, u.jsx)(ei.A, { path: L.BVt.REPORT, render: () => (0, u.jsx)(ic, {}) }),
                (0, u.jsx)(ei.A, { path: L.BVt.REPORT_SECOND_LOOK, render: (e) => (0, u.jsx)(s8, { ...e }) }),
                (0, u.jsx)(ei.A, {
                    path: L.BVt.ACCOUNT_REVERT(":token"),
                    render: (e) => (0, u.jsx)(s7, { ...e, transitionTo: e.transitionTo ?? eU.pX }),
                }),
            ],
        });
    }
}
let s5 = f.Ay.connectStores([e$.default, te.A, id.A, eC.A, ey.A], (e) => {
    let { match: t, location: n } = e,
        i = t?.params?.inviteCode,
        l = null != i ? (0, eJ.fB)(i, n.search) : void 0,
        s = t?.params?.giftCode,
        r = t?.params?.guildTemplateCode;
    return {
        inviteKey: l,
        isAuthenticated: e$.default.isAuthenticated(),
        giftCode: s,
        guildTemplateCode: r,
        gift: null != s ? id.A.get(s) : null,
        invite: null != l ? te.A.getInvite(l) : null,
        guildTemplate: null != r ? ey.A.getGuildTemplate(r) : null,
        hasLoadedExperiments: eC.A.hasLoadedExperiments,
    };
})(s6);
