var l = t(477900);
t(582128);
var a = t(503698),
    r = t.n(a),
    i = t(834730),
    s = t(939249),
    o = t(140735),
    d = t(866665),
    u = t(297413),
    c = t(296948),
    m = t(709066),
    g = t(609425),
    f = t(922301),
    x = t(16371),
    h = t(534400);
t(518477);
var p = t(146587),
    A = t(956495);
let b = { sm: "heading-lg/semibold", lg: "heading-xl/semibold" };
function v(e) {
    let {
            user: n,
            guildId: t,
            displayName: a,
            size: s = "sm",
            pendingDisplayNameStyles: o,
            shouldUnderlineOnHover: d = !1,
            displayNameTrailing: u,
            className: c,
        } = e,
        m = (0, g.A)({ userId: n.id, guildId: t, pendingDisplayNameStyles: o }),
        h = b[s];
    return null != m
        ? (0, l.jsx)(i.E, {
              variant: h,
              className: c,
              children: (0, l.jsx)(x.A, {
                  userName: a,
                  displayNameStyles: m,
                  effectDisplayType: f.G.ANIMATED,
                  textClassName: A.QC,
                  shouldWrap: !0,
                  loop: !0,
                  inProfile: !0,
                  shouldUnderlineOnHover: d,
                  appendedInlineContent: null != u ? (0, l.jsxs)(l.Fragment, { children: [" ", u] }) : null,
              }),
          })
        : (0, l.jsxs)(i.E, { className: r()(A.QC, A.O2, c), variant: h, children: [a, " ", u] });
}
function y(e) {
    let {
            user: n,
            guildId: t,
            displayName: a,
            trailing: i,
            size: o = "sm",
            pendingDisplayNameStyles: d,
            onClickDisplayName: u,
        } = e,
        g = (0, c.r)(n),
        f = null != g ? (0, l.jsx)(m.A, { type: g, verified: n.isVerifiedBot(), className: A.AO }) : null,
        x = (0, l.jsx)(v, {
            user: n,
            guildId: t,
            displayName: a,
            size: o,
            pendingDisplayNameStyles: d,
            shouldUnderlineOnHover: null != u,
            displayNameTrailing: f,
        });
    return (0, l.jsxs)("div", {
        className: r()(A.K$, "lg" === o && A.lg),
        children: [
            null != u ? (0, l.jsx)(s.D, { onClick: u, className: A.vk, children: x }) : x,
            null != i && !1 !== i && (0, l.jsx)("div", { className: A.MU, children: i }),
        ],
    });
}
function j(e) {
    let { pronouns: n, className: t } = e;
    return (0, l.jsxs)(i.E, {
        className: r()(A.hI, t),
        variant: "body-sm/normal",
        color: "text-strong",
        children: [
            (0, l.jsx)(o.A, { tag: "span", children: p.intl.formatToPlainString(p.t["DRI+T7"], { pronouns: n }) }),
            (0, l.jsx)("span", { "aria-hidden": "true", children: n }),
        ],
    });
}
function N() {
    return (0, l.jsx)("div", { "aria-hidden": "true", className: A.SC });
}
function I(e) {
    let {
            user: n,
            usernameIcon: t,
            onClickUsername: a,
            pronouns: i,
            primaryGuild: o,
            contextGuildId: m,
            trailing: g,
            onClose: f,
            onCreateTag: x,
        } = e,
        b = null != i && i.length > 0,
        v = (0, c.r)(n),
        y = n.isProvisional
            ? null
            : (0, l.jsx)(u.A, {
                  user: n,
                  usernameIcon: t,
                  forceUsername: !0,
                  className: A.a1,
                  usernameClass: A.eb,
                  discriminatorClass: A.sw,
                  hideBotTag: !0,
              });
    return (0, l.jsxs)("div", {
        className: r()(A.AK, { [A.j6]: b, [A.w2]: null != v }),
        children: [
            null != y && null != a ? (0, l.jsx)(s.D, { onClick: a, className: r()(A.qp, A.vk), children: y }) : y,
            b &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(N, {}),
                        (0, l.jsx)(d.m, {
                            text: p.intl.string(p.t.GI2A8C),
                            delay: 300,
                            ariaHidden: !0,
                            children: (0, l.jsx)("span", { className: A.Ez, children: (0, l.jsx)(j, { pronouns: i }) }),
                        }),
                    ],
                }),
            (0, l.jsx)(h.Ay, {
                primaryGuild: o,
                userId: n.id,
                contextGuildId: m,
                onClose: f,
                onCreateTag: x,
                textVariant: "body-xs/normal",
                className: A.Bb,
            }),
            g,
        ],
    });
}
t.d(
    n,
    {},
    {
        Ay: function (e) {
            let {
                user: n,
                guildId: t,
                className: a,
                onClickName: r,
                displayName: i,
                displayNameSize: s,
                pendingDisplayNameStyles: o,
                displayNameTrailing: d,
                usernameIcon: u,
                pronouns: c,
                primaryGuild: m,
                contextGuildId: g,
                trailing: f,
                onClose: x,
                onCreateTag: h,
            } = e;
            return (0, l.jsxs)("div", {
                className: a,
                children: [
                    (0, l.jsx)(y, {
                        user: n,
                        guildId: t,
                        displayName: i,
                        size: s,
                        pendingDisplayNameStyles: o,
                        onClickDisplayName: r,
                        trailing: d,
                    }),
                    (0, l.jsx)(I, {
                        user: n,
                        usernameIcon: u,
                        pronouns: c,
                        primaryGuild: m,
                        contextGuildId: g,
                        onClickUsername: r,
                        onClose: x,
                        onCreateTag: h,
                        trailing: f,
                    }),
                ],
            });
        },
        Ce: N,
        c$: v,
        gU: b,
        n2: j,
    },
);
