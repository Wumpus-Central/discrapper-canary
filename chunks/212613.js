t.d(n, { hg: () => w, SD: () => b, Ch: () => g, dn: () => L });
var i = t(582128),
    a = t(435558),
    l = t.n(a),
    o = t(855986),
    c = t(826059),
    r = t(212245),
    u = t(849269),
    d = t(149468),
    p = t(392054),
    s = t(862316),
    A = t(605275),
    E = t(551965),
    _ = t(203982),
    m = t(211401),
    y = t(989837),
    f = t(500049),
    h = t(652215),
    I = t(146587);
let v = {
        ...A.Ay.RULES.commandMention,
        parse: (e, n, t) => ({ content: A.Ay.RULES.commandMention.parse(e, n, t).content }),
    },
    T = l().pick(
        (0, E.A)([A.Ay.RULES, { commandMention: v }, (0, s.Ay)({ enableBuildOverrides: !1, enableEmojiClick: !1 })]),
        [
            "commandMention",
            "customEmoji",
            "em",
            "emoji",
            "emoticon",
            "highlight",
            "inlineCode",
            "looseEm",
            "s",
            "strong",
            "text",
            "timestamp",
            "u",
            "spoiler",
        ],
    ),
    b = c.aV(T);
function L(e) {
    let {
            context: n,
            application: t,
            location: a,
            sectionName: l,
            commandName: c,
            autoDismissOnClick: s = !0,
            launchingComponentId: A,
            submitting: E = !1,
            fetchesApplication: _ = !0,
            onConfirmActivityLaunchChecksAlertOpen: v,
        } = e,
        T = (0, r.p)(),
        b = (function (e) {
            let [n, t] = i.useState(e);
            return (
                i.useLayoutEffect(() => {
                    if (e === u.o6.LEAVE) {
                        let n = setTimeout(() => t(e), 100);
                        return () => clearTimeout(n);
                    }
                    t(e);
                }, [e]),
                n
            );
        })((0, u.Hq)({ context: n, applicationId: t.id, fetchesApplication: _ })),
        L = (0, o.bG)([y.A], () => y.A.entrypoint()),
        g = (0, u.wK)({
            application: t,
            context: n,
            locationObject: T.location,
            onActivityItemSelectedProp: (e) => {
                let { applicationId: n } = e;
                (s && m.k(f.Se.ACTIVITY),
                    (0, d.zV)(h.HAw.APP_LAUNCHER_ACTIVITY_ITEM_SELECTED, {
                        location: a,
                        application_id: n,
                        section_name: l,
                        action: b,
                        source: L,
                    }));
            },
            launchingComponentId: A,
            commandOrigin: p.iw.APPLICATION_LAUNCHER,
            sectionName: l,
            source: L,
            fetchesApplication: _,
            onConfirmActivityLaunchChecksAlertOpen: v,
        }),
        w = "primary",
        C = c ?? I.intl.string(I.t.zKX8Nu);
    return (
        b === u.o6.JOIN
            ? ((w = "active"), (C = I.intl.string(I.t.d9PsMj)))
            : b !== u.o6.LEAVE || E || ((w = "critical-primary"), (C = I.intl.string(I.t["Hi1/aQ"]))),
        { onActivityItemSelected: g, activityAction: b, buttonVariant: w, buttonText: C }
    );
}
function g(e, n) {
    let t = y.A.entrypoint(),
        l = i.useMemo(
            () =>
                (0, a.debounce)(
                    (e, n) => {
                        (0, d.zV)(h.HAw.APP_LAUNCHER_EMPTY_STATE_ENCOUNTERED, { type: e, source: n });
                    },
                    400,
                    { leading: !1, trailing: !0 },
                ),
            [],
        );
    i.useEffect(() => {
        null != e && l(e, t);
    }, [e, n, t, l]);
}
function w(e) {
    _._.dispatchToLastSubscribed(h.jej.OPEN_APP_LAUNCHER, { applicationId: e });
}
