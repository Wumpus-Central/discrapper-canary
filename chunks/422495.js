(l.d(t, { default: () => li }), l(321073));
var n = l(477900),
    a = l(582128),
    i = l(731738),
    s = l(935462),
    r = l(430690),
    d = l(964486),
    u = l(149468),
    o = l(915089),
    c = l(913379),
    m = l(923531),
    h = l(17372),
    x = l(369053),
    g = l(2110),
    p = l(534514),
    _ = l(815021),
    v = l(683071),
    b = l(235986),
    j = l(834981),
    A = l(840387),
    f = l(403362),
    N = l(478437),
    S = l(873298),
    y = l(253932),
    E = l(792996);
let T = {
    getTitle: () => E.intl.string(E.t.vJOqMB),
    getDisabledTitle: () => E.intl.string(E.t["B5ZvY+"]),
    getDescription: () => E.intl.string(E.t["43UEUh"]),
    eligibleReportSubtypes: [h.TS.SUB_SPAM],
    eligibleChannelTypes: [N.r.DM, N.r.GROUP_DM],
    onApply: () => y.he.updateSetting(S.he.NON_FRIENDS),
    predicate: () => y.he.getSetting() === S.he.DISABLED,
};
var C = l(444802);
let I = {
    getTitle: () => E.intl.string(E.t.RVX1zT),
    getDisabledTitle: () => E.intl.string(E.t.SYkEBi),
    getDescription: () => E.intl.string(E.t.aqlmp8),
    eligibleReportSubtypes: [h.TS.SUB_GORE, h.TS.SUB_GLORIFYING_VIOLENCE],
    onApply: () =>
        (0, C.qY)(
            (function () {
                let { goreContentGuilds: e, goreContentFriendDm: t, goreContentNonFriendDm: l } = (0, C.T4)(),
                    n = {};
                return (
                    e === S.TO.SHOW && (n.goreContentGuilds = S.TO.BLUR),
                    t === S.TO.SHOW && (n.goreContentFriendDm = S.TO.BLUR),
                    l === S.TO.SHOW && (n.goreContentNonFriendDm = S.TO.BLUR),
                    n
                );
            })(),
        ),
    predicate: () => {
        let { goreContentGuilds: e, goreContentFriendDm: t, goreContentNonFriendDm: l } = (0, C.T4)();
        return e === S.TO.SHOW || t === S.TO.SHOW || l === S.TO.SHOW;
    },
};
var k = l(632119);
let M = {
        getTitle: () => E.intl.string(E.t["Gtck/t"]),
        getDisabledTitle: () => E.intl.string(E.t.E6UmXa),
        getDescription: () => E.intl.string(E.t.jcRSp6),
        eligibleReportSubtypes: [
            h.TS.SUB_CSAM,
            h.TS.SUB_LOLI,
            h.TS.SUB_NCP,
            h.TS.SUB_SEXUALLY_DEGRADING_CONTENT,
            h.TS.SUB_UNSOLICITED_PORN,
        ],
        onApply: () =>
            (0, k.Jz)(
                (function () {
                    let {
                            explicitContentGuilds: e,
                            explicitContentFriendDm: t,
                            explicitContentNonFriendDm: l,
                        } = (0, k.C$)(),
                        n = {};
                    return (
                        e === S.TO.SHOW && (n.explicitContentGuilds = S.TO.BLUR),
                        t === S.TO.SHOW && (n.explicitContentFriendDm = S.TO.BLUR),
                        l === S.TO.SHOW && (n.explicitContentNonFriendDm = S.TO.BLUR),
                        n
                    );
                })(),
            ),
        predicate: () => {
            let { explicitContentGuilds: e, explicitContentFriendDm: t, explicitContentNonFriendDm: l } = (0, k.C$)();
            return e === S.TO.SHOW || t === S.TO.SHOW || l === S.TO.SHOW;
        },
    },
    D = {
        [h.Wb.SAFETY_DM_SPAM_FILTER]: T,
        [h.Wb.SAFETY_SC_FILTERS_SEXUAL_MEDIA]: M,
        [h.Wb.SAFETY_SC_FILTERS_GRAPHIC_MEDIA]: I,
    };
var R = l(825484),
    O = l(43990),
    w = l(964079);
let L = (e) => {
    let t,
        {
            button: l,
            submitting: i,
            disableNext: r,
            onClick: d,
            canNavigateBack: u,
            onBackClicked: o,
            isModeratorReport: c,
            className: m,
        } = e,
        h = a.useRef(null),
        x = null != l && "cancel" !== l.type,
        g = u && l?.type !== "done",
        p = x || g;
    if (
        (a.useEffect(() => {
            (l?.type === "submit" || l?.type === "done") && h.current?.focus();
        }, [l?.type]),
        !p)
    )
        return null;
    let _ = E.intl.string(E.t.i4jeWR);
    return (
        l?.type === "submit"
            ? ((t = "critical-primary"), (_ = c ? E.intl.string(w.default.ZUyreS) : E.intl.string(E.t["G+vU89"])))
            : l?.type === "next"
              ? (_ = E.intl.string(E.t.PDTjLN))
              : l?.type === "cancel" && ((_ = E.intl.string(E.t["ETE/oC"])), (t = "secondary")),
        (0, n.jsx)(s.jl, {
            "data-migration-pending": !0,
            direction: b.A.Direction.HORIZONTAL,
            className: m,
            children: (0, n.jsxs)(R.e, {
                fullWidth: !0,
                children: [
                    g &&
                        (0, n.jsx)(O.$, {
                            onClick: o,
                            variant: "secondary",
                            disabled: i,
                            text: E.intl.string(E.t["13/7kX"]),
                        }),
                    x &&
                        (0, n.jsx)(O.$, {
                            onClick: function () {
                                null != l && d(l);
                            },
                            variant: t,
                            disabled: i || r,
                            buttonRef: h,
                            text: _,
                        }),
                ],
            }),
        })
    );
};
var G = l(855986),
    U = l(834730),
    P = l(692617),
    B = l(573435),
    V = l(973172),
    H = l(712440),
    W = l(733110),
    F = l(186272),
    z = l(661191),
    $ = l(948492),
    K = l(532406);
