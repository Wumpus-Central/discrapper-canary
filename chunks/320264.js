n.d(t, {
    lg: () => K,
    c3: () => F,
    IH: () => z,
    nG: () => Y,
    OS: () => G,
    Y9: () => Z,
    vw: () => X,
    N_: () => q,
    Q7: () => V,
    KJ: () => B,
    TT: () => Q,
    Jv: () => W,
    M2: () => H,
});
var i = n(477900),
    r = n(582128),
    s = n(503698),
    l = n.n(s),
    a = n(939249),
    o = n(97808),
    c = n(778712),
    d = n(685761),
    u = n(173936),
    h = n(99677),
    C = n(194261),
    A = n(34188),
    E = n(577473),
    _ = n(403581),
    g = n(323384),
    p = n(625903),
    T = n(659421),
    m = n(329308),
    f = n(571694),
    N = n(47167),
    I = n(713654),
    S = n(62986);
let O = function (e) {
    let { value: t = 0, text: n, className: r, lowImportance: s, ...a } = e;
    return null != n
        ? (0, i.jsx)("div", { className: l()(S.i, r, s && S.H), ...a, children: n })
        : t > 0
          ? (0, i.jsx)("div", { className: l()(S.i, r, s && S.H), ...a, children: t })
          : null;
};
var x = n(769015),
    v = n(168017),
    L = n(106191),
    U = n(682163),
    R = n(376943),
    D = n(636585),
    y = n(71393),
    j = n(994500),
    b = n(287809),
    k = n(147036),
    M = n(427262),
    w = n(792996),
    P = n(445388);
