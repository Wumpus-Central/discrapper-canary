var i = n(582128),
    l = n(468550);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = arguments.length > 2 ? arguments[2] : void 0,
                r = (0, i.useRef)(null);
            (0, i.useEffect)(() => {
                if (!t) {
                    r.current = null;
                    return;
                }
                (r.current?.promptType !== e || r.current.presentationKey !== n) &&
                    ((r.current = { promptType: e, presentationKey: n }), (0, l.zk)(e));
            }, [e, t, n]);
        },
    },
);