let Q = (e) => {
    let { entry: t } = e,
        { name: l } = t,
        i = (0, G.bG)([W.A], () => W.A.getNewestTokenForApplication(t.id)),
        s = t.getIconURL(40) ?? K,
        r = (0, V.A)({ application: t }),
        d = a.useRef(!1);
    a.useEffect(() => {
        d.current || (H.A.fetch(), (d.current = !0));
    }, []);
    let u = null != i ? z.default.extractTimestamp(i.id) : void 0;
    return (0, n.jsxs)("div", {
        className: $.kL,
        children: [
            (0, n.jsx)(p.D, { className: $.wx, variant: "heading-xs/medium", children: E.intl.string(E.t["aYfK/w"]) }),
            (0, n.jsx)("div", {
                className: $.vU,
                children: (0, n.jsxs)("div", {
                    className: $.qi,
                    children: [
                        (0, n.jsx)(B.Ay, {
                            mask: B.Ay.Masks.AVATAR_DEFAULT,
                            width: 40,
                            height: 40,
                            className: $.VE,
                            children: (0, n.jsx)("img", { src: s, alt: "", className: $.Z2 }),
                        }),
                        (0, n.jsxs)("div", {
                            className: $.FS,
                            children: [
                                (0, n.jsx)(U.E, { color: "text-strong", variant: "body-md/medium", children: l }),
                                r.length > 0
                                    ? (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(U.E, {
                                                  color: "text-default",
                                                  variant: "body-md/normal",
                                                  children: (0, F.A)(r.length),
                                              }),
                                              (0, n.jsx)(P.A, { className: $.uM, guilds: r, maxGuilds: 6 }),
                                          ],
                                      })
                                    : (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(U.E, {
                                                  color: "text-default",
                                                  variant: "body-md/normal",
                                                  children: t.bot?.tag,
                                              }),
                                              null != u &&
                                                  (0, n.jsx)(U.E, {
                                                      color: "text-default",
                                                      variant: "body-md/normal",
                                                      children: E.intl.formatToPlainString(E.t.C9rUO8, {
                                                          authorizedAt: u,
                                                      }),
                                                  }),
                                          ],
                                      }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
};
var Y = l(49229),
    q = l(440121),
    J = l(632738),
    Z = l(734057),
    X = l(994500),
    ee = l(562153),
    et = l(652215);
let el = (e) => {
    let { user: t, channelId: l, reportId: i, reportType: s } = e,
        r = (0, G.bG)([X.A], () => X.A.isBlocked(t.id), [t.id]),
        d = (0, G.bG)([Z.A], () => Z.A.getChannel(l), [l]),
        o = a.useMemo(() => ee.Ay.getName(d?.guild_id, d?.id, t), [d, t]),
        c = a.useCallback(() => {
            (u.Ay.trackWithMetadata(et.HAw.IAR_BLOCK_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: i }),
                Y.A.blockUser(t.id, { location: "ReportMenuBlockUser-iOS" }, l).then(() => {
                    q.A.showBlockSuccessToast(t.id, l);
                }));
        }, [t, i, l]);
    return (0, n.jsx)(J.PQ, {
        title: E.intl.formatToPlainString(E.t["Q1o/f3"], { username: o }),
        description: E.intl.string(E.t.G08MKu),
        buttonText: r ? E.intl.string(E.t.ot2tSp) : E.intl.string(E.t["l+7PZY"]),
        buttonDisabled: r,
        onButtonPress: c,
        buttonVariant: "application" === s.name && r ? "secondary" : "critical-primary",
    });
};
var en = l(435558),
    ea = l(4498);
let ei = (e) => {
    let t = (0, en.flatMap)(e.history, (e) => {
        let {
                destination: [t],
                multiSelect: l,
            } = e,
            n = [null, null],
            a = Object.values(l?.state ?? {});
        return (a.length > 0 && (n[0] = a.join(", ")), "" !== t && (n[1] = t), n);
    }).filter((e) => null != e);
    return 0 === t.length
        ? null
        : (0, n.jsxs)("div", {
              className: ea.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      className: ea.MR,
                      color: "text-default",
                      variant: "heading-xs/semibold",
                      children: e.isModeratorReport ? E.intl.string(w.default["6mx/DP"]) : E.intl.string(E.t["+3V9Tp"]),
                  }),
                  t.map((e, t) =>
                      (0, n.jsxs)(
                          "div",
                          {
                              className: ea.P,
                              children: [
                                  (0, n.jsx)("div", { className: ea.RL }),
                                  (0, n.jsx)(U.E, { variant: "body-md/normal", className: ea.b, children: e }),
                              ],
                          },
                          `${e}+${t}`,
                      ),
                  ),
              ],
          });
};
var es = l(503698),
    er = l.n(es),
    ed = l(939249),
    eu = l(865116),
    eo = l(147925),
    ec = l(152673),
    em = l(169535);
let eh = (e) => {
        let { child: t, onClick: l, nodeMap: a } = e,
            [i, s] = t,
            r = (0, G.bG)([eu.Ay], () => eu.Ay.get("iar_show_report_sub_type_labels")),
            d = a[s],
            u = d?.report_type;
        return (0, n.jsxs)(ed.D, {
            className: er()(em.Zm, ec.lD),
            onClick: () => l(t),
            children: [
                (0, n.jsxs)("div", {
                    className: em.OH,
                    children: [
                        (0, n.jsx)(U.E, { className: em.ix, variant: "body-md/normal", children: i }),
                        r &&
                            null != u &&
                            (0, n.jsx)(U.E, {
                                className: em.Z$,
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: u,
                            }),
                    ],
                }),
                (0, n.jsx)(eo.A, { className: em._2, direction: eo.A.Directions.RIGHT }),
            ],
        });
    },
    ex = (e) => {
        let {
            node: { children: t },
            onSelectChild: l,
            nodeMap: a,
        } = e;
        if (null == t || 0 === t.length) return null;
        let i = t.map((e) => {
            let [t, i] = e;
            return (0, n.jsx)(eh, { child: e, onClick: l, nodeMap: a }, `${t}+${i}`);
        });
        return (0, n.jsx)("div", { className: ec.E8, children: i });
    };
(l(323874), l(14289), l(35956));
var eg = l(331322),
    ep = l(95477),
    e_ = l(46054),
    ev = l(478676),
    eb = l.n(ev),
    ej = l(28863);
let eA = {
    ...eb().defaultRules.link,
    react: function (e, t, l) {
        return (0, n.jsx)(ej.Anchor, { href: e.target, target: "_blank", children: t(e.content, l) });
    },
};
var ef = l(210153),
    eN = l(221851);
let eS = ["cdn.discordapp.com", "media.discordapp.net"],
    ey = /^(?:localhost|127\.0\.0\.1|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/,
    eE = (0, f.m6)()
        ? /^https?:\/\/(?:(?:ptb\.|canary\.)?discord(?:app)?\.com|localhost(?::\d+)?|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}(?::\d+)?)\/channels\/(?:@me|\d+)\/\d+\/\d+$/
        : /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/channels\/(?:@me|\d+)\/\d+\/\d+$/;
function eT(e) {
    try {
        return (new URL(e), !0);
    } catch {
        return !1;
    }
}
function eC(e) {
    return (
        "" !== e &&
        !!eT(e) &&
        !(function (e) {
            try {
                let t = new URL(e);
                if (eS.some((e) => t.hostname === e) || ((0, f.m6)() && ey.test(t.hostname))) return !0;
                return !1;
            } catch {
                return !1;
            }
        })(e)
    );
}
let eI = (e) => {
        let {
                data: { title: t, subtitle: l, placeholder: i, message_link_title: s, message_link_placeholder: r },
                onChange: d,
                initialContentUrl: u,
                initialMessageUrl: o,
                isRequired: c,
            } = e,
            m = a.useMemo(() => e_.A.reactParserFor({ ...e_.A.defaultRules, link: eA }), []),
            [h, x] = a.useState(""),
            [g, p] = a.useState(""),
            [_, v] = a.useState(null),
            [b, j] = a.useState(null),
            [A, f] = a.useState(!1);
        a.useEffect(() => {
            (x(u?.value ?? ""), p(o?.value ?? ""), u?.value != null && "" !== u.value && f(eC(u.value)));
        }, [u, o]);
        let N = a.useCallback(
                (e) => {
                    if ((x(e), "" === e)) {
                        (v(null), f(!1), p(""), j(null), d({ value: e, isValid: !1 }));
                        return;
                    }
                    if (!eT(e)) {
                        (v(E.intl.string(E.t["24xrGb"])), f(!1), p(""), j(null), d({ value: e, isValid: !1 }));
                        return;
                    }
                    let t = eC(e);
                    (f(t),
                        v(null),
                        t
                            ? "" === g
                                ? d({ value: e, isValid: !1 })
                                : eE.test(g)
                                  ? d({ value: e, isValid: !0 }, { value: g, isValid: !0 })
                                  : d({ value: e, isValid: !1 }, { value: g, isValid: !1 })
                            : (p(""), j(null), d({ value: e, isValid: !0 })));
                },
                [d, g],
            ),
            S = a.useCallback(
                (e) => {
                    if ((p(e), "" === e || !eE.test(e))) {
                        (j(E.intl.string(E.t["24xrGb"])), d({ value: h, isValid: !1 }, { value: e, isValid: !1 }));
                        return;
                    }
                    (j(null), d({ value: h, isValid: !0 }, { value: e, isValid: !0 }));
                },
                [d, h],
            );
        return (0, n.jsxs)("div", {
            children: [
                (0, n.jsxs)(eg.B, {
                    gap: 16,
                    children: [
                        (0, n.jsxs)("div", {
                            className: eN.QB,
                            children: [
                                null != t &&
                                    (0, n.jsx)("div", {
                                        className: eN.QB,
                                        children: (0, n.jsxs)(U.E, {
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            children: [t, c && (0, n.jsx)("span", { className: ef.m, children: "*" })],
                                        }),
                                    }),
                                (0, n.jsx)(ep.k, { onChange: N, value: h, error: _, placeholder: i, autoFocus: !0 }),
                            ],
                        }),
                        A &&
                            null != s &&
                            (0, n.jsxs)("div", {
                                className: eN.QB,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: eN.QB,
                                        children: (0, n.jsxs)(U.E, {
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            children: [s, c && (0, n.jsx)("span", { className: ef.m, children: "*" })],
                                        }),
                                    }),
                                    (0, n.jsx)(ep.k, { onChange: S, value: g, error: b, placeholder: r }),
                                ],
                            }),
                    ],
                }),
                null != l && (0, n.jsx)(U.E, { variant: "body-xs/normal", children: m(l) }),
            ],
        });
    },
    ek = (e) => {
        let { element: t, onChange: l, state: i } = e,
            s = t.name,
            r = `${t.name}_message_link`,
            d = a.useCallback(
                (e, t) => {
                    null != t ? l(s, e.value, e.isValid && t.isValid, r, t.value) : l(s, e.value, e.isValid, r, void 0);
                },
                [l, s, r],
            );
        return (0, n.jsx)(eI, {
            data: t.data,
            onChange: d,
            initialContentUrl: i?.[s],
            initialMessageUrl: i?.[r],
            isRequired: t.should_submit_data,
        });
    };
var eM = l(890497),
    eD = l(956956);
let eR = (e) => {
    let { element: t, onChange: l, state: i } = e,
        s = t.name,
        { title: r, options: d } = t.data,
        u = i?.[s]?.value ?? void 0,
        [o, c] = a.useState(u);
    a.useEffect(() => {
        c(u);
    }, [u]);
    let m = a.useMemo(
            () =>
                d
                    .map((e) => {
                        let t = e.label;
                        try {
                            t = (0, eD.Gw)(e.value);
                        } catch {}
                        return { id: e.id ?? e.value, value: e.value, label: t };
                    })
                    .sort((e, t) => e.label.localeCompare(t.label)),
            [d],
        ),
        h = a.useCallback(
            (e) => {
                null != e && (c(e), l(s, e));
            },
            [l, s],
        );
    return (0, n.jsx)("div", {
        className: eN.QB,
        children: (0, n.jsx)(eM.Z, {
            label: r,
            value: o,
            required: t.should_submit_data,
            onSelectionChange: h,
            options: m,
            selectionMode: "single",
            maxOptionsVisible: 4,
            fullWidth: !0,
        }),
    });
};
var eO = l(933958),
    ew = l(988534);
let eL = (e) => {
    let { application: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        r = (0, G.bG)([W.A], () => W.A.getNewestTokenForApplication(t.id));
    a.useEffect(() => {
        null != r && s(!0);
    }, [r]);
    let d = a.useRef(!1);
    a.useEffect(() => {
        d.current || (H.A.fetch(), (d.current = !0));
    }, []);
    let o = (0, G.bG)([eO.Ay], () => eO.Ay.getSelfEmbeddedActivities()),
        c = a.useCallback(() => {
            if (
                (s(!1),
                u.Ay.trackWithMetadata(et.HAw.IAR_DEAUTHORIZE_APP_BUTTON_CLICKED, {
                    application_id: t.id,
                    report_id: l,
                }),
                null == r)
            )
                return;
            H.A.delete(r.id);
            let e = o.get(t.id);
            null != e && (0, ew.d)({ location: e.location, applicationId: t.id, showFeedback: !1 });
        }, [t.id, r, o, l]);
    return null == t
        ? null
        : (0, n.jsx)(J.PQ, {
              title: E.intl.string(E.t.ygG62M),
              description: E.intl.string(E.t.S51EKg),
              buttonText: i ? E.intl.string(E.t.xXpoGV) : E.intl.string(E.t.JsiUnL),
              buttonDisabled: !i,
              onButtonPress: c,
              buttonVariant: i ? "critical-primary" : "secondary",
          });
};
var eG = l(138399),
    eU = l(596344),
    eP = l(576705);
let eB = (e) => {
    let { message: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        r = (0, G.bG)([eU.A], () => null != eU.A.getMessage(t.getChannelId(), t.id), [t]),
        [d] = a.useState(r),
        o = i || (d && !r),
        c = a.useCallback(() => {
            (s(!0),
                u.Ay.trackWithMetadata(et.HAw.IAR_DELETE_MESSAGE_BUTTON_CLICKED, { report_id: l }),
                eG.A.deleteMessage(t.getChannelId(), t.id));
        }, [t, l]),
        m = a.useMemo(() => {
            let e = Z.A.getChannel(t.getChannelId());
            return (
                null != e &&
                e.type !== et.rbe.DM &&
                e.type !== et.rbe.GROUP_DM &&
                eP.A.canWithPartialContext(et.xBc.MANAGE_MESSAGES, { channelId: e.id })
            );
        }, [t]);
    return null != t && m
        ? (0, n.jsx)(J.PQ, {
              title: E.intl.string(E.t.c9BHL9),
              description: E.intl.string(E.t.dK8S0w),
              buttonText: o ? E.intl.string(E.t.f3pnLL) : E.intl.string(E.t.ch2xbt),
              buttonDisabled: o,
              buttonVariant: "critical-primary",
              onButtonPress: c,
          })
        : null;
};
var eV = l(691885);
let eH = (e) => {
        let { element: t, onChange: l, initialOption: i } = e,
            [s, r] = a.useState("");
        a.useEffect(() => {
            r(i ?? "");
        }, [i]);
        let d = t.name,
            { title: u, options: o } = t.data,
            c = a.useMemo(() => o.map((e) => ({ ...e, id: e.id ?? e.value })), [o]),
            m = a.useCallback(
                (e) => {
                    null != e && (r(e), l(e));
                },
                [l],
            );
        return (0, n.jsx)(
            "div",
            {
                className: eN.QB,
                children: (0, n.jsx)(eV.l, {
                    label: u,
                    value: s,
                    required: t.should_submit_data,
                    onSelectionChange: m,
                    options: c,
                    selectionMode: "single",
                    fullWidth: !0,
                }),
            },
            d,
        );
    },
    eW = (e) => {
        let { elements: t, onChange: l, state: a } = e,
            i = t.map((e) => {
                let t = e.name;
                return (0, n.jsx)(
                    eH,
                    { element: e, initialOption: a?.[t]?.value ?? void 0, onChange: (e) => l(t, e) },
                    t,
                );
            });
        return (0, n.jsx)("div", { children: i });
    };
var eF = l(509434),
    ez = l(975807),
    e$ = l(601576);
let eK = (e) => {
    let {
        data: { url: t, link_text: l, link_description: a, is_localized: i },
    } = e;
    return i
        ? (0, n.jsxs)(ed.D, {
              role: "link",
              className: er()(e$.$J, ec.lD),
              onClick: function () {
                  (0, ez.A)(t);
              },
              children: [
                  (0, n.jsxs)("div", {
                      className: e$.xU,
                      children: [
                          (0, n.jsx)(U.E, { className: e$.__invalid_linkText, variant: "body-md/normal", children: l }),
                          null != a &&
                              "" !== a &&
                              (0, n.jsx)(U.E, { variant: "body-md/normal", color: "text-muted", children: a }),
                      ],
                  }),
                  (0, n.jsx)(eF.LinkExternalSmallIcon, { size: "sm", color: "currentColor", className: e$.wP }),
              ],
          })
        : null;
};
function eQ(e) {
    let { elements: t } = e;
    if (
        null == t ||
        0 === t.length ||
        null ==
            t.find((e) => {
                let { data: t } = e;
                return t.is_localized;
            })
    )
        return null;
    let l = t.map((e, t) => {
            let { data: l } = e;
            return (0, n.jsx)(eK, { data: l }, `external-link+${t}`);
        }),
        a = t.some((e) => {
            let { data: t } = e;
            return t.is_header_hidden;
        });
    return (0, n.jsxs)("div", {
        className: er()(e$.nV, ec.E8),
        children: [
            !a &&
                (0, n.jsx)(p.D, {
                    variant: "heading-xs/medium",
                    color: "text-default",
                    className: e$.wx,
                    children: E.intl.string(E.t.hvVgAZ),
                }),
            l,
        ],
    });
}
var eY = l(103557);
let eq = (e) => {
        let {
                data: {
                    title: t,
                    subtitle: l,
                    description: i,
                    placeholder: s,
                    rows: r,
                    character_limit: d,
                    pattern: u,
                },
                onChange: o,
                initialText: c,
                isRequired: m,
            } = e,
            h = a.useMemo(() => e_.A.reactParserFor({ ...e_.A.defaultRules, link: eA }), []),
            [x, g] = a.useState(""),
            [p, _] = a.useState(null);
        a.useEffect(() => {
            g(c?.value ?? "");
        }, [c]);
        let v = a.useCallback(
            (e) => {
                let t = null == u || new RegExp(u).test(e);
                (g(e), _(t || "" === e ? null : E.intl.string(E.t["24xrGb"])), o({ value: e, isValid: t }));
            },
            [o, u],
        );
        return (0, n.jsxs)("div", {
            children: [
                (0, n.jsxs)("div", {
                    className: eN.QB,
                    children: [
                        null != t &&
                            (0, n.jsxs)(U.E, {
                                variant: "body-md/medium",
                                color: "text-strong",
                                children: [t, m && (0, n.jsx)("span", { className: ef.m, children: "*" })],
                            }),
                        null != i &&
                            (0, n.jsx)("div", {
                                className: eN.a5,
                                children: (0, n.jsx)(U.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: i,
                                }),
                            }),
                    ],
                }),
                1 === r
                    ? (0, n.jsx)(ep.k, { maxLength: d, onChange: v, value: x, error: p, placeholder: s })
                    : (0, n.jsx)(eY.f, { maxLength: d, onChange: v, value: x, error: p, rows: r, placeholder: s }),
                null != l &&
                    (0, n.jsx)("div", {
                        className: eN.a5,
                        children: (0, n.jsx)(U.E, { variant: "body-xs/normal", color: "text-muted", children: h(l) }),
                    }),
            ],
        });
    },
    eJ = (e) => {
        let { elements: t, onChange: l, state: a } = e,
            i = t.map((e) => {
                let t = e.name;
                return (0, n.jsx)(
                    eq,
                    {
                        data: e.data,
                        onChange: (e) => l(t, e.value, e.isValid),
                        initialText: a?.[t] ?? void 0,
                        isRequired: e.should_submit_data,
                    },
                    t,
                );
            });
        return (0, n.jsx)("div", { className: ef.k, children: i });
    };
var eZ = l(682163),
    eX = l(71393),
    e0 = l(458068);
let e1 = (e) => {
    let { entry: t } = e,
        l = Z.A.getChannel(t.channelId);
    if (null == l) return null;
    let a = eX.A.getGuild(l.guild_id);
    return null == a
        ? null
        : (0, n.jsxs)("div", {
              className: e0.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      className: e0.wx,
                      variant: "heading-xs/medium",
                      children: E.intl.string(E.t.nTe4HC),
                  }),
                  (0, n.jsxs)("div", {
                      className: e0.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: e0.mo,
                              children: [
                                  (0, n.jsx)(eZ.Ay, { guild: a, size: eZ.Ay.Sizes.MINI, className: e0.xG }),
                                  (0, n.jsx)(U.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: a.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(U.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                      ],
                  }),
              ],
          });
};
var e3 = l(486020),
    e4 = l(695451);
let e2 = (e) => {
    let { entry: t } = e,
        { id: l, icon: a, name: i } = t,
        s = e3.Ay.getGuildIconURL({ id: l, icon: a, size: 32 }) ?? void 0;
    return (0, n.jsxs)("div", {
        className: e4.kL,
        children: [
            (0, n.jsx)(p.D, { className: e4.wx, variant: "heading-xs/medium", children: E.intl.string(E.t.nTe4HC) }),
            (0, n.jsx)("div", {
                className: e4.bo,
                children: (0, n.jsxs)("div", {
                    className: e4.OA,
                    children: [
                        (0, n.jsx)(B.Ay, {
                            mask: B.Ay.Masks.SQUIRCLE,
                            width: 32,
                            height: 32,
                            className: e4.$d,
                            children: (0, n.jsx)("img", { src: s, alt: "", className: e4.$f }),
                        }),
                        (0, n.jsx)(U.E, { color: "text-default", variant: "body-sm/normal", children: i }),
                    ],
                }),
            }),
        ],
    });
};
var e9 = l(120337);
let e8 = (e) => {
    let { guild: t } = e;
    return (0, n.jsxs)("div", {
        className: e9.kL,
        children: [
            (0, n.jsx)(p.D, { className: e9.wx, variant: "heading-xs/medium", children: E.intl.string(E.t["0ox7Hq"]) }),
            (0, n.jsx)("div", {
                className: e9.bo,
                children: (0, n.jsxs)("div", {
                    className: e9.OA,
                    children: [
                        (0, n.jsx)("div", {
                            className: e9.$f,
                            children: (0, n.jsx)(eZ.Ay, { guild: t, size: eZ.Ay.Sizes.LARGE }),
                        }),
                        (0, n.jsx)("div", {
                            children: (0, n.jsx)(U.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                children: t.name,
                            }),
                        }),
                    ],
                }),
            }),
        ],
    });
};
var e5 = l(285496);
let e7 = (e) => {
    let { event: t } = e,
        l = (0, G.bG)([eX.A], () => eX.A.getGuild(t.guild_id));
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: e5.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      className: e5.wx,
                      variant: "heading-xs/medium",
                      children: E.intl.string(E.t.SDTOL7),
                  }),
                  (0, n.jsxs)("div", {
                      className: e5.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: e5.OA,
                              children: [
                                  (0, n.jsx)(eZ.Ay, { guild: l, size: eZ.Ay.Sizes.MINI, className: e5.$f }),
                                  (0, n.jsx)(U.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: l.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(U.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                      ],
                  }),
              ],
          });
};
var e6 = l(101405);
let te = (e) => {
        let {
                node: { header: t, subheader: l, button: i },
                isModeratorReport: s,
                isTidaReport: r = !1,
                hideTitle: d = !1,
            } = e,
            u = i?.type === "submit",
            o = a.useMemo(() => e_.A.reactParserFor({ ...e_.A.defaultRules, link: eA }), []);
        return (0, n.jsxs)("div", {
            className: e6.N,
            children: [
                d || null == t || "" === t
                    ? null
                    : (0, n.jsx)(p.D, { variant: "heading-lg/semibold", color: "text-strong", children: t }),
                null != l && "" !== t
                    ? (0, n.jsx)(U.E, {
                          variant: "body-md/normal",
                          color: "text-subtle",
                          className: e6.m,
                          children: o(l),
                      })
                    : null,
                u &&
                    !s &&
                    !r &&
                    (0, n.jsx)(U.E, { variant: "body-sm/normal", children: E.intl.format(E.t.Q0tSKT, {}) }),
            ],
        });
    },
    tt = (e) => {
        let { user: t, channelId: l, reportId: i } = e,
            { isIgnored: s, isBlocked: r } = (0, G.cf)(
                [X.A],
                () => ({ isIgnored: X.A.isIgnored(t.id), isBlocked: X.A.isBlocked(t.id) }),
                [t],
            ),
            d = (0, G.bG)([Z.A], () => Z.A.getChannel(l), [l]),
            o = a.useMemo(() => ee.Ay.getName(d?.guild_id, d?.id, t), [d, t]),
            c = a.useCallback(() => {
                (u.Ay.trackWithMetadata(et.HAw.IAR_IGNORE_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: i }),
                    Y.A.ignoreUser(t.id, "web_iar_ignore_user_element", l));
            }, [t, i, l]),
            m = a.useMemo(() => s || r, [s, r]);
        return (0, n.jsx)(J.PQ, {
            title: E.intl.formatToPlainString(E.t.U3yyFs, { username: o }),
            description: E.intl.string(E.t.naWE6W),
            buttonText: m ? E.intl.string(E.t.nDdxOG) : E.intl.string(E.t.ICYEfY),
            buttonDisabled: m,
            onButtonPress: c,
        });
    };
