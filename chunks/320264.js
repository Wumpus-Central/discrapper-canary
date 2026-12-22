n.d(t, {
    lg: () => Y,
    c3: () => V,
    IH: () => K,
    nG: () => F,
    OS: () => G,
    Y9: () => z,
    vw: () => Q,
    N_: () => Z,
    Q7: () => w,
    KJ: () => H,
    TT: () => q,
    Jv: () => W,
    M2: () => B,
});
var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(939249),
    o = n(97808),
    c = n(778712),
    u = n(685761),
    d = n(173936),
    h = n(99677),
    C = n(194261),
    _ = n(34188),
    A = n(577473),
    E = n(403581),
    f = n(323384),
    g = n(625903),
    p = n(659421),
    T = n(329308),
    m = n(571694),
    S = n(47167),
    N = n(713654),
    I = n(62986);
let O = function (e) {
    let { value: t = 0, text: n, className: r, lowImportance: l, ...a } = e;
    return null != n
        ? (0, i.jsx)("div", { className: s()(I.i, r, l && I.H), ...a, children: n })
        : t > 0
          ? (0, i.jsx)("div", { className: s()(I.i, r, l && I.H), ...a, children: t })
          : null;
};
var L = n(769015),
    b = n(106191),
    v = n(682163),
    U = n(376943),
    x = n(636585),
    R = n(71393),
    D = n(994500),
    y = n(287809),
    j = n(147036),
    k = n(427262),
    P = n(146587),
    M = n(445388);
