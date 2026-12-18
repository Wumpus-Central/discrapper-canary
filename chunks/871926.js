var i = n(582128),
    l = n(468550);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                r = arguments.length > 3 ? arguments[3] : void 0,
                a = (0, i.useRef)(null);
            (0, i.useEffect)(() => {
                if (!n || null == t) {
                    a.current = null;
                    return;
                }
                (a.current?.promptType !== e || a.current.presentationKey !== r) &&
                    ((a.current = { promptType: e, presentationKey: r }), (0, l.zk)(e, t));
            }, [e, t, n, r]);
        },
    },
);