var tl = l(672874);
let tn = (e) => {
        let {
                node: { info: t },
            } = e,
            l = a.useMemo(() => e_.A.reactParserFor({ ...e_.A.defaultRules, link: eA }), []),
            i = null != t ? l(t) : null;
        return null == i
            ? null
            : (0, n.jsx)("div", {
                  className: tl.e,
                  children: (0, n.jsx)(v.w, { type: "info", message: i, role: "none" }),
              });
    },
    ta = e_.A.reactParserFor({ ...e_.A.defaultRules, link: eA }),
    ti = (e) => {
        let { element: t } = e,
            { body: l, notice_type: a, visible_when: i } = t.data,
            s = ta(l);
        return null == s ? null : (0, n.jsx)(v.w, { type: a, message: s, role: null != i ? "status" : "none" });
    };
var ts = l(314116),
    tr = l(727419);
let td = (e) => {
    let { guildId: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        r = eX.A.getGuild(t),
        d = null != r;
    a.useEffect(() => {
        s(!d);
    }, [d]);
    let o = a.useCallback(() => {
        (s(!0),
            u.Ay.trackWithMetadata(et.HAw.IAR_LEAVE_GUILD_BUTTON_CLICKED, { guild_id: t, report_id: l }),
            tr.A.leaveGuild(t));
    }, [t, l]);
    return null == r
        ? null
        : (0, n.jsx)(J.PQ, {
              title: E.intl.string(E.t.cU96ip),
              description: E.intl.formatToPlainString(E.t["26mR6/"], { guildName: r?.name }),
              buttonText: i ? E.intl.string(E.t["9Ak99h"]) : E.intl.string(E.t.F3qExp),
              buttonDisabled: i,
              buttonVariant: "critical-primary",
              onButtonPress: function () {
                  null != r &&
                      (0, ts.A)({
                          title: E.intl.formatToPlainString(E.t["1GX6P/"], { name: r.name }),
                          subtitle: E.intl.format(E.t.ZEXC0r, { name: r.name }),
                          confirmText: E.intl.string(E.t.J2TBi3),
                          onConfirm: o,
                      });
              },
          });
};
var tu = l(95362),
    to = l(387408),
    tc = l(763754),
    tm = l(491182),
    th = l(74096),
    tx = l(549587),
    tg = l(448368),
    tp = l(538355);
l(838541);
var t_ = l(660845);
let tv = (e) => {
    let { message: t } = e,
        l = (0, tc.Ay)(t),
        i = (0, G.bG)([Z.A], () => Z.A.getChannel(t.channel_id)),
        s = a.useMemo(() => (0, to.A)(t), [t]),
        { content: r } = (0, tp.A)(s, { hideSimpleEmbedContent: !1 }),
        d = y.hH.useSetting(),
        u = a.useCallback(() => {
            let { leadingIcon: e, trailingIcon: l } = (0, tg.o)(t, r, !1, !1, "", {
                leadingIconClass: t_.$r,
                trailingIconClass: t_.$r,
                iconSize: 20,
            });
            return (0, n.jsxs)("div", {
                className: t_.hQ,
                children: [e, (0, n.jsx)(th.Ay, { message: t, content: r, compact: d }), l],
            });
        }, [t, r, d]);
    return null == i
        ? null
        : (0, n.jsxs)("div", {
              className: t_.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      className: t_.wx,
                      variant: "heading-xs/medium",
                      children: E.intl.string(E.t.iouM3a),
                  }),
                  (0, n.jsx)(tu.Ip, {
                      className: t_.PI,
                      children: (0, n.jsx)(tm.A, {
                          childrenMessageContent: u(),
                          childrenHeader: (0, n.jsx)(tx.Ay, {
                              message: t,
                              channel: i,
                              author: l,
                              guildId: i.guild_id,
                              disableGuildTagProfile: !0,
                          }),
                          disableInteraction: !0,
                          author: l,
                      }),
                  }),
              ],
          });
};
var tb = l(150934),
    tj = l(427831);