class w extends r.PureComponent {
    node;
    componentDidMount() {
        let { focused: e, onFocus: t } = this.props,
            { node: n } = this;
        e && null != n && t(n);
    }
    componentDidUpdate(e) {
        let { focused: t, onFocus: n } = this.props,
            { node: i } = this;
        null != i && t && !e.focused && n(i);
    }
    handleClick = (e) => {
        e.preventDefault();
        let { onClick: t } = this.props,
            { node: n } = this;
        null != n && t(e, n);
    };
    handleMouseEnter = (e) => {
        let { onMouseEnter: t } = this.props,
            { node: n } = this;
        null != n && t(e, n);
    };
    setRef = (e) => {
        this.node = e;
    };
    render() {
        let { focused: e, children: t, score: n, onContextMenu: r, id: l, "aria-label": o, className: c } = this.props;
        return (0, i.jsxs)(a.D, {
            role: "option",
            id: l,
            "aria-label": o,
            "aria-selected": e,
            focusProps: { enabled: !1 },
            tabIndex: -1,
            innerRef: this.setRef,
            className: s()(M.Ke, c),
            onClick: this.handleClick,
            onMouseEnter: this.handleMouseEnter,
            onContextMenu: r,
            children: [t, null != n ? (0, i.jsx)("div", { className: M.fN, children: 0 | n }) : null],
        });
    }
}
class G extends r.Component {
    renderIcon() {
        let { guild: e } = this.props;
        return (0, i.jsx)("div", {
            className: M._C,
            children: (0, i.jsx)(v.Ay, { tabIndex: -1, guild: e, size: v.Ay.Sizes.MINI, className: M.$f }),
        });
    }
    renderName() {
        let { guild: e, inlineLabel: t } = this.props;
        return (0, i.jsxs)("div", {
            className: M.UU,
            children: [
                (0, i.jsx)("span", { className: M.YW, children: e.name }),
                null != t ? (0, i.jsx)("span", { className: M.N4, children: t }) : null,
            ],
        });
    }
    renderContent() {
        let { unread: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: e ? M.XB : M.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: M.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { guild: e } = this.props;
        return P.intl.formatToPlainString(P.t.WVq3Lr, { name: e.name });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(w, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
class V extends r.Component {
    static defaultProps = { unread: !1 };
    renderIcon() {
        let { channel: e } = this.props,
            t = (0, N.gU)(e);
        if (null == t) return null;
        let n = (0, j.Jg)(e) ?? "";
        return (0, i.jsx)("div", {
            className: M.zc,
            role: "img",
            "aria-label": n,
            children: (0, i.jsx)(t, { className: M.Kk, size: "xs", color: "currentColor" }),
        });
    }
    renderName() {
        let e,
            t,
            { mentions: n, category: r, channel: l, isMentionLowImportance: s } = this.props;
        return (
            null != n && n > 0 && (e = (0, i.jsx)(O, { className: M.qS, value: n, lowImportance: s })),
            null != r && (t = (0, i.jsx)("span", { className: M.N4, children: (0, S.m1)(r, y.default, D.A) })),
            (0, i.jsxs)("div", {
                className: M.UU,
                children: [
                    (0, i.jsx)("span", { className: M.YW, children: (0, S.m1)(l, y.default, D.A) }),
                    e,
                    this.renderVoiceStates(),
                    t,
                ],
            })
        );
    }
    renderVoiceStates() {
        let { voiceStates: e, channel: t } = this.props;
        return null == e
            ? null
            : (0, i.jsx)(x.A, {
                  className: M.x7,
                  guildId: t.guild_id,
                  users: e.map((e) => {
                      let { user: t } = e;
                      return { user: t };
                  }),
                  max: 4,
              });
    }
    renderContent() {
        let { unread: e, mentions: t, children: n } = this.props;
        return (0, i.jsxs)("div", {
            "aria-hidden": !0,
            className: e || (null != t && t > 0) ? M.XB : M.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: M.Lr, children: n })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e } = this.props,
            t = R.A.getGuild(this.props.channel.guild_id)?.name,
            n = (0, S.m1)(e, y.default, D.A),
            i = (0, j.Jg)(e);
        return P.intl.formatToPlainString(P.t["Vw/da+"], { name: n, type: i, guild: t });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(w, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
class F extends r.Component {
    renderIcon() {
        let { channel: e, status: t } = this.props;
        return (0, i.jsx)("div", {
            className: M.IU,
            children: (0, i.jsx)(o.eu, { src: (0, m.Y)(e), size: c._3.SIZE_20, "aria-hidden": !0, status: t }),
        });
    }
    renderName() {
        let e,
            { mentions: t, channel: n } = this.props;
        return (
            null != t && t > 0 && (e = (0, i.jsx)(O, { className: M.qS, value: t })),
            (0, i.jsxs)("div", {
                className: M.UU,
                children: [(0, i.jsx)("span", { className: M.YW, children: (0, S.m1)(n, y.default, D.A) }), e],
            })
        );
    }
    renderContent() {
        let { mentions: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != e && e > 0 ? M.XB : M.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: M.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e, mentions: t } = this.props,
            n = (0, S.m1)(e, y.default, D.A);
        return null != t && t > 0
            ? P.intl.formatToPlainString(P.t.LYdVfN, { name: n, mentions: t })
            : P.intl.formatToPlainString(P.t.lLSbno, { name: n });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(w, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
function B(e, t) {
    let n;
    return (
        ((n = t === e.tag || null == t || "" === t ? e.username : t) === e.username || n === e.id) &&
            (n = D.A.getNickname(e.id) ?? k.Ay.getName(e)),
        n
    );
}
class H extends r.Component {
    renderIcon() {
        let { user: e, status: t, isMobile: n } = this.props;
        return (0, i.jsx)("div", {
            className: M.zc,
            children: (0, i.jsx)(o.eu, {
                src: e.getAvatarURL(void 0, 20),
                "aria-hidden": !0,
                size: c._3.SIZE_20,
                status: t,
                isMobile: n,
            }),
        });
    }
    getDisplayNickname() {
        return B(this.props.user, this.props.comparator);
    }
    renderName() {
        let e,
            { user: t, mentions: n } = this.props,
            r = this.getDisplayNickname();
        return (
            null != n && n > 0 && (e = (0, i.jsx)(O, { className: M.qS, value: n })),
            (0, i.jsxs)("div", {
                className: M.UU,
                children: [
                    (0, i.jsx)("span", { className: M.YW, children: r }),
                    e,
                    (0, i.jsx)("span", { className: M.Xh, children: k.Ay.getUserTag(t) }),
                ],
            })
        );
    }
    renderContent() {
        let { children: e, mentions: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != t && t > 0 ? M.XB : M.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: M.Lr, children: e })],
        });
    }
    getAccessibilityLabel() {
        let { mentions: e, user: t } = this.props,
            n = this.getDisplayNickname(),
            i = k.Ay.getUserTag(t);
        return null != e && e > 0
            ? P.intl.formatToPlainString(P.t["6b9UrR"], { name: n, id: i, mentions: e })
            : P.intl.formatToPlainString(P.t.GWYOAY, { name: n, id: i });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(w, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
class Y extends r.Component {
    renderContent() {
        let { children: e, application: t } = this.props;
        return (0, i.jsxs)("div", {
            className: M.xr,
            children: [
                (0, i.jsx)("div", {
                    className: M.zc,
                    children: (0, i.jsx)(L.A, { tabIndex: -1, className: M.Gt, game: t, size: M.D0 }),
                }),
                t.name,
                (0, i.jsx)("div", { className: M.Lr, children: e }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, focused: r, id: l } = this.props;
        return (0, i.jsx)(w, {
            id: l,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            focused: r,
            children: this.renderContent(),
        });
    }
}
function K(e) {
    let { game: t, onMouseEnter: n, onClick: r, onFocus: l, focused: s, id: a, inlineLabel: o, children: c } = e;
    return (0, i.jsx)(w, {
        id: a,
        onMouseEnter: n,
        onClick: r,
        onFocus: l,
        focused: s,
        children: (0, i.jsxs)("div", {
            className: M.xr,
            children: [
                (0, i.jsx)("div", {
                    className: M.zc,
                    children: (0, i.jsx)(b.A, { game: t, iconClassName: M.bN, withBackground: !0 }),
                }),
                (0, i.jsxs)("div", {
                    className: M.UU,
                    children: [
                        (0, i.jsx)("span", { className: M.YW, children: t.name }),
                        null != o ? (0, i.jsx)("span", { className: M.N4, children: o }) : null,
                    ],
                }),
                (0, i.jsx)("div", { className: M.Lr, children: c }),
            ],
        }),
    });
}
class z extends r.Component {
    render() {
        return (0, i.jsx)("div", {
            className: M.__invalid_resultDefault,
            children: (0, i.jsx)("div", {
                className: M.xr,
                children: (0, i.jsx)("div", { className: M.wx, children: this.props.children }),
            }),
        });
    }
}
function W(e) {
    if (null != e.inviteCode) return { label: P.intl.string(P.t.w6QG3F), Icon: u.MagicDoorIcon };
    let t = (0, U.vu)(e.path);
    return null == t || void 0 === t.messageId
        ? { label: P.intl.string(P.t.qbSCqj), Icon: d.LinkIcon }
        : (0, U.r9)(t)
          ? { label: P.intl.string(P.t["6Fd/j1"]), Icon: h.ChatArrowRightIcon }
          : { label: P.intl.string(P.t.jQRwp4), Icon: C.LockIcon };
}
class Z extends r.Component {
    renderContent() {
        let { link: e, children: t } = this.props,
            { label: n, Icon: r } = W(e);
        return (0, i.jsxs)("div", {
            className: M.xr,
            children: [
                (0, i.jsx)("div", { className: M.zc, children: (0, i.jsx)(r, { size: "xs", color: "currentColor" }) }),
                n,
                (0, i.jsx)("div", { className: M.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(w, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
function q(e) {
    switch (e.type) {
        case T.t1.SHOP:
            return { label: P.intl.string(P.t.pWG4ze), Icon: _.ShopIcon };
        case T.t1.SHOP_ORBS_TAB:
            return { label: P.intl.string(P.t.fG3RIg), Icon: _.ShopIcon };
        case T.t1.QUEST_ORBS:
            return { label: `${P.intl.string(P.t.ElYQFS)} ${P.intl.string(P.t.JALI2K)}`, Icon: A.QuestsIcon };
        case T.t1.NITRO_HOME:
            return { label: P.intl.string(P.t.Ipxkog), Icon: E.NitroWheelIcon };
        case T.t1.QUEST_HOME:
            return { label: P.intl.string(P.t.JALI2K), Icon: A.QuestsIcon };
        case T.t1.APPS_HOME:
            return { label: P.intl.string(P.t.PHjkRE), Icon: f.AppsIcon };
        case T.t1.SETTINGS:
            return { label: e.label ?? P.intl.string(P.t["3D5yo/"]), Icon: g.SettingsIcon };
        case T.t1.PLAYGROUND:
            return { label: e.label ?? `${e.collectionId} Playground`, Icon: e.IconComponent ?? p.PotionIcon };
        default:
            return { label: e.id, Icon: d.LinkIcon };
    }
}
class Q extends r.Component {
    renderContent() {
        let { navigationRecord: e, children: t } = this.props,
            { label: n, Icon: r } = q(e),
            l = (0, i.jsx)(r, { size: "xs", color: "currentColor" });
        return (0, i.jsxs)("div", {
            className: M.xr,
            children: [
                (0, i.jsx)("div", { className: M.zc, children: l }),
                (0, i.jsx)("div", { className: M.UU, children: n }),
                (0, i.jsx)("div", { className: M.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(w, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
