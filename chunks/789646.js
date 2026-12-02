var l = n(477900),
    i = n(582128),
    r = n(403362);
let s = i.createContext(void 0);
function a(e) {
    let { children: t, actionButtonRef: n, pollAnswerRef: r, manageFocusOnAction: a } = e,
        o = i.useMemo(() => ({ actionButtonRef: n, pollAnswerRef: r, manageFocusOnAction: a }), [n, r, a]);
    return (0, l.jsx)(s.Provider, { value: o, children: t });
}
n.d(
    t,
    {},
    {
        Mg: function () {
            let e = i.useContext(s);
            if (null == e) throw Error("No PollFocusContextProvider found");
            return e;
        },
        RZ: function (e) {
            let { children: t } = e,
                [n, s] = i.useState(),
                o = i.useRef(null),
                u = i.useRef(null);
            return (
                i.useEffect(() => {
                    ("POLL_ANSWERS" === n && null != u.current && u.current?.ref?.focus(),
                        "ACTION_BUTTON" === n && null != o.current && o.current?.focus());
                }, [n]),
                (0, l.jsx)(a, {
                    pollAnswerRef: u,
                    actionButtonRef: o,
                    manageFocusOnAction: function (e) {
                        switch (e) {
                            case "submit":
                            case "cancel":
                                s("ACTION_BUTTON");
                                break;
                            case "remove":
                            case "showVotes":
                                s("POLL_ANSWERS");
                                break;
                            case "showVoterDetails":
                                break;
                            default:
                                (0, r.xb)(e);
                        }
                    },
                    children: t,
                })
            );
        },
    },
);