let tA = (e) => {
        let { onChange: t, label: l, subtitle: a, selected: i } = e;
        return (0, n.jsx)("div", {
            className: tj.yc,
            children: (0, n.jsx)(tb.S, { checked: i, onChange: t, label: l, description: a }),
        });
    },
    tf = (e) => {
        let { element: t, title: l, state: a, onChange: i } = e;
        if (t?.type !== "checkbox") return null;
        let { data: s } = t;
        return (0, n.jsxs)("div", {
            children: [
                null != l &&
                    (0, n.jsxs)(U.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        className: tj.DD,
                        children: [l, t.should_submit_data && (0, n.jsx)("span", { className: tj.mw, children: "*" })],
                    }),
                s.map((e, t) => {
                    let [l, s, r] = e;
                    return (0, n.jsx)(
                        tA,
                        { onChange: () => i(l, s), selected: l in a, label: s, subtitle: r },
                        `${t}+button`,
                    );
                }),
            ],
        });
    };
var tN = l(832712),
    tS = l(543465),
    ty = l(477427);
let tE = (e) => {
    let { user: t, channelId: l, reportId: i } = e,
        s = Z.A.getDMFromUserId(t.id),
        r = (0, G.bG)([Z.A], () => Z.A.getChannel(l), [l]),
        d = a.useMemo(() => ee.Ay.getName(r?.guild_id, r?.id, t), [r, t]),
        o = (0, G.bG)([tS.Ay], () => (null == s ? null : tS.Ay.isChannelMuted(null, s))),
        [c, m] = a.useState(o ?? !1),
        h = a.useCallback(() => {
            null != s &&
                (m(!0),
                u.Ay.trackWithMetadata(et.HAw.IAR_MUTE_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: i }),
                tN.A.updateChannelOverrideSettings({
                    guildId: null,
                    channelId: s,
                    settings: { muted: !0 },
                    label: ty.fd.Muted,
                }),
                q.A.showMuteSuccessToast(t.id, l));
        }, [s, l, t, i]);
    return (0, n.jsx)(J.PQ, {
        title: E.intl.formatToPlainString(E.t.TRp5wR, { username: d }),
        description: E.intl.string(E.t["yM/+AJ"]),
        buttonText: c ? E.intl.string(E.t.E8x4Nj) : E.intl.string(E.t.HITUcR),
        buttonDisabled: c,
        onButtonPress: h,
    });
};
var tT = l(771871),
    tC = l(580652);
