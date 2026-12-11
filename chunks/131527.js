(i.d(t, { default: () => ef }), i(321073));
var n = i(477900),
    l = i(582128),
    s = i(435558),
    a = i.n(s),
    r = i(536637),
    o = i.n(r),
    d = i(855986),
    h = i(646514),
    u = i(417048),
    c = i(444550),
    g = i(404938),
    m = i(331322),
    N = i(143129),
    f = i(691885),
    p = i(404778),
    A = i(771871),
    S = i(611677),
    b = i(452027),
    x = i(28863),
    j = i(834730),
    v = i(602853),
    _ = i(534514),
    E = i(866665),
    L = i(832712),
    C = i(544743),
    O = i(999903),
    G = i(47167),
    M = i(713654),
    y = i(143133),
    T = i(585510),
    I = i(610136),
    w = i(594061),
    R = i(95701),
    D = i(734057),
    U = i(769765),
    k = i(498642),
    P = i(71393),
    Y = i(994500),
    H = i(543465),
    B = i(287809),
    F = i(403362),
    Z = i(975571),
    V = i(477427),
    W = i(769591),
    z = i(77692),
    Q = i(568385),
    J = i(993077),
    K = i(414079),
    $ = i(235986),
    X = i(393432),
    q = i(652215),
    ee = i(790782),
    et = i(355097),
    ei = i(146587),
    en = i(858177);