class V extends r.PureComponent {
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
        let { focused: e, children: t, score: n, onContextMenu: r, id: s, "aria-label": o, className: c } = this.props;
        return (0, i.jsxs)(a.D, {
            role: "option",
            id: s,
            "aria-label": o,
            "aria-selected": e,
            focusProps: { enabled: !1 },
            tabIndex: -1,
            innerRef: this.setRef,
            className: l()(P.Ke, c),
            onClick: this.handleClick,
            onMouseEnter: this.handleMouseEnter,
            onContextMenu: r,
            children: [t, null != n ? (0, i.jsx)("div", { className: P.fN, children: 0 | n }) : null],
        });
    }
}
class G extends r.Component {
    renderIcon() {
        let { guild: e } = this.props;
        return (0, i.jsx)("div", {
            className: P._C,
            children: (0, i.jsx)(U.Ay, { tabIndex: -1, guild: e, size: U.Ay.Sizes.MINI, className: P.$f }),
        });
    }
    renderName() {
        let { guild: e, inlineLabel: t } = this.props;
        return (0, i.jsxs)("div", {
            className: P.UU,
            children: [
                (0, i.jsx)("span", { className: P.YW, children: e.name }),
                null != t ? (0, i.jsx)("span", { className: P.N4, children: t }) : null,
            ],
        });
    }
    renderContent() {
        let { unread: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: e ? P.XB : P.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: P.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { guild: e } = this.props;
        return w.intl.formatToPlainString(w.t.WVq3Lr, { name: e.name });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(V, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
class F extends r.Component {
    static defaultProps = { unread: !1 };
    renderIcon() {
        let { channel: e } = this.props,
            t = (0, I.gU)(e);
        if (null == t) return null;
        let n = (0, k.Jg)(e) ?? "";
        return (0, i.jsx)("div", {
            className: P.zc,
            role: "img",
            "aria-label": n,
            children: (0, i.jsx)(t, { className: P.Kk, size: "xs", color: "currentColor" }),
        });
    }
    renderName() {
        let e,
            t,
            { mentions: n, category: r, channel: s, isMentionLowImportance: l } = this.props;
        return (
            null != n && n > 0 && (e = (0, i.jsx)(O, { className: P.qS, value: n, lowImportance: l })),
            null != r && (t = (0, i.jsx)("span", { className: P.N4, children: (0, N.m1)(r, b.default, j.A) })),
            (0, i.jsxs)("div", {
                className: P.UU,
                children: [
                    (0, i.jsx)("span", { className: P.YW, children: (0, N.m1)(s, b.default, j.A) }),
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
            : (0, i.jsx)(D.A, {
                  className: P.x7,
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
            className: e || (null != t && t > 0) ? P.XB : P.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: P.Lr, children: n })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e } = this.props,
            t = y.A.getGuild(this.props.channel.guild_id)?.name,
            n = (0, N.m1)(e, b.default, j.A),
            i = (0, k.Jg)(e);
        return w.intl.formatToPlainString(w.t["Vw/da+"], { name: n, type: i, guild: t });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(V, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
class Y extends r.Component {
    renderIcon() {
        let { channel: e, status: t } = this.props;
        return (0, i.jsx)("div", {
            className: P.IU,
            children: (0, i.jsx)(o.eu, { src: (0, f.Y)(e), size: c._3.SIZE_20, "aria-hidden": !0, status: t }),
        });
    }
    renderName() {
        let e,
            { mentions: t, channel: n } = this.props;
        return (
            null != t && t > 0 && (e = (0, i.jsx)(O, { className: P.qS, value: t })),
            (0, i.jsxs)("div", {
                className: P.UU,
                children: [(0, i.jsx)("span", { className: P.YW, children: (0, N.m1)(n, b.default, j.A) }), e],
            })
        );
    }
    renderContent() {
        let { mentions: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != e && e > 0 ? P.XB : P.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: P.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e, mentions: t } = this.props,
            n = (0, N.m1)(e, b.default, j.A);
        return null != t && t > 0
            ? w.intl.formatToPlainString(w.t.LYdVfN, { name: n, mentions: t })
            : w.intl.formatToPlainString(w.t.lLSbno, { name: n });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(V, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
function H(e, t) {
    let n;
    return (
        ((n = t === e.tag || null == t || "" === t ? e.username : t) === e.username || n === e.id) &&
            (n = j.A.getNickname(e.id) ?? M.Ay.getName(e)),
        n
    );
}
class B extends r.Component {
    renderIcon() {
        let { user: e, status: t, isMobile: n } = this.props;
        return (0, i.jsx)("div", {
            className: P.zc,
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
        return H(this.props.user, this.props.comparator);
    }
    renderName() {
        let e,
            { user: t, mentions: n } = this.props,
            r = this.getDisplayNickname();
        return (
            null != n && n > 0 && (e = (0, i.jsx)(O, { className: P.qS, value: n })),
            (0, i.jsxs)("div", {
                className: P.UU,
                children: [
                    (0, i.jsx)("span", { className: P.YW, children: r }),
                    e,
                    (0, i.jsx)("span", { className: P.Xh, children: M.Ay.getUserTag(t) }),
                ],
            })
        );
    }
    renderContent() {
        let { children: e, mentions: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != t && t > 0 ? P.XB : P.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: P.Lr, children: e })],
        });
    }
    getAccessibilityLabel() {
        let { mentions: e, user: t } = this.props,
            n = this.getDisplayNickname(),
            i = M.Ay.getUserTag(t);
        return null != e && e > 0
            ? w.intl.formatToPlainString(w.t["6b9UrR"], { name: n, id: i, mentions: e })
            : w.intl.formatToPlainString(w.t.GWYOAY, { name: n, id: i });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(V, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
class K extends r.Component {
    renderContent() {
        let { children: e, application: t } = this.props;
        return (0, i.jsxs)("div", {
            className: P.xr,
            children: [
                (0, i.jsx)("div", {
                    className: P.zc,
                    children: (0, i.jsx)(x.A, { tabIndex: -1, className: P.Gt, game: t, size: P.D0 }),
                }),
                t.name,
                (0, i.jsx)("div", { className: P.Lr, children: e }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, focused: r, id: s } = this.props;
        return (0, i.jsx)(V, {
            id: s,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            focused: r,
            children: this.renderContent(),
        });
    }
}
function z(e) {
    let { game: t, onMouseEnter: n, onClick: r, onFocus: s, focused: l, id: a, inlineLabel: o, children: c } = e,
        { extraChromeEnabled: d } = v.A.useConfig({ location: "quickswitcher" });
    return (0, i.jsx)(V, {
        id: a,
        onMouseEnter: n,
        onClick: r,
        onFocus: s,
        focused: l,
        children: (0, i.jsxs)("div", {
            className: P.xr,
            children: [
                (0, i.jsx)("div", {
                    className: P.zc,
                    children: (0, i.jsx)(L.A, { game: t, iconClassName: P.bN, withBackground: d }),
                }),
                (0, i.jsxs)("div", {
                    className: P.UU,
                    children: [
                        (0, i.jsx)("span", { className: P.YW, children: t.name }),
                        null != o ? (0, i.jsx)("span", { className: P.N4, children: o }) : null,
                    ],
                }),
                (0, i.jsx)("div", { className: P.Lr, children: c }),
            ],
        }),
    });
}
class Z extends r.Component {
    render() {
        return (0, i.jsx)("div", {
            className: P.__invalid_resultDefault,
            children: (0, i.jsx)("div", {
                className: P.xr,
                children: (0, i.jsx)("div", { className: P.wx, children: this.props.children }),
            }),
        });
    }
}
function W(e) {
    if (null != e.inviteCode) return { label: w.intl.string(w.t.w6QG3F), Icon: d.MagicDoorIcon };
    let t = (0, R.vu)(e.path);
    return null == t || void 0 === t.messageId
        ? { label: w.intl.string(w.t.qbSCqj), Icon: u.LinkIcon }
        : (0, R.r9)(t)
          ? { label: w.intl.string(w.t["6Fd/j1"]), Icon: h.ChatArrowRightIcon }
          : { label: w.intl.string(w.t.jQRwp4), Icon: C.LockIcon };
}
class q extends r.Component {
    renderContent() {
        let { link: e, children: t } = this.props,
            { label: n, Icon: r } = W(e);
        return (0, i.jsxs)("div", {
            className: P.xr,
            children: [
                (0, i.jsx)("div", { className: P.zc, children: (0, i.jsx)(r, { size: "xs", color: "currentColor" }) }),
                n,
                (0, i.jsx)("div", { className: P.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(V, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
function Q(e) {
    switch (e.type) {
        case m.t1.SHOP:
            return { label: w.intl.string(w.t.pWG4ze), Icon: A.ShopIcon };
        case m.t1.SHOP_ORBS_TAB:
            return { label: w.intl.string(w.t.fG3RIg), Icon: A.ShopIcon };
        case m.t1.QUEST_ORBS:
            return { label: `${w.intl.string(w.t.ElYQFS)} ${w.intl.string(w.t.JALI2K)}`, Icon: E.QuestsIcon };
        case m.t1.NITRO_HOME:
            return { label: w.intl.string(w.t.Ipxkog), Icon: _.NitroWheelIcon };
        case m.t1.QUEST_HOME:
            return { label: w.intl.string(w.t.JALI2K), Icon: E.QuestsIcon };
        case m.t1.APPS_HOME:
            return { label: w.intl.string(w.t.PHjkRE), Icon: g.AppsIcon };
        case m.t1.SETTINGS:
            return { label: e.label ?? w.intl.string(w.t["3D5yo/"]), Icon: p.SettingsIcon };
        case m.t1.PLAYGROUND:
            return { label: e.label ?? `${e.collectionId} Playground`, Icon: e.IconComponent ?? T.PotionIcon };
        default:
            return { label: e.id, Icon: u.LinkIcon };
    }
}
class X extends r.Component {
    renderContent() {
        let { navigationRecord: e, children: t } = this.props,
            { label: n, Icon: r } = Q(e),
            s = (0, i.jsx)(r, { size: "xs", color: "currentColor" });
        return (0, i.jsxs)("div", {
            className: P.xr,
            children: [
                (0, i.jsx)("div", { className: P.zc, children: s }),
                (0, i.jsx)("div", { className: P.UU, children: n }),
                (0, i.jsx)("div", { className: P.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(V, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
