n.d(t, { hE: () => i.h, hm: () => g, Wt: () => r.Wt, LH: () => r.LH });
var i = n(483456),
    r = n(766586),
    s = n(477900),
    l = n(582128);
if (588245 != n.j) var a = n(43105);
var o = n(780964),
    c = n(766075),
    d = n(975571),
    u = n(478835),
    h = n(171576),
    C = n(36149),
    E = n(961943),
    A = n(652215),
    _ = n(49999),
    T = n(581694),
    p = n(146587);
function g(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        i = (0, C.yM)(),
        r = l.useCallback(() => {
            (t(_.i.TAKE_ACTION), u.A.showAgeVerificationGetStartedModal({ entryPoint: h.q1.AGE_NOTICE_POPOVER }));
        }, [t]),
        g = l.useCallback(() => {
            (t(_.i.TAKE_ACTION), u.A.openUrl(d.A.getArticleURL(A.MVz.AGE_VERIFICATION_LEARN_MORE)));
        }, [t]),
        f = l.useCallback(() => {
            (t(_.i.TAKE_ACTION), (0, c.openUserSettings)(o.WebUserSettings.ACCOUNT_STANDING_CATEGORY));
        }, [t]),
        m = l.useCallback(() => {
            t(_.i.USER_DISMISS);
        }, [t]),
        N = i ? p.intl.string(T.default.f7c7qE) : p.intl.string(T.default.jssaTD),
        I = i
            ? { text: p.intl.string(T.default.ZzcLhc), onClick: r, external: !1 }
            : { text: p.intl.string(T.default["Bp/1dq"]), link: E.M1, external: !0 },
        S = i
            ? { text: p.intl.string(T.default["+7NlgO"]), variant: "primary", onClick: g }
            : { text: p.intl.string(T.default.jjpcno), variant: "primary", onClick: f };
    return (0, s.jsx)(a.A, {
        targetElementRef: n,
        shouldShow: !0,
        onRequestClose: m,
        position: "top",
        caretConfig: { align: "end" },
        size: "md",
        graphic: { type: "image", src: "/assets/397709a27ee3c251.svg", aspectRatio: "6/4" },
        title: p.intl.string(T.default.GdTVPF),
        body: N,
        textLink: I,
        actions: [S],
    });
}