function el(e, t, i) {
    let n = H.Ay.getChannelIdFlags(e.getGuildId(), e.id);
    return t === q.orn.NULL
        ? (0, X.PW)(n)
        : (0, X.mD)(n, i || t === q.orn.ALL_MESSAGES ? et.vv.UNREADS_ALL_MESSAGES : et.vv.UNREADS_ONLY_MENTIONS);
}
class es extends l.PureComponent {
    _timeout;
    contentDomRef = l.createRef();
    state = { highlight: !1 };
    highlight() {
        this.setState({ highlight: !0 }, () => {
            (null != this._timeout && clearTimeout(this._timeout), (this._timeout = setTimeout(this.unhighlight, 1e3)));
        });
    }
    unhighlight = () => {
        this.setState({ highlight: !1 });
    };
    componentDidMount() {
        this.props.autoFocus && (this.contentDomRef.current?.scrollIntoView({ behavior: "smooth" }), this.highlight());
    }
    componentWillUnmount() {
        null != this._timeout && clearTimeout(this._timeout);
    }
    setMessageNotification(e, t, i, n) {
        let { channel: l } = this.props,
            s = l.getGuildId();
        null != s &&
            L.A.updateChannelOverrideSettings({
                guildId: s,
                channelId: l.id,
                settings: { message_notifications: e, muted: t ?? !1, ...(null != n ? { flags: n } : {}) },
                label: i,
            });
    }
    getUnreadFlags(e, t) {
        let { channel: i, showHybridOption: n } = this.props;
        return n ? el(i, e, t) : void 0;
    }
    handleRadioChange(e, t) {
        this.setMessageNotification(e, void 0, V.G_.notifications(e), this.getUnreadFlags(e, t));
    }
    handleMute = (e) => {
        let { messageNotifications: t } = this.props;
        this.setMessageNotification(t ?? q.orn.NULL, e, V.G_.muted(e));
    };
    handleDelete = () => {
        let { onDelete: e, channel: t, useNewNotifications: i } = this.props;
        (this.setMessageNotification(q.orn.NULL, !1, V.fd.OverrideDeleted, i ? el(t, q.orn.NULL, !1) : void 0),
            null != e && e(t.id));
    };
    getChannelNameForLabel() {
        return (0, G.m1)(this.props.channel, B.default, Y.A);
    }
    getOverrideLabelId(e) {
        return `channel-override-${this.props.channel.id}-${e}`;
    }
    renderMessageNotificationsRadioOption(e) {
        let t,
            i,
            l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            {
                messageNotifications: s,
                guildMuted: a,
                guildMessageNotifications: r,
                showHybridOption: o,
                unreadSetting: d,
            } = this.props,
            h = s === e;
        ((null == s || s === q.orn.NULL) && e === r && (h = !0),
            o && e === q.orn.ONLY_MENTIONS && (h = h && (d === ee.e.ALL_MESSAGES) === l));
        let u = this.getChannelNameForLabel();
        l
            ? ((t = ei.intl.formatToPlainString(ei.t["VGLEq/"], { channelName: u })), (i = "hybrid"))
            : e === q.orn.ALL_MESSAGES
              ? ((t = ei.intl.formatToPlainString(ei.t.TjtVTh, { channelName: u })), (i = "all"))
              : e === q.orn.ONLY_MENTIONS
                ? ((t = ei.intl.formatToPlainString(ei.t["3oPQOG"], { channelName: u })), (i = "mentions"))
                : ((t = ei.intl.formatToPlainString(ei.t.BvQ24S, { channelName: u })), (i = "nothing"));
        let c = this.getOverrideLabelId(i);
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(z.s, { id: c, children: t }),
                (0, n.jsx)(Q.J, {
                    checked: !a && h,
                    disabled: a,
                    labeledBy: c,
                    onChange: this.handleRadioChange.bind(this, e, l),
                }),
            ],
        });
    }
    renderName() {
        let e,
            t,
            { channel: i } = this.props;
        null != i.parent_id && (e = D.A.getChannel(i.parent_id));
        let l = (0, M.gU)(i);
        if (i.type === q.rbe.GUILD_CATEGORY && null != i.guild_id && "" !== i.guild_id) {
            let e = U.A.getCategories(i.guild_id);
            t = ei.intl.formatToPlainString(ei.t["2KzH89"], { num: null != e[i.id] ? e[i.id].length : 0 });
        } else
            t =
                null != e
                    ? ei.intl.formatToPlainString(ei.t.L1zJgb, { categoryName: (0, G.m1)(e, B.default, Y.A) })
                    : ei.intl.string(ei.t.uIzfCE);
        return (0, n.jsxs)($.A, {
            grow: 1,
            className: en.VW,
            role: "cell",
            children: [
                null != l ? (0, n.jsx)(l, { className: en.Kk }) : null,
                (0, n.jsxs)("div", {
                    className: en.aT,
                    children: [
                        (0, n.jsx)(j.E, {
                            variant: "body-md/semibold",
                            className: en.HA,
                            children: (0, G.m1)(i, B.default, Y.A),
                        }),
                        (0, n.jsx)(j.E, { variant: "body-xs/normal", className: en.uM, children: t }),
                    ],
                }),
            ],
        });
    }
    renderOptions() {
        let { muted: e, guildMuted: t, useNewNotifications: i, showHybridOption: l } = this.props;
        return (0, n.jsxs)($.A, {
            grow: 0,
            shrink: 0,
            role: "presentation",
            className: en.Pm,
            justify: $.A.Justify.AROUND,
            align: $.A.Align.CENTER,
            children: [
                (0, n.jsx)($.A.Child, {
                    wrap: !0,
                    grow: 0,
                    shrink: 0,
                    role: "cell",
                    className: t ? en.mH : en.HI,
                    children: this.renderMessageNotificationsRadioOption(q.orn.ALL_MESSAGES),
                }),
                i
                    ? (0, n.jsx)($.A.Child, {
                          wrap: !0,
                          grow: 0,
                          shrink: 0,
                          role: "cell",
                          className: t ? en.mH : en.HI,
                          children: l ? this.renderMessageNotificationsRadioOption(q.orn.ONLY_MENTIONS, !0) : null,
                      })
                    : null,
                (0, n.jsx)($.A.Child, {
                    wrap: !0,
                    grow: 0,
                    shrink: 0,
                    role: "cell",
                    className: t ? en.mH : en.HI,
                    children: this.renderMessageNotificationsRadioOption(q.orn.ONLY_MENTIONS),
                }),
                i
                    ? null
                    : (0, n.jsx)($.A.Child, {
                          wrap: !0,
                          grow: 0,
                          shrink: 0,
                          role: "cell",
                          className: t ? en.mH : en.HI,
                          children: this.renderMessageNotificationsRadioOption(q.orn.NO_MESSAGES),
                      }),
                (0, n.jsxs)($.A.Child, {
                    wrap: !0,
                    grow: 0,
                    shrink: 0,
                    role: "cell",
                    className: en.dy,
                    children: [
                        (0, n.jsx)(z.s, {
                            id: this.getOverrideLabelId("mute"),
                            children: ei.intl.formatToPlainString(ei.t.UovZPr, {
                                channelName: this.getChannelNameForLabel(),
                            }),
                        }),
                        (0, n.jsx)(Q.J, {
                            checked: e,
                            labeledBy: this.getOverrideLabelId("mute"),
                            onChange: this.handleMute,
                        }),
                    ],
                }),
            ],
        });
    }
    render() {
        let { highlight: e } = this.state,
            { channel: t } = this.props;
        return (0, n.jsxs)(J.Z, {
            ref: this.contentDomRef,
            outline: !0,
            editable: !0,
            role: "row",
            className: e ? en.J$ : en.$Z,
            children: [
                this.renderName(),
                this.renderOptions(),
                (0, n.jsx)("div", {
                    role: "cell",
                    children: (0, n.jsx)(K.A, {
                        "aria-label": ei.intl.formatToPlainString(ei.t.Gd4bTU, { name: (0, G.m1)(t, B.default, Y.A) }),
                        className: en.ZY,
                        onClick: this.handleDelete,
                    }),
                }),
            ],
        });
    }
}
var ea = i(290782);
let er = "hybrid",
    eo = { ignoreMute: !1, ignoreUnreadSetting: !1, ignoreNotificationSetting: !1 };