let tI = (e) => {
    let { element: t, onChange: l, state: i } = e,
        s = t.name,
        { title: r, options: d } = t.data,
        u = i?.[s]?.value ?? void 0,
        [o, c] = a.useState(u);
    a.useEffect(() => {
        c(u);
    }, [u]);
    let m = a.useMemo(() => d.map((e) => ({ name: e.label, value: e.value })), [d]),
        h = a.useCallback(
            (e) => {
                null != e && (c(e), l(s, e));
            },
            [l, s],
        );
    return (0, n.jsxs)("div", {
        children: [
            (0, n.jsxs)(U.E, {
                variant: "body-md/medium",
                color: "text-strong",
                className: tC.P,
                children: [r, t.should_submit_data && (0, n.jsx)("span", { className: tC.m, children: "*" })],
            }),
            (0, n.jsx)(tT.z, { value: o, onChange: h, options: m }),
        ],
    });
};
var tk = l(692612);
function tM(e) {
    let { children: t, title: l } = e;
    return (0, n.jsxs)("div", {
        className: tk.kL,
        children: [
            (0, n.jsx)(p.D, {
                className: tk.wx,
                variant: "body-sm/semibold",
                children: l ?? E.intl.string(E.t["k+QA9N"]),
            }),
            (0, n.jsx)("div", { className: tk.uk, children: t }),
        ],
    });
}
var tD = l(157559),
    tR = l(794967),
    tO = l(309010);
let tw = (e) => {
    let { application: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        [r, d] = a.useState(!1),
        o = (0, G.bG)([tO.Ay, Z.A], () => Z.A.getChannel(tO.Ay.getChannelId())?.guild_id),
        [c, m] = a.useState(null);
    (a.useEffect(() => {
        null != c && (s(!0), d(!0));
    }, [c]),
        a.useEffect(() => {
            if (null == o) return;
            let e = !1;
            return (
                (async () => {
                    let l = null;
                    try {
                        l = await (0, tR.c)(o);
                    } catch {}
                    if (e || null == l) return;
                    let n = l.find((e) => e.application?.id === t.id);
                    null != n && m(n);
                })(),
                () => {
                    e = !0;
                }
            );
        }, [o, t.id]));
    let h = a.useCallback(() => {
            (d(!1),
                u.Ay.trackWithMetadata(et.HAw.IAR_REMOVE_APP_BUTTON_CLICKED, {
                    guild_id: o,
                    application_id: t.id,
                    report_id: l,
                }),
                null != o &&
                    null != c &&
                    tr.A.disableIntegration(o, c.id).catch(() => {
                        tD.A.show({ title: E.intl.string(E.t.wYqMmI), body: E.intl.string(E.t.A4Mnst) });
                    }));
        }, [t.id, o, c, l]),
        x = (0, G.bG)([eP.A, eX.A], () => {
            let e = eX.A.getGuild(o);
            if (null == e) return !1;
            let l = eP.A.can(et.xBc.MANAGE_GUILD, e),
                n = null == t.bot || eP.A.canManageUser(et.xBc.MANAGE_GUILD, t.bot.id, e);
            return l && n;
        });
    return null != t && null != o && i && x
        ? (0, n.jsx)(J.PQ, {
              title: E.intl.string(E.t["WV/CsH"]),
              description: E.intl.string(E.t["FlcC+3"]),
              buttonText: r ? E.intl.string(E.t.aCJlq4) : E.intl.string(E.t["6I1F3i"]),
              buttonDisabled: !r,
              onButtonPress: h,
              buttonVariant: r ? "critical-primary" : "secondary",
          })
        : null;
};
var tL = l(123292),
    tG = l(780964),
    tU = l(766075),
    tP = l(633423);
function tB(e) {
    let { title: t, description: l, onButtonClick: i, trackSettingsUpsellsAction: s } = e,
        [r, u] = a.useState(!1);
    return (
        (0, d.Ay)(() => {
            s(x.lJ.SETTINGS_UPSELLS_VIEWED);
        }),
        (0, n.jsx)(J.PQ, {
            title: t,
            description: l,
            buttonText: r ? E.intl.string(E.t["h+WsPb"]) : E.intl.string(E.t.A8t4Nf),
            buttonDisabled: r,
            onButtonPress: () => {
                (i(), u(!0), s(x.lJ.SETTINGS_UPSELLS_APPLY_CLICKED));
            },
        })
    );
}
function tV(e) {
    var t;
    let { settingsUpsells: l, channelId: i, onModalClose: s, reportId: r, reportType: d, reportSubType: o } = e,
        c = (0, G.bG)([Z.A], () => Z.A.getChannel(i)),
        m =
            ((t = c?.type),
            a.useMemo(
                () =>
                    l
                        .map((e) => {
                            var l, n;
                            let a;
                            return (
                                (l = e),
                                (n = t),
                                !(function (e, t) {
                                    let { predicate: l, eligibleChannelTypes: n } = e,
                                        a = null == l || l?.() === !0,
                                        i = null == t || null == n || n.includes(t);
                                    return a && i;
                                })((a = D[l]), n)
                                    ? null
                                    : a
                            );
                        })
                        .filter(f.Vq),
                [l, t],
            )),
        h = (0, x.Mw)(d, o, r);
    return 0 === m.length
        ? null
        : (0, n.jsxs)("div", {
              className: tP.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      variant: "body-sm/semibold",
                      className: tP.wx,
                      children: E.intl.string(E.t["1yxTIJ"]),
                  }),
                  (0, n.jsx)("div", {
                      className: tP.uk,
                      children: m.map((e, t) => {
                          let { getTitle: a, getDescription: i, onApply: s } = e;
                          return (0, n.jsx)(
                              tB,
                              { title: a(), description: i(), onButtonClick: s, trackSettingsUpsellsAction: h(l[t]) },
                              t,
                          );
                      }),
                  }),
                  (0, n.jsx)(tL.Q, {
                      text: E.intl.string(E.t.olebGx),
                      onClick: () => {
                          ((0, tU.openUserSettings)(tG.X.MESSAGING_PERMISSIONS_PANEL),
                              s(),
                              u.Ay.trackWithMetadata(et.HAw.IAR_SETTINGS_UPSELLS_ACTION, {
                                  report_id: r,
                                  report_type: d.name,
                                  report_subtype: o,
                                  action: x.lJ.SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED,
                              }));
                      },
                  }),
              ],
          });
}
var tH = l(858899),
    tW = l(899847);
