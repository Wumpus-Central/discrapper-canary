n.d(t, { m: () => v, _: () => b });
var s = n(477900),
    r = n(582128),
    a = n(503698),
    o = n.n(a),
    c = n(883888),
    l = n(305003),
    u = n(742967);
let i = function (e) {
    let { className: t, animationState: n = "on" } = e;
    return (0, s.jsx)(u.x, {
        className: t,
        animationState: n,
        staticAsset:
            "https://cdn.discordapp.com/assets/content/615334270467aa3d5adc86cc67efee89f8380a87b945a96e89ec2eb37c27993d.png",
        webmAsset:
            "https://cdn.discordapp.com/assets/content/ccaa60fae2114887bfa2e413be11d62c6d194139ee0f33671825ff06a1050692.webm",
        assetAltText: "Orb",
    });
};
var d = n(521e3),
    f = n(758836),
    p = n(121615);
function m(e) {
    let { alt: t, className: n, artboard: a } = e,
        l = r.useContext(d.vf);
    return (0, s.jsx)("div", {
        role: "img",
        "aria-label": t,
        className: o()(p.eV, n),
        children:
            "STACKED COINS" === a
                ? (0, s.jsx)(c.s, { artboard: "STACKED COINS", eventTargetRef: l ?? void 0 })
                : (0, s.jsx)(c.s, { artboard: "SINGLE COIN", eventTargetRef: l ?? void 0 }),
    });
}
let v = {
    [f.Dp.FRACTIONAL_PREMIUM]: {
        render: (e) => {
            let { alt: t, className: n } = e;
            return (0, s.jsx)(m, { alt: t, className: n, artboard: "STACKED COINS" });
        },
    },
    [f.Dp.FRACTIONAL_PREMIUM_1_DAY]: {
        render: (e) => {
            let { alt: t, className: n } = e;
            return (0, s.jsx)(m, { alt: t, className: n, artboard: "SINGLE COIN" });
        },
    },
    [f.Dp.ORB_PROFILE_BADGE]: {
        render: (e) => {
            let { animationState: t = "on", className: n } = e;
            return (0, s.jsx)(i, { animationState: t, className: o()(p.oy, n) });
        },
    },
};
function b() {
    return {
        id: l.A.ORB_PROFILE_BADGE,
        icon: l.A.ORB_PROFILE_BADGE,
        iconSrc:
            "https://cdn.discordapp.com/assets/content/7ec17eb0599fb95fce5411a3261bcbf6aaa81ce85ec91bcf1038f4cf36d35712.png",
        description: "",
        isPreviewMode: !0,
    };
}