function ed(e) {
    let { label: t, channelId: i } = e,
        [l, s] = (0, d.yK)([D.A], () => {
            let e = D.A.getChannel(i);
            return [e, e?.parent_id != null ? D.A.getChannel(e.parent_id) : null];
        });
    return null == l ? t : (0, n.jsx)(u.X, { icon: (0, M.gU)(l), title: t, subtitle: s?.name });
}
function eh(e) {
    let { muteConfig: t, muted: i, guild: l, handleCheckboxChange: s } = e,
        a = t?.selected_time_window ?? et.Xx.ALWAYS;
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: en.bj,
              children: [
                  (0, n.jsxs)(m.B, {
                      gap: 20,
                      children: [
                          (0, n.jsx)(N.d, {
                              label: ei.intl.formatToPlainString(ei.t["J+7D9E"], { name: l.name }),
                              description: ei.intl.string(ei.t["8wbTQ6"]),
                              checked: i,
                              onChange: (e) => s("muted", e, V.G_.muted(e)),
                          }),
                          i
                              ? (0, n.jsx)(f.l, {
                                    label: ei.intl.string(ei.t.Ztu2Yo),
                                    options: (0, W.b8)(),
                                    value: a,
                                    onSelectionChange: function (e) {
                                        if (null == l) return;
                                        let t = e > 0 ? o()().add(e, "second").toISOString() : null;
                                        L.A.updateGuildNotificationSettings(
                                            l.id,
                                            { muted: !0, mute_config: { selected_time_window: e, end_time: t } },
                                            V.fd.Muted,
                                        );
                                    },
                                    selectionMode: "single",
                                    fullWidth: !0,
                                })
                              : null,
                      ],
                  }),
                  (0, n.jsx)(p.c, { gap: 20 }),
              ],
          });
}
function eu(e) {
    let {
            muted: t,
            messageNotifications: i,
            unreadSetting: l,
            memberCount: s,
            useNewNotifications: a,
            onChange: r,
        } = e,
        o = a && i === q.orn.ONLY_MENTIONS && l === ee.e.ALL_MESSAGES ? er : i;
    return (0, n.jsxs)("div", {
        className: en.YK,
        children: [
            (0, n.jsx)("div", {
                className: en.bj,
                children: (0, n.jsx)(A.z, {
                    label: ei.intl.string(ei.t.lprV7V),
                    disabled: t,
                    value: o,
                    onChange: r,
                    options: [
                        {
                            name: ei.intl.string((0, y.dU)(ei.t["n/bTaY"], ea.default["79PRzg"])),
                            value: q.orn.ALL_MESSAGES,
                            desc: null != s && s >= 2500 ? ei.intl.string(ei.t.Dh5p5j) : null,
                        },
                        ...(a ? [{ name: ei.intl.string(ei.t.JzbSEY), value: er }] : []),
                        { name: ei.intl.format(ei.t.L2hmYy, {}), value: q.orn.ONLY_MENTIONS },
                        { name: ei.intl.string(ei.t.CtVGyQ), value: q.orn.NO_MESSAGES },
                    ],
                }),
            }),
            (0, n.jsx)(p.c, {}),
        ],
    });
}
function ec(e) {
    let { guildId: t } = e,
        i = (0, T._g)(t),
        l = (0, d.bG)([I.A], () => I.A.getGuildAlertSettings()[t]);
    if (i)
        return (0, n.jsxs)("div", {
            className: en.YK,
            children: [
                (0, n.jsx)(S.l, {
                    className: en.bj,
                    children: (0, n.jsxs)(b.D, {
                        label: ei.intl.string(ei.t.D9yVAH),
                        description: ei.intl.string(ei.t["0PhAOH"]),
                        children: [
                            (0, n.jsx)(N.d, {
                                label: ei.intl.string(ei.t.u6dc5B),
                                description: ei.intl.string(ei.t.z8Td48),
                                checked: !l?.disableRaidAlertNag,
                                onChange: (e) =>
                                    (0, w.TG)(
                                        t,
                                        (t) => {
                                            t.disableRaidAlertNag = !e;
                                        },
                                        w.Sb.INFREQUENT_USER_ACTION,
                                    ),
                            }),
                            (0, n.jsx)(N.d, {
                                label: ei.intl.string(ei.t.P8MG6q),
                                description: ei.intl.string(ei.t.PyxXs8),
                                checked: !l?.disableRaidAlertPush,
                                onChange: (e) =>
                                    (0, w.TG)(
                                        t,
                                        (t) => {
                                            t.disableRaidAlertPush = !e;
                                        },
                                        w.Sb.INFREQUENT_USER_ACTION,
                                    ),
                            }),
                        ],
                    }),
                }),
                (0, n.jsx)(p.c, {}),
            ],
        });
}
function eg(e) {
    let {
        suppressEveryone: t,
        suppressRoles: i,
        handleCheckboxChange: l,
        notifyHighlights: s,
        muteEvents: a,
        mobilePush: r,
        muted: o,
        guildId: d,
    } = e;
    return (0, n.jsxs)(m.B, {
        className: en.bj,
        gap: 16,
        children: [
            (0, n.jsx)(N.d, {
                label: ei.intl.format(ei.t.OWiWAp, {}),
                onChange: (e) => l("suppress_everyone", e, V.G_.suppressEveryone(e)),
                checked: t,
            }),
            (0, n.jsx)(p.c, {}),
            (0, n.jsx)(N.d, {
                label: ei.intl.string((0, y.dU)(ei.t["O/QdoD"], ea.default.kCNWUf)),
                onChange: (e) => l("suppress_roles", e, V.G_.suppressRoles(e)),
                checked: i,
            }),
            (0, n.jsx)(p.c, {}),
            (0, n.jsxs)(m.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(N.d, {
                        label: ei.intl.string((0, y.dU)(ei.t.gPuteJ, ea.default.FMsZuY)),
                        onChange: (e) => {
                            L.A.updateGuildNotificationSettings(
                                d,
                                { notify_highlights: e ? q.guM.DISABLED : q.guM.ENABLED },
                                V.G_.highlights(!e),
                            );
                        },
                        checked: o || s === q.guM.DISABLED,
                        disabled: o,
                        description: ei.intl.string(ei.t["Vw/Xn8"]),
                    }),
                    (0, n.jsx)(x.Anchor, {
                        href: Z.A.getArticleURL(q.MVz.HIGHLIGHTS),
                        children: (0, n.jsx)(j.E, {
                            variant: "body-sm/normal",
                            color: "text-link",
                            children: ei.intl.string(ei.t.PRBn9K),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(p.c, {}),
            (0, n.jsx)(N.d, {
                label: ei.intl.string((0, y.dU)(ei.t.ONG3Yz, ea.default.bs2iR4)),
                checked: a,
                onChange: (e) => l("mute_scheduled_events", e, V.G_.mutedEvents(e)),
            }),
            (0, n.jsx)(p.c, {}),
            (0, n.jsx)(N.d, {
                label: ei.intl.string((0, y.dU)(ei.t.h1DL66, ea.default["A+F2ZF"])),
                checked: !o && r,
                disabled: o,
                onChange: (e) => l("mobile_push", e, V.G_.mobilePush(e)),
            }),
        ],
    });
}
function em(e) {
    let { setNewChannelOverrides: t, newChannelOverrides: i, setLatestOverrideId: l, channels: s, categories: r } = e,
        o = a()(s)
            .filter((e) => {
                let { channel: t } = e;
                return t.type !== q.rbe.GUILD_CATEGORY || (null != r[t.id] && r[t.id].length > 0);
            })
            .map((e) => {
                let { channel: t } = e;
                return { value: t.id, label: (0, G.m1)(t, B.default, Y.A) };
            })
            .value();
    return (0, n.jsx)("div", {
        className: en.bj,
        children: (0, n.jsx)(c.p, {
            label: ei.intl.string(ei.t["Z+oF8h"]),
            description: ei.intl.string(ei.t["2Y9ZfA"]),
            value: "",
            placeholder: ei.intl.string(ei.t["Z+oF8h"]),
            renderOptionLabel: function (e) {
                return (0, n.jsx)(ed, { label: e.label, channelId: e.value });
            },
            options: o,
            onChange: function (e) {
                if (null == e) return;
                let n = new Set(i);
                (n.add(e), t(n), l(e));
            },
            "data-migration-pending": !0,
        }),
    });
}
function eN(e) {
    let {
            newChannelOverrides: t,
            channelOverrides: i,
            channels: s,
            categories: a,
            muted: r,
            setNewChannelOverrides: o,
            latestOverrideId: u,
            messageNotifications: c,
            useNewNotifications: g,
        } = e,
        m = l.useMemo(() => new Set([...t, ...(0, W.ct)(i, g ? eo : void 0)]), [i, t, g]),
        N = (0, d.cf)(
            [H.Ay],
            () => {
                let e = {};
                if (g) for (let { channel: t } of s) m.has(t.id) && (e[t.id] = H.Ay.resolveUnreadSetting(t));
                return e;
            },
            [g, s, m],
        ),
        f = (0, v.r)(h.A.unsafe_rawColors.GREEN_360).hex();
    function p(e) {
        let i = new Set(t);
        (i.delete(e), o(i));
    }
    let A = s
        .map((e) => {
            let { channel: t } = e;
            if (!m.has(t.id) || (null != a[t.id] && 0 === a[t.id].length)) return null;
            let l = i[t.id];
            return (0, n.jsx)(
                es,
                {
                    channel: t,
                    guildMuted: r,
                    muted: null != l && (0, C.tG)(l),
                    messageNotifications: null != l ? l.message_notifications : null,
                    guildMessageNotifications: c,
                    useNewNotifications: g,
                    showHybridOption: g && R.B4.has(t.type),
                    unreadSetting: N[t.id] ?? ee.e.UNSET,
                    onDelete: p,
                    checkboxColor: f,
                    autoFocus: t.id === u,
                },
                t.id,
            );
        })
        .filter(F.Vq);
    return (
        (0 === m.size || 0 === A.length) &&
            A.push(
                (0, n.jsx)(
                    "div",
                    {
                        className: en.uZ,
                        role: "row",
                        children: (0, n.jsx)("div", {
                            role: "cell",
                            children: (0, n.jsx)(j.E, {
                                className: en.sr,
                                variant: "body-sm/semibold",
                                children: ei.intl.string(ei.t["2Y9ZfA"]),
                            }),
                        }),
                    },
                    "placeholder",
                ),
            ),
        (0, n.jsxs)("div", {
            role: "table",
            "aria-label": ei.intl.string(ei.t.O4TIvi),
            children: [
                (0, n.jsxs)("div", {
                    className: en.n_,
                    role: "row",
                    children: [
                        (0, n.jsx)("div", {
                            className: en.$m,
                            role: "columnheader",
                            children: (0, n.jsx)(_.D, {
                                variant: "body-sm/medium",
                                className: en.Bv,
                                children: ei.intl.string(ei.t.uShwWv),
                            }),
                        }),
                        (0, n.jsx)("div", {
                            className: en.Lv,
                            role: "columnheader",
                            children: (0, n.jsx)(_.D, {
                                variant: "body-sm/medium",
                                className: en.BO,
                                children: ei.intl.string(ei.t.e29Z12),
                            }),
                        }),
                        g
                            ? (0, n.jsx)("div", {
                                  className: en.Lv,
                                  role: "columnheader",
                                  children: (0, n.jsx)(_.D, {
                                      variant: "body-sm/medium",
                                      className: en.BO,
                                      children: ei.intl.string(ei.t.SCAPTL),
                                  }),
                              })
                            : null,
                        (0, n.jsx)("div", {
                            className: en.Lv,
                            role: "columnheader",
                            children: (0, n.jsx)(_.D, {
                                variant: "body-sm/medium",
                                className: en.BO,
                                children: ei.intl.string(ei.t.DD6gNd),
                            }),
                        }),
                        g
                            ? null
                            : (0, n.jsx)("div", {
                                  className: en.Lv,
                                  role: "columnheader",
                                  children: (0, n.jsx)(_.D, {
                                      variant: "body-sm/medium",
                                      className: en.BO,
                                      children: ei.intl.string(ei.t.CtVGyQ),
                                  }),
                              }),
                        (0, n.jsx)("div", {
                            className: en.Lv,
                            role: "columnheader",
                            children: (0, n.jsx)(_.D, {
                                variant: "body-sm/medium",
                                className: en.BO,
                                children: (0, n.jsx)(E.m, {
                                    text: ei.intl.string(ei.t["8wbTQ6"]),
                                    position: "bottom",
                                    children: (0, n.jsx)("span", { children: ei.intl.string(ei.t.sWmtI6) }),
                                }),
                            }),
                        }),
                    ],
                }),
                A,
            ],
        })
    );
}
function ef(e) {
    let { guildId: t, onClose: i, transitionState: s } = e,
        a = (0, d.bG)([U.A], () => U.A.getCategories(t)),
        r = (0, d.bG)([P.A], () => P.A.getGuild(t)),
        o = (0, d.bG)([k.A], () => k.A.getMemberCount(t)),
        h = (0, W.os)("NotificationSettingsModal"),
        {
            suppressEveryone: u,
            suppressRoles: c,
            muteEvents: m,
            mobilePush: N,
            muted: f,
            muteConfig: p,
            messageNotifications: A,
            unreadSetting: S,
            channelOverrides: b,
            notifyHighlights: x,
        } = (0, d.cf)([H.Ay], () => ({
            suppressEveryone: H.Ay.isSuppressEveryoneEnabled(t),
            suppressRoles: H.Ay.isSuppressRolesEnabled(t),
            muteEvents: H.Ay.isMuteScheduledEventsEnabled(t),
            mobilePush: H.Ay.isMobilePushEnabled(t),
            muted: H.Ay.isMuted(t),
            muteConfig: H.Ay.getMuteConfig(t),
            messageNotifications: H.Ay.getMessageNotifications(t),
            unreadSetting: H.Ay.getGuildUnreadSetting(t),
            channelOverrides: H.Ay.getChannelOverrides(t),
            notifyHighlights: H.Ay.getNotifyHighlights(t),
        })),
        [j, v] = l.useState(new Set()),
        [_, E] = l.useState(null),
        C = l.useMemo(
            () =>
                (0, O.A)(a._categories, a, (e) => {
                    let {
                        channel: { type: t },
                    } = e;
                    return (0, R.tr)(t) || t === q.rbe.GUILD_CATEGORY;
                }),
            [a],
        );
    function G(e, i, n) {
        L.A.updateGuildNotificationSettings(t, { [e]: i }, n);
    }
    return (0, n.jsxs)(g.a, {
        title: ei.intl.string(ei.t.h850Ss),
        actions: [{ text: ei.intl.string(ei.t.i4jeWR), onClick: i }],
        onClose: i,
        transitionState: s,
        children: [
            (0, n.jsx)(eh, { muteConfig: p, muted: f, guild: r, handleCheckboxChange: G }),
            (0, n.jsx)(eu, {
                muted: f,
                messageNotifications: A,
                unreadSetting: S,
                memberCount: o,
                useNewNotifications: h,
                onChange: function (e) {
                    let i = e === er ? q.orn.ONLY_MENTIONS : e,
                        n = V.G_.notifications(i);
                    if (!h) return void L.A.updateGuildNotificationSettings(t, { message_notifications: i }, n);
                    let l =
                        e === er || i === q.orn.ALL_MESSAGES ? et.n3.UNREADS_ALL_MESSAGES : et.n3.UNREADS_ONLY_MENTIONS;
                    L.A.updateGuildNotificationSettings(
                        t,
                        { message_notifications: i, flags: (0, X.md)(H.Ay.getGuildFlags(t), l) },
                        n,
                    );
                },
            }),
            (0, n.jsx)(ec, { guildId: t }),
            (0, n.jsx)(eg, {
                suppressEveryone: u,
                suppressRoles: c,
                handleCheckboxChange: G,
                notifyHighlights: x,
                muteEvents: m,
                mobilePush: N,
                muted: f,
                guildId: t,
            }),
            (0, n.jsx)(em, {
                setNewChannelOverrides: v,
                newChannelOverrides: j,
                setLatestOverrideId: E,
                channels: C,
                categories: a,
            }),
            (0, n.jsx)(eN, {
                newChannelOverrides: j,
                channelOverrides: b,
                channels: C,
                categories: a,
                muted: f,
                setNewChannelOverrides: v,
                latestOverrideId: _,
                messageNotifications: A,
                useNewNotifications: h,
            }),
        ],
    });
}