let tF = (e) => {
    let { parents: t } = e,
        [l, i] = a.useState(!1),
        s = a.useCallback(() => {
            (0, tW.Xz)()
                .then(() => {
                    ((0, tH.P0)({
                        text: E.intl.formatToPlainString(E.t.wr4IT5, {
                            count: t.length,
                            parent1: t[0].username,
                            parent2: t[1]?.username,
                            parent3: t[2]?.username,
                        }),
                        variant: "success",
                    }),
                        i(!0));
                })
                .catch(() => {
                    q.A.showFailedToast();
                });
        }, [t]);
    if (0 === t.length) return null;
    let r = E.intl.formatToPlainString(E.t.HqyWeO, {
        count: t.length,
        parent1: t[0].username,
        parent2: t[1]?.username,
        parent3: t[2]?.username,
    });
    return (0, n.jsx)(J.PQ, {
        title: r,
        description: E.intl.string(E.t["5l/hlt"]),
        buttonText: l ? E.intl.string(E.t.ntuuk7) : E.intl.string(E.t["sYdX/H"]),
        buttonDisabled: l,
        onButtonPress: s,
    });
};
var tz = l(737973);
let t$ = (e) => {
    let { stageInstance: t } = e,
        l = eX.A.getGuild(t.guild_id);
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: tz.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      className: tz.wx,
                      variant: "heading-xs/medium",
                      children: E.intl.string(E.t.InbJ8x),
                  }),
                  (0, n.jsxs)("div", {
                      className: tz.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: tz.OA,
                              children: [
                                  (0, n.jsx)(eZ.Ay, { guild: l, size: eZ.Ay.Sizes.MINI, className: tz.$f }),
                                  (0, n.jsx)(U.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: l.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(U.E, { variant: "body-md/semibold", color: "text-strong", children: t.topic }),
                      ],
                  }),
              ],
          });
};
var tK = l(810685),
    tQ = l(336621);
let tY = (e) => {
    let { element: t } = e;
    return t?.type !== "success"
        ? null
        : (0, n.jsx)("div", {
              className: tQ.t,
              children: (0, n.jsx)(tK.M, { alt: "", ariaHidden: !0, role: "presentation" }),
          });
};
var tq = l(709531);
function tJ(e) {
    let {
            element: {
                data: { header: t, body: l, is_localized: i },
            },
        } = e,
        s = a.useMemo(() => e_.A.reactParserFor({ ...e_.A.defaultRules, link: eA }), []);
    return i && (null != t || null != l)
        ? (0, n.jsxs)("div", {
              children: [
                  null != t &&
                      (0, n.jsx)(p.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          className: tq.w,
                          children: t,
                      }),
                  null != l &&
                      (0, n.jsx)(U.E, {
                          variant: "body-md/normal",
                          color: "text-subtle",
                          className: tq.r,
                          children: s(l),
                      }),
              ],
          })
        : null;
}
var tZ = l(957565),
    tX = l(65489);
function t0(e) {
    let {
            element: {
                data: { title: t, body: l, sms: i, is_localized: s },
            },
        } = e,
        [r, d] = a.useState(!1),
        u = a.useRef(e_.A.reactParserFor(e_.A.defaultRules));
    return s
        ? (0, n.jsxs)("div", {
              className: tX.kL,
              children: [
                  (0, n.jsx)(p.D, {
                      variant: "heading-xs/semibold",
                      color: "text-default",
                      className: tX.wx,
                      children: t,
                  }),
                  (0, n.jsx)(U.E, { variant: "body-sm/normal", className: tX.G3, children: u.current(l) }),
                  (0, n.jsx)("div", {
                      children: (0, n.jsxs)("div", {
                          className: er()(tX.GH, { [tX.pG]: r }),
                          children: [
                              (0, n.jsx)(U.E, {
                                  variant: "body-md/normal",
                                  selectable: !0,
                                  className: tX.Kk,
                                  children: i,
                              }),
                              (0, n.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: tX.__invalid_trailingButton,
                                  children: (0, n.jsx)(O.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: r ? E.intl.string(E.t.t5VZ88) : E.intl.string(E.t.OpuAlK),
                                      onClick: function () {
                                          (0, tZ.C)(i, () => d(!0));
                                      },
                                  }),
                              }),
                          ],
                      }),
                  }),
              ],
          })
        : null;
}
var t1 = l(778712),
    t3 = l(730134),
    t4 = l(243899);
