n.d(t, { hE: () => i.h, hm: () => p, Wt: () => r.Wt, LH: () => r.LH });
var i = n(483456),
    r = n(766586),
    l = n(477900),
    s = n(582128);
if (588245 != n.j) var a = n(43105);
var o = n(780964),
    c = n(766075),
    u = n(975571),
    d = n(478835),
    h = n(171576),
    C = n(36149),
    A = n(961943),
    _ = n(652215),
    E = n(49999),
    f = n(321194),
    g = n(146587);
function p(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        i = (0, C.yM)(),
        r = s.useCallback(() => {
            (t(E.i.TAKE_ACTION), d.A.showAgeVerificationGetStartedModal({ entryPoint: h.q1.AGE_NOTICE_POPOVER }));
        }, [t]),
        p = s.useCallback(() => {
            (t(E.i.TAKE_ACTION), d.A.openUrl(u.A.getArticleURL(_.MVz.AGE_VERIFICATION_LEARN_MORE)));
        }, [t]),
        T = s.useCallback(() => {
            (t(E.i.TAKE_ACTION), (0, c.openUserSettings)(o.WebUserSettings.ACCOUNT_STANDING_CATEGORY));
        }, [t]),
        m = s.useCallback(() => {
            t(E.i.USER_DISMISS);
        }, [t]),
        S = i ? g.intl.string(f.default.f7c7qE) : g.intl.string(f.default.jssaTD),
        N = i
            ? { text: g.intl.string(f.default.ZzcLhc), onClick: r, external: !1 }
            : { text: g.intl.string(f.default["Bp/1dq"]), link: A.M1, external: !0 },
        I = i
            ? { text: g.intl.string(f.default["+7NlgO"]), variant: "primary", onClick: p }
            : { text: g.intl.string(f.default.jjpcno), variant: "primary", onClick: T };
    return (0, l.jsx)(a.A, {
        targetElementRef: n,
        shouldShow: !0,
        onRequestClose: m,
        position: "top",
        caretConfig: { align: "end" },
        size: "md",
        graphic: { type: "image", src: "/assets/397709a27ee3c251.svg", aspectRatio: "6/4" },
        title: g.intl.string(f.default.GdTVPF),
        body: S,
        textLink: N,
        actions: [I],
    });
}