let t2 = (e) => {
    let { user: t } = e;
    return (0, n.jsxs)("div", {
        className: t4.kL,
        children: [
            (0, n.jsx)(p.D, { className: t4.wx, variant: "heading-xs/medium", children: E.intl.string(E.t.Rsth7z) }),
            (0, n.jsx)("div", {
                className: t4.f1,
                children: (0, n.jsxs)("div", {
                    className: t4.eF,
                    children: [
                        (0, n.jsx)(t3.A, { className: t4.Hk, user: t, size: t1._3.SIZE_40 }),
                        (0, n.jsxs)("div", {
                            children: [
                                null != t.globalName &&
                                    (0, n.jsx)(U.E, {
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        children: t.globalName,
                                    }),
                                (0, n.jsx)(U.E, {
                                    color: "text-default",
                                    variant: "body-sm/normal",
                                    children: t.username,
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
};
var t9 = l(206181),
    t8 = l(287809),
    t5 = l(818972);
let t7 = (e) => {
        let { widget: t, userId: l } = e,
            a = (0, G.bG)([t8.default], () => t8.default.getUser(l));
        return null == a
            ? null
            : (0, n.jsxs)("div", {
                  className: t5.k,
                  children: [
                      (0, n.jsx)(p.D, {
                          className: t5.w,
                          variant: "heading-xs/medium",
                          children: E.intl.string(E.t.SpsnDY),
                      }),
                      (0, n.jsx)(t9.u, { widget: t, user: a, allowEditing: !1, disableInteraction: !0 }),
                  ],
              });
    },
    t6 = [
        "ignore_users",
        "block_users",
        "leave_guild",
        "leave_voice_call",
        "delete_message",
        "deauthorize_app",
        "share_with_parents",
    ],
    le = ["user_urf", "message_urf", "guild_urf", "media_takedown"];
function lt(e, t) {
    let { elements: l } = e;
    return l.find((e) => {
        let { type: l } = e;
        return l === t;
    });
}
function ll(e, t) {
    let { elements: l } = e;
    return l.filter((e) => {
        let { type: l } = e;
        return l === t;
    });
}
let ln = (e) => {
    let {
            node: t,
            reportType: l,
            reportSubType: i,
            history: r,
            onSelectChild: d,
            onModalClose: u,
            onSubmit: o,
            onNavigateToNode: c,
            multiSelect: m,
            reportId: f,
            textInput: N,
            initialErrorMessage: S,
            headerId: y,
        } = e,
        T = lt(t, "checkbox"),
        C = lt(t, "text_line_resource"),
        I = ll(t, "external_link"),
        k = ll(t, "free_text"),
        M = ll(t, "dropdown"),
        R = lt(t, "country_select"),
        O = lt(t, "inline_notice"),
        G = ll(t, "radio_group"),
        U = lt(t, "text"),
        P = lt(t, "content_url_input"),
        B = g.x.REPORT_TO_MOD.has(l.name),
        V = l.name === h.tY.MEDIA_TAKEDOWN,
        [H, W] = a.useState(!1),
        [F, z] = a.useState(!1),
        [$, K] = a.useState(S ?? ""),
        [Y, q] = a.useState(() => ({})),
        [J, Z] = a.useState(() => ({})),
        X = a.useRef(null),
        ee = a.useMemo(() => ("message" === l.name ? l.record.channel_id : void 0), [l]),
        en = a.useCallback(
            (e) => ({
                nodeRef: t.id,
                destination: e,
                textInput: null != k || null != M || null != R || G.length > 0 || null != P ? J : void 0,
                multiSelect: null != T ? { name: T.name, state: Y } : void 0,
            }),
            [t, k, M, R, G, P, T, Y, J],
        ),
        ea = a.useMemo(
            () =>
                (0, x.ks)(
                    {
                        freeTextElements: k,
                        dropdownElements: M,
                        countrySelectElement: R,
                        radioGroupElements: G,
                        multiSelectElement: T,
                        contentUrlInputElement: P,
                    },
                    { textInput: J, multiSelect: Y },
                ),
            [k, M, R, G, T, P, J, Y],
        ),
        es = a.useCallback(
            (e, t) => {
                let l = { ...Y };
                (e in Y ? delete l[e] : (l[e] = t), q(l));
            },
            [Y],
        ),
        er = a.useCallback(
            function (e, t) {
                let l = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                    n = arguments.length > 3 ? arguments[3] : void 0,
                    a = arguments.length > 4 ? arguments[4] : void 0,
                    i = { ...J };
                ((i[e] = { value: t, isValid: l }),
                    null != n && (null != a && "" !== a ? (i[n] = { value: a, isValid: l }) : delete i[n]),
                    Z(i));
            },
            [J],
        ),
        ed = a.useCallback(
            (e) => {
                d(en(e));
            },
            [d, en],
        );
    (a.useEffect(() => {
        (null != m && q(m), null != N && Z(N));
    }, [m, N]),
        a.useEffect(() => {
            null != S && K(S);
        }, [S]),
        a.useEffect(() => {
            if ("" !== $) {
                let e = setTimeout(() => {
                    let e = X.current?.parentElement;
                    null != e && e.scrollTo({ top: e.scrollHeight, behavior: "smooth" });
                }, 50);
                return () => clearTimeout(e);
            }
        }, [$]),
        a.useEffect(() => {
            if (null != T) {
                let e = T.data;
                if (null != e) for (let [t, l, n, a] of e) a && q((e) => ({ ...e, [t]: l }));
            }
        }, [T]));
    let eu = a.useCallback(
            (e) => {
                switch (e) {
                    case et.t02.UNKNOWN_TIDA_CONTENT: {
                        let e = E.intl.string(E.t["2EPoxE"]);
                        (K(e), c?.("MEDIA_TAKEDOWN_CONTENT_DETAILS", e));
                        break;
                    }
                    case et.t02.INVALID_SIGNATURE_MISMATCH:
                        K(E.intl.string(E.t.kXrnQM));
                        break;
                    case et.t02.INVALID_FORM_BODY:
                        K(E.intl.string(E.t.VjAAuP));
                        break;
                    default:
                        B ? K(E.intl.string(w.default.psKFdJ)) : K(E.intl.string(E.t.h6D8Vy));
                }
            },
            [B, c],
        ),
        eo = a.useCallback(() => {
            let t = ["", e.successNodeId];
            o(en(t))
                .then(() => {
                    (K(""), ed(t));
                })
                .catch((e) => {
                    eu(e.body?.code);
                })
                .finally(() => {
                    W(!1);
                });
        }, [e.successNodeId, en, o, ed, eu]),
        em = a.useCallback(
            (e) => {
                switch (e.type) {
                    case "done":
                    case "cancel":
                        u();
                        break;
                    case "next":
                        ed(["", e.target]);
                        break;
                    case "submit":
                        (W(!0), eo());
                }
            },
            [u, ed, eo],
        ),
        eh = a.useCallback(
            (e) => {
                if ("Enter" === e.key && !ea && !H && null != t.button) {
                    let l = e.target;
                    "BUTTON" !== l.tagName &&
                        "A" !== l.tagName &&
                        "button" !== l.getAttribute("role") &&
                        "link" !== l.getAttribute("role") &&
                        (e.preventDefault(), em(t.button));
                }
            },
            [ea, H, t.button, em],
        );
    a.useEffect(() => {
        t.is_auto_submit && !F && (z(!0), o(en(["", t.id])));
    }, [t.is_auto_submit, F, o, en, t.id]);
    let eg = a.useMemo(() => {
            var e;
            let t;
            return null != i
                ? ((e = i),
                  (t = []),
                  Object.entries(D).forEach((l) => {
                      let [n, a] = l;
                      (null == a.eligibleReportSubtypes || a.eligibleReportSubtypes.includes(e)) && t.push(n);
                  }),
                  0 === t.length ? null : t)
                : null;
        }, [i]),
        ep = null != lt(t, "ignore_users") && ("message" === l.name || "first_dm" === l.name || "user" === l.name),
        e_ = (0, A.Z)(),
        ev = (0, j.GR)(),
        eb = e_ && ev.length > 0 && null != lt(t, "share_with_parents"),
        ej = lt(t, "success"),
        eA = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tY, { element: ej }),
                (0, n.jsx)(te, { node: t, isModeratorReport: B, isTidaReport: V, hideTitle: !0 }),
                (0, n.jsx)(tn, { node: t }),
            ],
        });
    return (0, n.jsxs)("div", {
        className: ec.kL,
        onKeyDown: eh,
        children: [
            (0, n.jsx)("div", {
                className: ec.U1,
                children:
                    null != t.header && "" !== t.header
                        ? (0, n.jsx)(p.D, {
                              variant: "heading-lg/semibold",
                              color: "text-strong",
                              id: y,
                              children: t.header,
                          })
                        : null,
            }),
            (0, n.jsx)("div", { className: ec.b, children: (0, n.jsx)(_.J, { onClick: u }) }),
            null == ej &&
                (0, n.jsx)(s.rQ, {
                    "data-migration-pending": !0,
                    separator: !1,
                    direction: b.A.Direction.VERTICAL,
                    className: ec.wx,
                    children: eA,
                }),
            (0, n.jsxs)(s.$m, {
                "data-migration-pending": !0,
                className: ec.rf,
                children: [
                    null != ej && (0, n.jsx)("div", { className: ec.lM, children: eA }),
                    null != C && (0, n.jsx)(t0, { element: C }),
                    null != U && (0, n.jsx)(tJ, { element: U }),
                    null != lt(t, "message_preview") &&
                        ("message" === l.name || "first_dm" === l.name || "report_to_mod_message" === l.name) &&
                        (0, n.jsx)(tv, { message: l.record }),
                    null != lt(t, "user_preview") && "user" === l.name ? (0, n.jsx)(t2, { user: l.record }) : null,
                    null != lt(t, "widget_preview") && "widget" === l.name
                        ? (0, n.jsx)(t7, { widget: l.widget, userId: l.user_id })
                        : null,
                    null != lt(t, "guild_preview") && "guild" === l.name ? (0, n.jsx)(e8, { guild: l.record }) : null,
                    null != lt(t, "breadcrumbs") && (0, n.jsx)(ei, { isModeratorReport: B, history: r }),
                    (function (e) {
                        let { elements: t } = e;
                        return t.some((e) => {
                            let { type: t } = e;
                            return t6.includes(t);
                        });
                    })(t) &&
                        (0, n.jsxs)(tM, {
                            children: [
                                ep &&
                                    (0, n.jsx)(tt, {
                                        user: "user" === l.name ? l.record : l.record.author,
                                        channelId: ee,
                                        reportId: f,
                                    }),
                                eb && (0, n.jsx)(tF, { parents: ev }),
                                null != lt(t, "block_users") &&
                                    ("message" === l.name ||
                                        "first_dm" === l.name ||
                                        "user" === l.name ||
                                        "report_to_mod_message" === l.name ||
                                        ("application" === l.name && null != l.record.bot)) &&
                                    (0, n.jsx)(el, {
                                        user:
                                            "application" === l.name
                                                ? l.record.bot
                                                : "user" === l.name
                                                  ? l.record
                                                  : l.record.author,
                                        channelId: ee,
                                        reportId: f,
                                        reportType: l,
                                    }),
                                !ep &&
                                    null != lt(t, "mute_users") &&
                                    ("message" === l.name ||
                                        "first_dm" === l.name ||
                                        "user" === l.name ||
                                        "report_to_mod_message" === l.name) &&
                                    (0, n.jsx)(tE, {
                                        user: "user" === l.name ? l.record : l.record.author,
                                        channelId: ee,
                                        reportId: f,
                                    }),
                                null != lt(t, "delete_message") &&
                                    ("message" === l.name || "report_to_mod_message" === l.name) &&
                                    (0, n.jsx)(eB, { message: l.record, reportId: f }),
                                null != lt(t, "leave_guild") &&
                                    "guild" === l.name &&
                                    (0, n.jsx)(td, { guildId: l.record.id, reportId: f }),
                                null != lt(t, "deauthorize_app") &&
                                    "application" === l.name &&
                                    (0, n.jsx)(eL, { application: l.record, reportId: f }),
                                null != lt(t, "deauthorize_app") &&
                                    "application" === l.name &&
                                    (0, n.jsx)(tw, { application: l.record, reportId: f }),
                            ],
                        }),
                    null != lt(t, "settings_upsells") &&
                        ("message" === l.name || "report_to_mod_message" === l.name) &&
                        null != eg &&
                        (0, n.jsx)(tV, {
                            settingsUpsells: eg,
                            channelId: l.record.channel_id,
                            onModalClose: u,
                            reportId: f,
                            reportType: l,
                            reportSubType: i,
                        }),
                    null != lt(t, "channel_preview") &&
                        "stage_channel" === l.name &&
                        (0, n.jsx)(t$, { stageInstance: l.record }),
                    null != lt(t, "guild_scheduled_event_preview") &&
                        "guild_scheduled_event" === l.name &&
                        (0, n.jsx)(e7, { event: l.record }),
                    null != lt(t, "guild_directory_entry_preview") &&
                        "guild_directory_entry" === l.name &&
                        (0, n.jsx)(e1, { entry: l.record }),
                    null != lt(t, "guild_discovery_preview") &&
                        "guild_discovery" === l.name &&
                        (0, n.jsx)(e2, { entry: l.record }),
                    null != lt(t, "app_preview") && "application" === l.name && (0, n.jsx)(Q, { entry: l.record }),
                    null != T && (0, n.jsx)(tf, { element: T, onChange: es, state: Y }),
                    le.includes(l.name) && null != P && (0, n.jsx)(ek, { element: P, onChange: er, state: J }),
                    le.includes(l.name) &&
                        null != M &&
                        M.length > 0 &&
                        (0, n.jsx)("div", { children: (0, n.jsx)(eW, { elements: M, onChange: er, state: J }) }),
                    G.map((e) => (0, n.jsx)(tI, { element: e, onChange: er, state: J }, e.name)),
                    null != O &&
                        (function (e, t, l) {
                            let { visible_when: n } = e.data;
                            if (null == n) return !0;
                            let a =
                                null != n.element_name
                                    ? t.elements.find((e) => {
                                          let { name: t } = e;
                                          return t === n.element_name;
                                      })
                                    : lt(t, n.element_type);
                            return null != a && l?.[a.name]?.value === n.value;
                        })(O, t, J) &&
                        (0, n.jsx)(ti, { element: O }),
                    null != R && (0, n.jsx)(eR, { element: R, onChange: er, state: J }),
                    le.includes(l.name) &&
                        null != k &&
                        k.length > 0 &&
                        (0, n.jsx)(eJ, { elements: k, onChange: er, state: J }),
                    ((null != t.children && t.children.length > 0) || (null != I && I.length > 0)) &&
                        (0, n.jsxs)("div", {
                            className: ec.qI,
                            children: [
                                (0, n.jsx)(ex, { node: t, onSelectChild: ed, nodeMap: e.nodeMap }),
                                null != I && I.length > 0 ? (0, n.jsx)(eQ, { elements: I }) : null,
                            ],
                        }),
                    "" !== $
                        ? (0, n.jsx)("div", {
                              ref: X,
                              children: (0, n.jsx)(v.w, { type: "critical", message: $, role: "alert" }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(L, {
                button: t.button,
                submitting: H,
                disableNext: ea,
                isModeratorReport: B,
                onClick: em,
                onBackClicked: e.onNavigateBack,
                canNavigateBack: r.length > 0,
                className: ec.qr,
            }),
        ],
    });
};
var la = l(543829);
let li = (e) => {
    let {
            reportType: t,
            menu: l,
            modalProps: g,
            onSubmit: p,
            onNavigate: _,
            emailToken: v,
            isAuthenticated: b = !0,
        } = e,
        j = (0, o.GV)(),
        { nodes: A, root_node_id: f, success_node_id: N, fail_node_id: S } = l,
        [y, E] = a.useState(f),
        [T, C] = a.useState(void 0),
        [I, k] = a.useState(void 0),
        [M, D] = a.useState([]),
        [R, O] = a.useState(void 0),
        [w, L] = a.useState(void 0),
        [G, U] = a.useState(void 0);
    (0, d.Ay)(() => {
        (0, m.VE)();
    });
    let P = (e) => {
        let { destination: l } = e,
            [, n] = l,
            a = A[n];
        if (void 0 === a) return void c.A.increment({ name: i.K.IN_APP_REPORT_NAVIGATE_TO_NONEXISTENT_NODE });
        if (a.elements.some((e) => "skip" === e.type) && a.button?.type === "next")
            return P({ ...e, destination: ["", a.button.target] });
        if (
            (D([...M, e]),
            null != a.key && _?.(a.key),
            C(void 0),
            k(void 0),
            t.name === h.t0.MESSAGE || t.name === h.t0.FIRST_DM)
        ) {
            let e = t.record.id;
            u.Ay.trackWithMetadata(et.HAw.IAR_NAVIGATE, {
                message_id: e,
                content_type: t.name,
                report_sub_type: a.report_type,
                current_node: A[y].id,
                next_node: a.id,
            });
        }
        E(n);
    };
    async function B(e) {
        let n = b ? await (0, x.zC)(l, t, [...M, e]) : await (0, x.bo)(l, t, [...M, e], v),
            a = n?.body?.report_id;
        (null != a && O(a), L(A[e.nodeRef].report_type), p?.(a));
    }
    function V() {
        if (M.length < 1) return;
        let e = [...M],
            l = e.pop(),
            n = l?.nodeRef ?? f;
        if (t.name === h.t0.MESSAGE || t.name === h.t0.FIRST_DM) {
            let e = t.record.id;
            u.Ay.trackWithMetadata(et.HAw.IAR_NAVIGATE, {
                message_id: e,
                content_type: t.name,
                report_sub_type: A[n].report_type,
                current_node: A[y].id,
                next_node: A[n].id,
            });
        }
        (C(l?.multiSelect?.state), k(l?.textInput), E(n), D(e), _?.(".."));
    }
    let H = a.useCallback(
        (e, t) => {
            let l;
            for (let t in A) {
                let n = A[t];
                if (n.key === e) {
                    l = n;
                    break;
                }
            }
            if (null == l) return;
            let n = M.findIndex((e) => e.nodeRef === l.id);
            if (n >= 0) {
                let e = M.slice(0, n),
                    t = M[n];
                (k(t?.textInput), C(t?.multiSelect?.state), D(e));
            } else (D([]), k(void 0), C(void 0));
            (U(t), E(l.id));
        },
        [A, M],
    );
    a.useEffect(() => {
        null != G && U(void 0);
    }, [G]);
    let W = a.useMemo(() => {
        let e = [],
            t = [];
        for (let l in A) {
            let n = A[l];
            if (n.id !== N && n.id !== S && n.id !== f) {
                if (n.key.endsWith("_SUBMIT") || n.button?.type === "submit") {
                    t.push(n);
                    continue;
                }
                if ((e.push(n), n.button?.type === "next")) {
                    let t = n.button?.target,
                        l = e.indexOf(A[t]);
                    -1 !== l && (e.splice(l, 1), e.push(A[t]));
                }
            }
        }
        return [A[f], ...e, ...t, A[N], A[S]];
    }, [A, f, S, N]);
    return (0, n.jsx)(s.EO, {
        "data-migration-pending": !0,
        transitionState: g.transitionState,
        "aria-labelledby": j,
        parentComponent: "InAppReportModal",
        children: (0, n.jsx)(r.t, {
            width: 440,
            activeSlide: y,
            centered: !1,
            children: W.map((e) =>
                (0, n.jsx)(
                    r.q,
                    {
                        id: e.id,
                        children: (0, n.jsx)("div", {
                            className: la.B,
                            children: (0, n.jsx)(ln, {
                                node: e,
                                reportType: t,
                                reportSubType: w,
                                history: M,
                                onModalClose: g.onClose,
                                onSelectChild: P,
                                onNavigateBack: V,
                                onNavigateToNode: H,
                                multiSelect: T,
                                textInput: I,
                                successNodeId: N,
                                failNodeId: S,
                                onSubmit: B,
                                reportId: R,
                                nodeMap: A,
                                initialErrorMessage: e.id === y ? G : void 0,
                                headerId: e.id === y ? j : void 0,
                            }),
                        }),
                    },
                    e.id,
                ),
            ),
        }),
    });
};
